type Lang = 'pt' | 'en';
type Opportunity = {title:string; hypothesis:string; recommendation:string};
type Diagnosis = {schemaVersion:'1.0';language:'pt-BR'|'en';summary:string;pillars:string[];opportunities:Opportunity[];nextSteps:string[];missingInformation:string[]};
export type AdvisorResult = {status:'generated';diagnosis:Diagnosis}|{status:'unavailable'};
const pillars:Record<string,[string,string]>={management:['Gestão','Management'],strategy:['Estratégia','Strategy'],marketing:['Marketing','Marketing'],experiences:['Experiências','Experiences']};
const str=(v:unknown,max:number):v is string=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
const strings=(v:unknown,max:number):v is string[]=>Array.isArray(v)&&v.length<=3&&v.every(x=>str(x,max));
export function readAdvisor(value:unknown,lang:Lang):AdvisorResult {
 if(!value||typeof value!=='object')return {status:'unavailable'};
 const r=value as {status?:unknown;diagnosis?:Partial<Diagnosis>};
 const d=r.diagnosis;
 if(r.status!=='generated'||!d||d.schemaVersion!=='1.0'||d.language!==(lang==='en'?'en':'pt-BR')||!str(d.summary,1200)||!Array.isArray(d.pillars)||d.pillars.length>4||!d.pillars.every(p=>Object.hasOwn(pillars,p))||!Array.isArray(d.opportunities)||d.opportunities.length>3||!d.opportunities.every(o=>o&&str(o.title,200)&&str(o.hypothesis,600)&&str(o.recommendation,700))||!strings(d.nextSteps,440)||!strings(d.missingInformation,360))return {status:'unavailable'};
 return {status:'generated',diagnosis:d as Diagnosis};
}
export default function BusinessAdvisor({result,lang,onCta}:{result:AdvisorResult;lang:Lang;onCta:()=>void}){
 const en=lang==='en';const t=(pt:string,english:string)=>en?english:pt;
 const d=result.status==='generated'?result.diagnosis:null;
 return <section aria-label="Prime AI Business Advisor" aria-live="polite" style={{border:'1px solid #47617a',borderRadius:12,padding:20,maxWidth:560,margin:'24px auto',textAlign:'left',overflowWrap:'anywhere'}}>
 <p className="eyebrow">Prime AI Business Advisor</p><p><small>Built with Llama</small></p>
 {d?<><h3>{t('Seu diagnóstico preliminar','Your preliminary assessment')}</h3><p>{d.summary}</p>
 {d.pillars.length>0&&<p>{d.pillars.map(p=>pillars[p][en?1:0]).join(' · ')}</p>}
 {d.opportunities.length>0&&<><h4>{t('Oportunidades','Opportunities')}</h4>{d.opportunities.map((o,i)=><article key={i}><h5>{o.title}</h5><p><strong>{t('Hipótese: ','Hypothesis: ')}</strong>{o.hypothesis}</p><p><strong>{t('Recomendação: ','Recommendation: ')}</strong>{o.recommendation}</p></article>)}</>}
 {d.nextSteps.length>0&&<><h4>{t('Próximos passos','Next steps')}</h4><ul>{d.nextSteps.map((s,i)=><li key={i}>{s}</li>)}</ul></>}
 {d.missingInformation.length>0&&<><h4>{t('Informações a esclarecer','Information to clarify')}</h4><ul>{d.missingInformation.map((s,i)=><li key={i}>{s}</li>)}</ul></>}
 <p><small>{t('Análise preliminar gerada por IA, sujeita à validação especializada.','Preliminary AI-generated assessment, subject to expert validation.')}</small></p></>:<p>{t('Sua solicitação foi enviada. O diagnóstico por IA não está disponível neste momento. Nossa equipe poderá explorar seu desafio.','Your request was sent. The AI assessment is currently unavailable. Our team can explore your business challenge.')}</p>}
 <a className="cta" href="mailto:comercial@primeperformancedigital.com.br" onClick={onCta}>{t('Solicitar reunião exploratória','Request an exploratory meeting')}</a>
 </section>;
}
