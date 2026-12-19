import { useState, useEffect, useRef } from 'react';
import BusinessAdvisor, { readAdvisor, type AdvisorResult } from './components/BusinessAdvisor';
import { Turnstile } from '@marsidev/react-turnstile';
import { Settings, Target, TrendingUp, Users, ArrowUpRight, ArrowRight } from 'lucide-react';

const GA_ID='G-JBB9X32W3P';
const CONSENT_KEY='pp-analytics-consent-v1';
type Consent='accepted'|'rejected'|'unset';
type AnalyticsWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void};
function readConsent():Consent{try{const value=localStorage.getItem(CONSENT_KEY);return value==='accepted'||value==='rejected'?value:'unset';}catch{return 'unset';}}
function analyticsAllowed(){return location.hostname==='primeperformancedigital.com.br';}
function startAnalytics(){
  if(!analyticsAllowed())return;
  const w=window as AnalyticsWindow;
  if(document.getElementById('pp-ga4'))return;
  w.dataLayer=w.dataLayer||[];
  w.gtag=function(){w.dataLayer!.push(arguments);};
  w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  w.gtag('js',new Date());
  w.gtag('config',GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,site_language:document.documentElement.lang});
  const script=document.createElement('script');script.id='pp-ga4';script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(script);
}
function track(name:string,params:Record<string,string>={}){
  if(analyticsAllowed()&&readConsent()==='accepted'){try{(window as AnalyticsWindow).gtag?.('event',name,{...params,site_language:document.documentElement.lang});}catch{/* Analytics must never interrupt the site. */}}
}
type Lang='pt'|'en';
const english:Record<string,string>={
  "Método não permitido.":"Method not allowed.",
  "Canal temporariamente indisponível.":"Contact channel temporarily unavailable.",
  "Dados excessivos.":"Submitted data exceeds the limit.",
  "Dados inválidos.":"Invalid data.",
  "Confira os campos do formulário.":"Please check the form fields.",
  "E-mail ou área inválida.":"Invalid email or area of interest.",
  "Confirme a verificação de segurança.":"Please complete the security check.",
  "Verificação de segurança inválida. Tente novamente.":"Security verification failed. Please try again.",
  "Não foi possível enviar a solicitação. Tente novamente mais tarde.":"Unable to send your request. Please try again later.",
  "Preferências de cookies": "Cookie preferences",
  "Privacidade e cookies": "Privacy and cookies",
  "Utilizamos cookies opcionais do Google Analytics para medir visitas e interações. Você pode aceitar ou recusar e alterar sua escolha a qualquer momento. O formulário funciona independentemente dessa escolha.": "We use optional Google Analytics cookies to measure visits and interactions. You can accept or decline them and change your preference at any time. The form works regardless of your choice.",
  "Recusar opcionais": "Decline optional cookies",
  "Aceitar analíticos": "Accept analytics cookies",
  "Gestão": "Management",
  "Estratégia": "Strategy",
  "Marketing": "Marketing",
  "Experiências": "Experiences",
  "Diagnóstico de processos, organização operacional, definição de indicadores e acompanhamento de desempenho.": "Process assessment, operational organization, KPI definition and performance monitoring.",
  "Planejamento empresarial, análise de dados, priorização de iniciativas e aplicação responsável de inteligência artificial.": "Business planning, data analysis, initiative prioritization and responsible use of artificial intelligence.",
  "Estratégia comercial, CRM, jornada de compra, geração de oportunidades e análise de performance.": "Sales strategy, CRM, customer journey, lead generation and performance analysis.",
  "Experiência do cliente, relacionamento, planejamento de eventos e melhoria dos pontos de contato.": "Customer experience, relationship management, event planning and touchpoint improvement.",
  "Diagnóstico": "Assessment",
  "Entender o contexto e identificar oportunidades.": "Understand the context and identify opportunities.",
  "Planejamento": "Planning",
  "Definir prioridades e um plano de ação.": "Define priorities and an action plan.",
  "Execução": "Execution",
  "Implementar as iniciativas acordadas.": "Implement the agreed initiatives.",
  "Acompanhamento": "Monitoring",
  "Monitorar indicadores e ajustar a estratégia.": "Monitor KPIs and refine the strategy.",
  "Prime Performance — início": "Prime Performance — home",
  "Prime Performance — Gestão, Estratégia, Marketing e Experiências": "Prime Performance — Management, Strategy, Marketing and Experiences",
  "Navegação principal": "Main navigation",
  "Sobre": "About",
  "Soluções": "Solutions",
  "Metodologia": "Methodology",
  "Portfólio": "Portfolio",
  "Contato": "Contact",
  "Gestão · Estratégia · Marketing · Experiências": "Management · Strategy · Marketing · Experiences",
  "Inteligência estratégica para empresas que ": "Strategic intelligence for businesses that ",
  "querem ir além.": "want to go further.",
  "Conectamos gestão, marketing, dados e tecnologia para transformar desafios empresariais em oportunidades de crescimento.": "We connect management, marketing, data and technology to turn business challenges into growth opportunities.",
  "Solicite um diagnóstico": "Request an assessment",
  "Conheça nossas soluções": "Explore our solutions",
  "ESTRATÉGIA": "STRATEGY",
  "Sobre a Prime Performance": "About Prime Performance",
  "Visão de negócios. Inteligência aplicada.": "Business vision. Applied intelligence.",
  "A Prime Performance Digital é uma consultoria empresarial B2B que integra gestão, estratégia, marketing e experiências com dados e inteligência artificial. Unimos visão de negócios, gestão de processos, inteligência comercial e tecnologia para identificar oportunidades, estabelecer prioridades e apoiar a execução.": "Prime Performance Digital is a B2B business consultancy that combines management, strategy, marketing, and customer experience with data and applied AI. We combine business insight, process management, commercial intelligence and technology to identify opportunities, establish priorities and support execution.",
  "Quatro pilares": "Four pillars",
  "Nossas soluções": "Our solutions",
  "Como trabalhamos": "How we work",
  "Da estratégia à execução": "From strategy to execution",
  "Competências em prática": "Expertise in practice",
  "Projetos e experiências": "Projects and experience",
  "Exemplos de atuação profissional e iniciativas tecnológicas do responsável pela consultoria, sem atribuição de contratos à Prime Performance.": "Examples of the founder’s professional experience and technology initiatives, not presented as Prime Performance client engagements.",
  "PROJETO EM DESTAQUE · PRODUTO DIGITAL": "FEATURED PROJECT · DIGITAL PRODUCT",
  "Plataforma de inteligência de carreira com análise de perfil profissional, aderência a oportunidades, inteligência ATS, planejamento de carreira e preparação para entrevistas.": "Career intelligence platform featuring professional profile analysis, job fit assessment, ATS insights, career planning and interview preparation.",
  "Acessar plataforma": "Visit platform",
  "PROJETO TECNOLÓGICO · AGENT SKILL": "TECHNOLOGY PROJECT · AGENT SKILL",
  "Agente de inteligência artificial derivado do CareerCompass AI que compara um currículo com até três oportunidades de emprego, considerando experiência documentada, objetivos de carreira e restrições individuais para recomendar quais candidaturas priorizar.": "An AI agent derived from CareerCompass AI that compares a résumé with up to three job opportunities, considering documented experience, career goals and individual constraints to recommend which applications to prioritize.",
  "Inteligência Artificial · Agent Skills · Career Intelligence": "Artificial Intelligence · Agent Skills · Career Intelligence",
  "Acessar na Agensi": "View on Agensi",
  "EXPERIÊNCIA PROFISSIONAL": "PROFESSIONAL EXPERIENCE",
  "Gestão de projetos": "Project management",
  "Coordenação de atividades, acompanhamento de fornecedores, indicadores e relatórios de execução.": "Activity coordination, supplier monitoring, KPIs and progress reporting.",
  "Marketing e CRM": "Marketing and CRM",
  "Organização de processos comerciais, relacionamento com clientes e estratégias de marketing digital.": "Sales process organization, customer relationships and digital marketing strategies.",
  "PROJETO TECNOLÓGICO": "TECHNOLOGY PROJECT",
  "Iniciativa de inteligência artificial aplicada à análise de marketing e indicadores.": "An AI initiative applied to marketing analytics and performance indicators.",
  "PROJETO COLABORATIVO": "COLLABORATIVE PROJECT",
  "Projeto de análise de dados e inteligência artificial desenvolvido em contexto de hackathon.": "A data analytics and artificial intelligence project developed during a hackathon.",
  "Próximo passo": "Next step",
  "Vamos conversar sobre sua empresa?": "Let’s talk about your business.",
  "Conte-nos sobre sua empresa e o desafio que deseja resolver.": "Tell us about your business and the challenge you want to address.",
  "Nome": "Name",
  "Empresa": "Company",
  "E-mail": "Email",
  "Área de interesse": "Area of interest",
  "Selecione": "Select an option",
  "Mais de uma área": "Multiple areas",
  "Desafio empresarial": "Business challenge",
  "Os dados serão enviados à Prime Performance por e-mail para responder à sua solicitação. A verificação antispam utiliza Cloudflare Turnstile. Evite incluir informações sensíveis.": "Your information will be sent to Prime Performance by email so we can respond to your request. Spam protection uses Cloudflare Turnstile. Please avoid including sensitive information.",
  "Envio automático em configuração. Utilize o e-mail comercial abaixo.": "Automated submission is being configured. Please use the business email below.",
  "Enviando…": "Sending…",
  "Solicitar diagnóstico": "Request an assessment",
  "Solicitação enviada ao serviço de e-mail. Obrigado pelo contato!": "Request sent to the email service. Thank you for contacting us!",
  "Não foi possível enviar.": "Unable to send your request.",
  "Não foi possível enviar. Tente novamente.": "Unable to send your request. Please try again.",
  "Contato institucional: ": "General inquiries: ",
  "Contato comercial: ": "Business inquiries: ",
  "Prime Performance · Gestão, Estratégia, Marketing e Experiências": "Prime Performance · Management, Strategy, Marketing and Experiences"
};
function translate(lang:Lang,value:string){return lang==='en'?(english[value]??value):value;}
function CookieConsent({lang}:{lang:Lang}){
 const t=(value:string)=>translate(lang,value);
  const [consent,setConsent]=useState<Consent>('unset');
  const [open,setOpen]=useState(consent==='unset');
  useEffect(()=>{const saved=readConsent();setConsent(saved);setOpen(saved==='unset');},[]);
  useEffect(()=>{if(consent==='accepted')startAnalytics();},[consent]);
  function choose(value:'accepted'|'rejected'){
    try{localStorage.setItem(CONSENT_KEY,value);}catch{setOpen(false);return;}
    if(value==='rejected'){
      const w=window as AnalyticsWindow;
      w.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      for(const cookie of document.cookie.split(';')){const name=cookie.split('=')[0].trim();if(name==='_ga'||name.startsWith('_ga_')){for(const domain of ['', '; Domain='+location.hostname,'; Domain=.'+location.hostname])document.cookie=name+'=; Max-Age=0; Path=/'+domain;}}
      if(document.getElementById('pp-ga4')){location.reload();return;}
    }
    setConsent(value);setOpen(false);
  }
  return <><button type="button" className="cookie-settings" onClick={()=>setOpen(true)}>{t("Preferências de cookies")}</button>{open&&<aside className="cookie-banner" aria-label={t("Preferências de cookies")}><strong>{t("Privacidade e cookies")}</strong><p>{t("Utilizamos cookies opcionais do Google Analytics para medir visitas e interações. Você pode aceitar ou recusar e alterar sua escolha a qualquer momento. O formulário funciona independentemente dessa escolha.")}</p><div className="cookie-actions"><button type="button" onClick={()=>choose('rejected')}>{t("Recusar opcionais")}</button><button type="button" onClick={()=>choose('accepted')}>{t("Aceitar analíticos")}</button></div></aside>}</>;
}

