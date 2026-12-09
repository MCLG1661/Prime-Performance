import { connect } from 'cloudflare:sockets';
import { afterDelivery } from '../../advisor/delivery.js';
import { quotaReservation } from '../../advisor/quota.js';

export async function onRequest({request, env}) {
  const res = { status: status => ({ json: body => Response.json(body, {status, headers: {'Cache-Control':'no-store', ...(status===405?{'Allow':'POST'}:{})}}) }) };
  if (request.method !== 'POST') return res.status(405).json({error:'Método não permitido.'});
  // Enable only after configuration and delivery tests.
  if (env.DIAGNOSTIC_ENABLED !== 'true') return res.status(503).json({ error: 'Canal temporariamente indisponível.' });
  let b; try { const raw = await request.text(); if(raw.length > 16000) return res.status(413).json({error:'Dados excessivos.'}); b = JSON.parse(raw); } catch { return res.status(400).json({error:'Dados inválidos.'}); }
  if (!b || typeof b !== 'object' || Array.isArray(b)) return res.status(400).json({ error: 'Dados inválidos.' });
  const limits = { nome: 120, empresa: 160, email: 254, area: 60, desafio: 2000 };
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    if (typeof b[key] !== 'string' || !b[key].trim() || b[key].length > max) return res.status(400).json({ error: 'Confira os campos do formulário.' });
    data[key] = b[key].trim();
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email) || !['Gestão','Estratégia','Marketing','Experiências','Mais de uma área'].includes(data.area)) return res.status(400).json({ error: 'E-mail ou área inválida.' });
  const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD } = env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return res.status(503).json({ error: 'Canal temporariamente indisponível.' });
  const secret = env.TURNSTILE_SECRET_KEY;
  const hostname = env.TURNSTILE_HOSTNAME;
  if (!secret || !hostname) return res.status(503).json({ error: 'Canal temporariamente indisponível.' });
  if (typeof b.token !== 'string' || !b.token || b.token.length > 2048) return res.status(400).json({ error: 'Confirme a verificação de segurança.' });
  try {
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: b.token }), signal: AbortSignal.timeout(8000) });
    const result = await verification.json();
    if (!verification.ok || !result.success || result.hostname !== hostname || result.action !== 'diagnostico') return res.status(400).json({ error: 'Verificação de segurança inválida. Tente novamente.' });
    await sendSMTP(SMTP_HOST, SMTP_USER, SMTP_PASSWORD, b.meetingRequested===true?{...data,solicitacao:'Reunião exploratória'}:data);
    return res.status(200).json(await afterDelivery(data, b.language, b.meetingRequested===true?false:b.advisorConsent, env, {reserve:quotaReservation(env)}));
  } catch {
    return res.status(502).json({ error: 'Não foi possível enviar a solicitação. Tente novamente mais tarde.' });
  }
}

const encode = value => btoa(String.fromCharCode(...new TextEncoder().encode(value)));
async function sendSMTP(host, user, password, data) {
  if (host !== 'smtppro.zoho.com' || user !== 'marcusguedes@primeperformancedigital.com.br') throw new Error('Invalid SMTP configuration');
  const socket = connect({hostname:host,port:465},{secureTransport:'on'});
  const reader = socket.readable.getReader(), writer = socket.writable.getWriter();
  const decoder = new TextDecoder(), encoder = new TextEncoder();
  let buffer = '';
  const timer = setTimeout(()=>{socket.close().catch(()=>{});},15000);
  async function reply(expected) {
    while(true) {
      const index=buffer.indexOf('\r\n');
      if(index<0) { const {value,done}=await reader.read(); if(done) throw new Error('SMTP closed'); buffer+=decoder.decode(value,{stream:true}); if(buffer.length>65536) throw new Error('SMTP response too large'); continue; }
      const line=buffer.slice(0,index); buffer=buffer.slice(index+2);
      if(!/^\d{3}[ -]/.test(line)) throw new Error('Invalid SMTP reply');
      if(line[3]==='-') continue;
      if(!expected.includes(Number(line.slice(0,3)))) throw new Error('SMTP rejected command');
      return;
    }
  }
  async function command(line, expected) { await writer.write(encoder.encode(line+'\r\n')); await reply(expected); }
  try {
    await reply([220]);
    await command('EHLO primeperformancedigital.com.br',[250]);
    await command('AUTH LOGIN',[334]);
    await command(encode(user),[334]);
    await command(encode(password),[235]);
    await command('MAIL FROM:<'+user+'>',[250]);
    await command('RCPT TO:<comercial@primeperformancedigital.com.br>',[250,251]);
    await command('DATA',[354]);
    const body=encode(Object.entries(data).map(([k,v])=>k+': '+v).join('\r\n')).match(/.{1,76}/g).join('\r\n');
    const message=['From: Prime Performance <'+user+'>','To: comercial@primeperformancedigital.com.br','Reply-To: '+data.email,'Subject: =?UTF-8?B?'+encode('Solicitação de diagnóstico')+'?=','Date: '+new Date().toUTCString(),'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',body,'.'].join('\r\n');
    await command(message,[250]);
  } finally { clearTimeout(timer); reader.releaseLock(); writer.releaseLock(); await socket.close().catch(()=>{}); }
}
