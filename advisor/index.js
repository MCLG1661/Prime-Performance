import {screenInput,screenOutput} from './privacy.js';
import {messagesFor} from './prompt.js';
import {runProvider} from './provider.js';
import {parseDiagnosis} from './schema.js';
export async function advise(data,env,{reserve,timeoutMs=12000}={}) {
 if(env?.ADVISOR_ENABLED!=='true') return {status:'disabled'};
 const input=screenInput(data);
 if(!input || !env.AI || typeof reserve!=='function') return {status:'unavailable'};
 let timer;
 try {
 // Reserve must be supplied by a durable quota gate; no production implementation yet.
 // A timeout bounds waiting, not provider execution. Do not start inference after a late reservation.
 let expired=false;
 const guarded=async()=>{if(!await reserve()) return {status:'rate_limited'};if(expired)return {status:'unavailable'};const result=await runProvider(env.AI,messagesFor(input));const diagnosis=parseDiagnosis(result?.response,input.language);return diagnosis&&screenOutput(diagnosis)?{status:'generated',diagnosis}:{status:'invalid_response'};};
 return await Promise.race([guarded(),new Promise(resolve=>{timer=setTimeout(()=>{expired=true;resolve({status:'unavailable'});},timeoutMs);})]);
 } catch {return {status:'unavailable'};} finally {clearTimeout(timer);}
}
