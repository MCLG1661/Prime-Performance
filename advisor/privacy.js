const areas=new Map([['Gestão','management'],['Estratégia','strategy'],['Marketing','marketing'],['Experiências','experiences'],['Mais de uma área','multiple'],...['management','strategy','marketing','experiences','multiple'].map(x=>[x,x])]);
// Conservative heuristic only; not anonymization or comprehensive DLP.
export function hasSensitivePattern(text) {
 return /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\d[ .()+-]*){8,}|https?:\/\/|(?:password|senha|api[_ -]?key|secret|token)\s*[:=]/iu.test(text);
}
export function screenInput(data) {
 if(!data || !['pt-BR','en'].includes(data.language) || !areas.has(data.area) || typeof data.challenge!=='string') return null;
 const challenge=data.challenge.trim();
 if(!challenge || challenge.length>2000 || hasSensitivePattern(challenge)) return null;
 for(const key of ['nome','empresa','email']) {const v=data[key];if(typeof v==='string' && v.trim().length>=3 && challenge.toLowerCase().includes(v.trim().toLowerCase())) return null;}
 return {language:data.language,area:areas.get(data.area),challenge};
}
export function screenOutput(value) {
 const strings=[value.summary,...value.nextSteps,...value.missingInformation,...value.opportunities.flatMap(x=>[x.title,x.hypothesis,x.recommendation])];
 return strings.every(x=>!hasSensitivePattern(x));
}