const pillars=[{title:'Gestão',Icon:Settings,description:'Diagnóstico de processos, organização operacional, definição de indicadores e acompanhamento de desempenho.'},{title:'Estratégia',Icon:Target,description:'Planejamento empresarial, análise de dados, priorização de iniciativas e aplicação responsável de inteligência artificial.'},{title:'Marketing',Icon:TrendingUp,description:'Estratégia comercial, CRM, jornada de compra, geração de oportunidades e análise de performance.'},{title:'Experiências',Icon:Users,description:'Experiência do cliente, relacionamento, planejamento de eventos e melhoria dos pontos de contato.'}];
const steps=[['Diagnóstico','Entender o contexto e identificar oportunidades.'],['Planejamento','Definir prioridades e um plano de ação.'],['Execução','Implementar as iniciativas acordadas.'],['Acompanhamento','Monitorar indicadores e ajustar a estratégia.']];
function InstitutionalVideo({lang}:{lang:Lang}){
  const [started,setStarted]=useState(false);
  const milestones=useRef(new Set<number>());
  const completed=useRef(false);
  const title=lang==='en'?'Discover Prime Performance':'Conheça a Prime Performance';
  const url='/videos/prime-performance-'+lang+'.mp4';
  const emit=(name:string,percent:number)=>track(name,{video_title:title,video_url:url,video_provider:'html5',video_percent:String(percent)});
  return <section id="video-institucional" className="institutional-video" aria-labelledby="video-title">
    <h2 id="video-title">{title}</h2>
    <video controls playsInline preload="none" width={1920} height={1080} aria-label={title}
      onPlay={()=>{if(!started||completed.current){milestones.current.clear();completed.current=false;setStarted(true);emit('video_start',0);}}}
      onTimeUpdate={event=>{const v=event.currentTarget;if(!started||v.seeking||!Number.isFinite(v.duration)||v.duration<=0)return;const percent=100*v.currentTime/v.duration;for(const point of [25,50,75]){if(percent>=point&&!milestones.current.has(point)){milestones.current.add(point);emit('video_progress',point);}}}}
      onEnded={()=>{if(!completed.current){completed.current=true;emit('video_complete',100);}}}>
      <source src={url} type="video/mp4"/>
      {lang==='en'?'Your browser does not support video playback.':'Seu navegador não suporta reprodução de vídeo.'}
    </video>
  </section>;
}
/**
 * Progressive visual enhancement: content stays available without JS or with
 * reduced motion; only elements outside the initial viewport are revealed.
 */
