import { advise } from './index.js';
// Called only after SMTP acceptance. No production quota gate is wired yet.
export async function afterDelivery(data, language, consent, env, { reserve, advisor = advise } = {}) {
 if (env?.ADVISOR_ENABLED !== 'true' || consent !== true) return {ok:true};
 if (language !== undefined && !['pt-BR','en'].includes(language)) return {ok:true,advisor:{status:'unavailable'}};
 try {
  const result = await advisor({...data,challenge:data.desafio,language:language??'pt-BR'},env,{reserve});
  return {ok:true,advisor:result};
 } catch { return {ok:true,advisor:{status:'unavailable'}}; }
}
