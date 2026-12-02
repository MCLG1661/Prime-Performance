import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido.' });
  }
  // Keep the public endpoint disabled until durable abuse protection is configured.
  if (process.env.DIAGNOSTIC_ENABLED !== 'true') return res.status(503).json({ error: 'Canal temporariamente indisponível.' });
  const b = req.body;
  if (!b || typeof b !== 'object' || Array.isArray(b)) return res.status(400).json({ error: 'Dados inválidos.' });
  const limits = { nome: 120, empresa: 160, email: 254, area: 60, desafio: 2000 };
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    if (typeof b[key] !== 'string' || !b[key].trim() || b[key].length > max) return res.status(400).json({ error: 'Confira os campos do formulário.' });
    data[key] = b[key].trim();
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email) || !['Gestão','Estratégia','Marketing','Experiências','Mais de uma área'].includes(data.area)) return res.status(400).json({ error: 'E-mail ou área inválida.' });
  const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return res.status(503).json({ error: 'Canal temporariamente indisponível.' });
  try {
    const transport = nodemailer.createTransport({ host: SMTP_HOST, port: 465, secure: true, auth: { user: SMTP_USER, pass: SMTP_PASSWORD }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000 });
    await transport.sendMail({ from: { name: 'Prime Performance', address: SMTP_USER }, to: 'comercial@primeperformancedigital.com.br', replyTo: data.email, subject: 'Solicitação de diagnóstico — Prime Performance', text: Object.entries(data).map(([key,value]) => key + ': ' + value).join('\n') });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Não foi possível enviar a solicitação. Tente novamente mais tarde.' });
  }
}