function useScrollMotion(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))return;
    const nodes=Array.from(document.querySelectorAll<HTMLElement>(
      'main > section:not(.hero):not(.contact) > .eyebrow, main > section:not(.hero):not(.contact) > h2, main > section:not(.hero):not(.contact) > p, .pillars article, .steps article, .featured-grid article, .institutional-video video, .founder-copy, .founder-portrait'
    ));
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      }
    },{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
    nodes.forEach(node=>{
      if(node.getBoundingClientRect().top<window.innerHeight)return;
      node.classList.add('motion-ready');
      const index=Array.from(node.parentElement?.children??[]).indexOf(node);
      node.style.setProperty('--motion-delay',Math.min(Math.max(index,0),3)*90+'ms');
      observer.observe(node);
    });
    return ()=>{observer.disconnect();nodes.forEach(node=>{node.classList.remove('motion-ready','motion-visible');node.style.removeProperty('--motion-delay');});};
  },[]);
}
function ProjectMetric({value,label,lang}:{value:number;label:string;lang:Lang}){
  const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const el=ref.current;
    if(!el||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
    let frame=0;
    const formatter=new Intl.NumberFormat(lang==='en'?'en-US':'pt-BR');
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      const start=performance.now();
      const animate=(now:number)=>{
        const progress=Math.min((now-start)/1000,1);
        el.textContent=formatter.format(Math.round(value*(1-Math.pow(1-progress,3))));
        if(progress<1)frame=requestAnimationFrame(animate);
      };
      frame=requestAnimationFrame(animate);
    },{threshold:.3});
    observer.observe(el);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);el.textContent=formatter.format(value);};
  },[value,lang]);
  const formatted=new Intl.NumberFormat(lang==='en'?'en-US':'pt-BR').format(value);
  return <div className="project-metric"><span className="metric-value" ref={ref} aria-hidden="true">{formatted}</span><span className="metric-label" aria-label={formatted+' '+label}>{label}</span></div>;
}
function CapabilityRibbon({lang}:{lang:Lang}){
  const [paused,setPaused]=useState(false);
  const items=lang==='en'?['Business management','Strategy','Marketing','Customer experience','Data & AI']:['Gestão empresarial','Estratégia','Marketing','Experiência do cliente','Dados e IA'];
  return <div className={'capability-ribbon'+(paused?' is-paused':'')}><div className="ribbon-window"><div className="ribbon-track">{[0,1].map(copy=><div className="ribbon-group" key={copy} aria-hidden={copy===1?true:undefined}>{items.map(item=><span key={item}>{item}</span>)}</div>)}</div></div><button className="ribbon-toggle" type="button" aria-pressed={paused} onClick={()=>setPaused(value=>!value)} aria-label={paused?(lang==='en'?'Resume motion':'Retomar movimento'):(lang==='en'?'Pause motion':'Pausar movimento')}>{paused?'▶':'Ⅱ'}</button></div>;
}
export default function App({initialLang='pt'}:{initialLang?:Lang}){useScrollMotion();const [lang,setLang]=useState<Lang>(initialLang);useEffect(()=>{if(new URLSearchParams(location.search).get('lang')==='en')setLang('en');},[]);const t=(value:string)=>translate(lang,value);useEffect(()=>{document.documentElement.lang=lang==='en'?'en':'pt-BR';document.title=lang==='en'?'Prime Performance | B2B Business Consulting':'Prime Performance | Consultoria empresarial B2B';},[lang]);function changeLanguage(value:Lang){const url=new URL(location.href);if(value===lang)return;url.pathname=value==='en'?'/en/':'/';url.searchParams.delete('lang');location.assign(url.href);}const [mounted,setMounted]=useState(false);useEffect(()=>setMounted(true),[]);const [token,setToken]=useState('');const [busy,setBusy]=useState(false);const [status,setStatus]=useState('');const [meeting,setMeeting]=useState(false);const [advisorResult,setAdvisorResult]=useState<AdvisorResult|null>(null);const advisorUiEnabled=(import.meta as ImportMeta & {env: Record<string,string|undefined>}).env.VITE_ADVISOR_UI_ENABLED==='true';const [challenge,setChallenge]=useState(0);const siteKey=(import.meta as ImportMeta & {env: Record<string,string|undefined>}).env.VITE_TURNSTILE_SITE_KEY;return <>
<header><a className="brand-frame" href="#inicio" aria-label={t("Prime Performance — início")}><img className="brand" src="/images/logo-prime-performance.webp" alt={t("Prime Performance — Gestão, Estratégia, Marketing e Experiências")}/></a><nav aria-label={t("Navegação principal")}><a href="#sobre">{t("Sobre")}</a><a href="#solucoes">{t("Soluções")}</a><a href="#metodologia">{t("Metodologia")}</a><a href="#portfolio">{t("Portfólio")}</a><a href="#contato">{t("Contato")}</a></nav><div className="language-switch" role="group" aria-label={lang==='en'?'Language':'Idioma'}>{(['pt','en'] as const).map(value=><button key={value} type="button" lang={value==='pt'?'pt-BR':'en'} aria-pressed={lang===value} onClick={()=>changeLanguage(value)}>{value.toUpperCase()}</button>)}</div><a className="header-cta" href="#contato" onClick={()=>track("diagnostic_click",{placement:"header"})}>{t("Diagnóstico")} <ArrowUpRight size={16}/></a></header>
<main id="inicio"><section className="hero">
<div className="hero-picture" aria-hidden="true"></div>
<div className="hero-copy">
  <p className="eyebrow">{t("Gestão · Estratégia · Marketing · Experiências")}</p>
  <h1>{t("Inteligência estratégica para empresas que ")}<span>{t("querem ir além.")}</span></h1>
  <p className="lead">{t("Conectamos gestão, marketing, dados e tecnologia para transformar desafios empresariais em oportunidades de crescimento.")}</p>
  <div className="actions"><a className="cta" href="#contato" onClick={()=>track("diagnostic_click",{placement:"hero"})}>{t("Solicite um diagnóstico")} <ArrowRight size={18}/></a><a className="secondary hero-secondary" href="#solucoes">{t("Conheça nossas soluções")} <ArrowRight size={16}/></a></div>
</div>
</section><CapabilityRibbon lang={lang}/>
<section id="sobre" className="intro"><p className="eyebrow">{t("Sobre a Prime Performance")}</p><h2>{t("Visão de negócios. Inteligência aplicada.")}</h2><p>{t("A Prime Performance Digital é uma consultoria empresarial B2B que integra gestão, estratégia, marketing e experiências com dados e inteligência artificial. Unimos visão de negócios, gestão de processos, inteligência comercial e tecnologia para identificar oportunidades, estabelecer prioridades e apoiar a execução.")}</p></section>
<section id="solucoes"><p className="eyebrow">{t("Quatro pilares")}</p><h2>{t("Nossas soluções")}</h2><div className="pillars">{pillars.map(({title,Icon,description},i)=><article key={title}><div className="card-top"><Icon aria-hidden="true"/><span>0{i+1}</span></div><h3>{t(title)}</h3><p>{t(description)}</p></article>)}</div></section>
<section id="metodologia"><p className="eyebrow">{t("Como trabalhamos")}</p><h2>{t("Da estratégia à execução")}</h2><div className="steps">{steps.map(([title,description],i)=><article key={title}><span className="step-number">0{i+1}</span><h3>{t(title)}</h3><p>{t(description)}</p></article>)}</div></section>
<InstitutionalVideo lang={lang}/>
<section id="portfolio"><p className="eyebrow">{t("Competências em prática")}</p><h2>{t("Projetos e experiências")}</h2><p>{t("Exemplos de atuação profissional e iniciativas tecnológicas do responsável pela consultoria, sem atribuição de contratos à Prime Performance.")}</p><div className="featured-grid"><article className="featured-project"><span className="step-number">{t("PROJETO EM DESTAQUE · PRODUTO DIGITAL")}</span><h3>CareerCompass AI — Career Intelligence Platform</h3><p>{t("Plataforma de inteligência de carreira com análise de perfil profissional, aderência a oportunidades, inteligência ATS, planejamento de carreira e preparação para entrevistas.")}</p><p>Python · Streamlit · Supabase · Asaas</p><div className="actions"><a className="cta" href="https://careercompass-intelligence.streamlit.app" target="_blank" rel="noopener noreferrer">{t("Acessar plataforma")} <ArrowUpRight size={18}/></a><a className="secondary" href="https://github.com/MCLG1661/CareerCompass-AI" target="_blank" rel="noopener noreferrer">GitHub</a></div></article><article className="featured-project"><span className="step-number">{t("PROJETO TECNOLÓGICO · AGENT SKILL")}</span><h3>CareerCompass Job Fit Advisor</h3><p>{t("Agente de inteligência artificial derivado do CareerCompass AI que compara um currículo com até três oportunidades de emprego, considerando experiência documentada, objetivos de carreira e restrições individuais para recomendar quais candidaturas priorizar.")}</p><p>{t("Inteligência Artificial · Agent Skills · Career Intelligence")}</p><div className="actions"><a className="cta" href="https://www.agensi.io/skills/careercompass-job-fit-advisor" target="_blank" rel="noopener noreferrer">{t("Acessar na Agensi")} <ArrowUpRight size={18}/></a><a className="secondary" href="https://github.com/MCLG1661/CareerCompass-Job-Fit-Advisor" target="_blank" rel="noopener noreferrer">GitHub</a></div></article><article className="featured-project"><span className="step-number">{lang==='en'?'AI SOLUTION · DIGITAL PRODUCT':'SOLUÇÃO DE IA · PRODUTO DIGITAL'}</span><h3>Prime Knowledge Assistant</h3><p>{lang==='en'?'Knowledge management application with a private document library, semantic search and verifiable source references. Supports PDF, DOCX, TXT and Markdown.':'Aplicação de gestão do conhecimento com base documental privada, busca semântica e referências verificáveis às fontes. Aceita PDF, DOCX, TXT e Markdown.'}</p><p>{lang==='en'?'Available online with account registration and sign-in. Interface in English and Portuguese.':'Disponível online com cadastro e login. Interface em português e inglês.'}</p><div className="actions"><a className="cta" href="https://prime-knowledge-assistant.streamlit.app/" target="_blank" rel="noopener noreferrer">{lang==='en'?'Access application':'Acessar aplicação'} <ArrowUpRight size={18}/></a></div></article><article className="featured-project"><span className="step-number">{lang==='en'?'AI SOLUTION · PRIVATE PILOT':'SOLUÇÃO DE IA · PILOTO PRIVADO'}</span><h3>Prime Knowledge Intelligence</h3><p>{lang==='en'?'Semantic document search, operational memory and project-level knowledge governance with contextual AI answers.':'Busca semântica de documentos, memória operacional e governança do conhecimento por projeto, com respostas contextualizadas por IA.'}</p><p>{lang==='en'?'Validated local MVP. Private pilot deployment subject to environment assessment. No public SaaS access.':'MVP local homologado. Implantação piloto privada sujeita à avaliação do ambiente. Sem acesso SaaS público.'}</p><div className="actions"><a className="cta" href="#contato" onClick={()=>track("diagnostic_click",{placement:"pki_portfolio"})}>{lang==='en'?'Request a demonstration':'Solicite uma demonstração'} <ArrowRight size={18}/></a><a className="secondary" href="https://github.com/MCLG1661/Challenge-ONE-AI-Tech-Builder-AI-Knowledge-Assitant/blob/feature/prime-knowledge-intelligence/docs/PKI_RELEASE_NOTES.md" target="_blank" rel="noopener noreferrer">GitHub</a></div></article><article className="featured-project"><span className="step-number">{lang==='en'?'DATA ANALYTICS · DEMONSTRATION PROJECT':'DATA ANALYTICS · PROJETO DEMONSTRATIVO'}</span><h3>VoeBem Analytics AI — Aviation Intelligence &amp; Data Governance</h3><p>{lang==='en'?'Exploratory aviation intelligence using public ANAC data, Databricks and the Medallion Architecture. Originally developed during Alura’s Data Engineering with AI immersion and subsequently expanded.':'Inteligência analítica exploratória da aviação com dados públicos da ANAC, Databricks e arquitetura Medallion. Desenvolvido originalmente na Imersão Engenharia de Dados com IA da Alura e posteriormente ampliado.'}</p><div className="project-metrics"><ProjectMetric lang={lang} value={1014705} label={lang==='en'?'records analyzed':'registros analisados'}/><ProjectMetric lang={lang} value={76} label={lang==='en'?'reconciliation checks passed':'verificações de reconciliação aprovadas'}/><ProjectMetric lang={lang} value={11} label="notebooks"/></div><p>{lang==='en'?'Historical data; temporal completeness and time zones remain unvalidated. Not real-time monitoring or forecasting.':'Dados históricos; completude temporal e fusos horários ainda não validados. Não oferece monitoramento em tempo real ou previsão.'}</p><div className="actions"><a className="cta" href="#contato" onClick={()=>track("diagnostic_click",{placement:"voebem_portfolio"})}>{lang==='en'?'Discuss an analytics project':'Converse sobre um projeto analítico'} <ArrowRight size={18}/></a><a className="secondary" href="https://github.com/MCLG1661/VoeBem-Analytics-AI" target="_blank" rel="noopener noreferrer">GitHub</a></div></article></div><div className="pillars"><article><span className="step-number">{t("EXPERIÊNCIA PROFISSIONAL")}</span><h3>{t("Gestão de projetos")}</h3><p>{t("Coordenação de atividades, acompanhamento de fornecedores, indicadores e relatórios de execução.")}</p></article><article><span className="step-number">{t("EXPERIÊNCIA PROFISSIONAL")}</span><h3>{t("Marketing e CRM")}</h3><p>{t("Organização de processos comerciais, relacionamento com clientes e estratégias de marketing digital.")}</p></article><article><span className="step-number">{t("PROJETO TECNOLÓGICO")}</span><h3>Marketing Intelligence AI</h3><p>{t("Iniciativa de inteligência artificial aplicada à análise de marketing e indicadores.")}</p></article><article><span className="step-number">{t("PROJETO COLABORATIVO")}</span><h3>CommunityLab</h3><p>{t("Projeto de análise de dados e inteligência artificial desenvolvido em contexto de hackathon.")}</p></article></div></section><section id="contato" className="contact"><p className="eyebrow">{t("Próximo passo")}</p><h2>{t("Vamos conversar sobre sua empresa?")}</h2><p>{t("Conte-nos sobre sua empresa e o desafio que deseja resolver.")}</p><form id="diagnostic-form" onSubmit={async event=>{event.preventDefault();if(busy||!token)return;const form=event.currentTarget;const data=Object.fromEntries(new FormData(form));setBusy(true);setStatus('');setAdvisorResult(null);const advisorConsent=!meeting&&advisorUiEnabled&&data.advisorConsent==='on';delete data.advisorConsent;if(advisorConsent)track('advisor_requested');try{const response=await fetch('/api/diagnostico',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,token,meetingRequested:meeting,language:lang==='en'?'en':'pt-BR',advisorConsent})});const result=await response.json();if(!response.ok||result.ok!==true)throw new Error(result.error||'Não foi possível enviar.');if(advisorConsent){const assessment=readAdvisor(result.advisor,lang);setAdvisorResult(assessment);if(assessment.status==='generated')track('advisor_generated');else{const raw=result.advisor?.status;const reason=raw==='rate_limited'||raw==='invalid_response'||raw==='disabled'||raw==='unavailable'?raw:'unknown';track('advisor_failed',{reason});track('advisor_fallback_shown');}}if(!advisorConsent)form.reset();else {const consentField=form.elements.namedItem('advisorConsent') as HTMLInputElement|null;if(consentField)consentField.checked=false;}setMeeting(false);track('generate_lead',{method:'diagnostic_form'});setStatus(meeting?(lang==='en'?'Meeting request sent to Prime Performance.':'Solicitação de reunião enviada à Prime Performance.'):'Solicitação enviada ao serviço de e-mail. Obrigado pelo contato!');}catch(error){if(advisorConsent)track('advisor_failed',{reason:'submission_failed'});setStatus(error instanceof Error?error.message:'Não foi possível enviar. Tente novamente.');}finally{setBusy(false);setToken('');setChallenge(n=>n+1);}}} style={{display:'grid',gap:'12px',maxWidth:'560px',margin:'24px auto',textAlign:'left'}}>{meeting&&<p role="status">{lang==='en'?'Exploratory meeting request — confirm your details below.':'Solicitação de reunião exploratória — confirme os dados abaixo.'}</p>}<label>{t("Nome")}<input name="nome" autoComplete="name" required style={{display:'block',width:'100%',padding:'12px',border:'1px solid #47617a',borderRadius:'8px',background:'#101f30',color:'#fff'}}/></label><label>{t("Empresa")}<input name="empresa" autoComplete="organization" required style={{display:'block',width:'100%',padding:'12px',border:'1px solid #47617a',borderRadius:'8px',background:'#101f30',color:'#fff'}}/></label><label>{t("E-mail")}<input name="email" type="email" autoComplete="email" required style={{display:'block',width:'100%',padding:'12px',border:'1px solid #47617a',borderRadius:'8px',background:'#101f30',color:'#fff'}}/></label><label>{t("Área de interesse")}<select name="area" required style={{display:'block',width:'100%',padding:'12px',border:'1px solid #47617a',borderRadius:'8px',background:'#101f30',color:'#fff'}}><option value="">{t("Selecione")}</option>{pillars.map(p=><option key={p.title} value={p.title}>{t(p.title)}</option>)}<option value="Mais de uma área">{t("Mais de uma área")}</option></select></label><label>{t("Desafio empresarial")}<textarea name="desafio" rows={4} required style={{display:'block',width:'100%',padding:'12px',border:'1px solid #47617a',borderRadius:'8px',background:'#101f30',color:'#fff'}}/></label><p>{t("Os dados serão enviados à Prime Performance por e-mail para responder à sua solicitação. A verificação antispam utiliza Cloudflare Turnstile. Evite incluir informações sensíveis.")}</p>{advisorUiEnabled&&!meeting&&<p><strong>Powered by GLM-4.7-Flash</strong> · {lang==='en'?'Optional AI assessment: Cloudflare processes the challenge, area and language to generate advice. Standard inference is not used for training; limited retention exceptions and operational metadata apply. Processing may occur internationally. For privacy questions or rights requests, contact contato@primeperformancedigital.com.br.':'Análise opcional por IA: a Cloudflare processa o desafio, área e idioma para gerar orientações. A inferência padrão não é usada para treinamento; aplicam-se exceções limitadas de retenção e metadados operacionais. O processamento pode ocorrer internacionalmente. Para dúvidas de privacidade ou exercício de direitos, contate contato@primeperformancedigital.com.br.'} <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener noreferrer">{lang==='en'?'Data usage':'Uso de dados'}</a> · <a href="https://developers.cloudflare.com/workers-ai/models/glm-4.7-flash/" target="_blank" rel="noopener noreferrer">{lang==='en'?'Model information':'Informações do modelo'}</a></p>}{advisorUiEnabled&&!meeting&&<label style={{display:'flex',gap:8,alignItems:'flex-start'}}><input type="checkbox" name="advisorConsent" disabled={busy}/><span>{lang==='en'?'Optional: I agree to send my business challenge, selected area and language to Cloudflare Workers AI for a preliminary assessment. Do not include personal or confidential information. You may submit without AI.':'Opcional: concordo com o envio do desafio empresarial, área selecionada e idioma à Cloudflare Workers AI para uma análise preliminar. Não inclua dados pessoais ou confidenciais. Você pode enviar sem IA.'}</span></label>}{siteKey?(mounted?<Turnstile key={`${challenge}-${lang}`} siteKey={siteKey} options={{action:'diagnostico',language:lang==='en'?'en':'pt-br'}} onSuccess={setToken} onExpire={()=>setToken('')} onError={()=>setToken('')}/>:null):<p>{t("Envio automático em configuração. Utilize o e-mail comercial abaixo.")}</p>}<button className="cta" type="submit" disabled={busy||!token}>{meeting?(busy?(lang==='en'?'Sending…':'Enviando…'):(lang==='en'?'Send meeting request':'Enviar solicitação de reunião')):t(busy?'Enviando…':'Solicitar diagnóstico')} <ArrowRight size={18}/></button><p role="status" aria-live="polite">{t(status)}</p></form>{advisorUiEnabled&&advisorResult&&<BusinessAdvisor result={advisorResult} lang={lang} onCta={()=>{track('advisor_cta_click',{assessment_status:advisorResult.status});setMeeting(true);document.getElementById('diagnostic-form')?.scrollIntoView({behavior:'smooth'});document.querySelector<HTMLInputElement>('#diagnostic-form input[name=nome]')?.focus();}}/>}<p>{t("Contato institucional: ")}<a href="mailto:contato@primeperformancedigital.com.br">contato@primeperformancedigital.com.br</a></p><p>{t("Contato comercial: ")}<a href="mailto:comercial@primeperformancedigital.com.br">comercial@primeperformancedigital.com.br</a></p></section>
<section id="fundador" className="founder-section" aria-labelledby="founder-heading">
  <div className="founder-copy">
    <p className="eyebrow">{lang==='en'?'Meet the founder':'Conheça o fundador'}</p>
    <h2 id="founder-heading">Marcus Corrêa Lopes Guedes</h2>
    <p className="founder-role">{lang==='en'?'Founder | Prime Performance Digital':'Fundador | Prime Performance Digital'}</p>
    <p>{lang==='en'?'Business management, strategy, marketing, data analytics and artificial intelligence — connected to support better business decisions and sustainable growth.':'Gestão, estratégia, marketing, análise de dados e inteligência artificial — competências integradas para apoiar melhores decisões empresariais e o crescimento sustentável.'}</p>
    <div className="actions">
      <a className="cta" href="#contato" onClick={()=>track("diagnostic_click",{placement:"founder"})}>{t("Solicite um diagnóstico")} <ArrowRight size={18}/></a>
      <a className="secondary founder-link" href="https://www.linkedin.com/in/marcusguedes/" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16}/></a>
    </div>
  </div>
  <figure className="founder-portrait"><img src="/images/marcus-guedes.webp" alt={lang==='en'?'Professional portrait of Marcus Corrêa Lopes Guedes':'Retrato profissional de Marcus Corrêa Lopes Guedes'} width={1122} height={1402} loading="lazy" decoding="async"/></figure>
</section></main><footer>{t("Prime Performance · Gestão, Estratégia, Marketing e Experiências")} <CookieConsent lang={lang}/></footer></>}
