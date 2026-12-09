import {screenInput,screenOutput} from './privacy.js';
import {messagesFor} from './prompt.js';
import {runProvider} from './provider.js';
import {parseDiagnosis} from './schema.js';
export async function advise(data,env,{reserve,timeoutMs=12000}={}) {
 if(env?.ADVISOR_ENABLED!=='true') return {status:'disabled'};
 const input=screenInput(data);
 if(!input || !env.AI || typeof reserve!=='function') {console.warn('advisor:',!input?'input_screened':!env.AI?'missing_ai_binding':'missing_reservation');return {status:'unavailable'};}
 let timer;
 try {
 // Reserve must be supplied by a durable quota gate; no production implementation yet.
 // A timeout bounds waiting, not provider execution. Do not start inference after a late reservation.
 let expired=false;
 const guarded=async()=>{let allowed;try{allowed=await reserve();}catch{console.warn('advisor: quota_failure');return {status:'unavailable'};}if(!allowed){console.warn('advisor: rate_limited');return {status:'rate_limited'};}if(expired)return {status:'unavailable'};let result;try{result=await runProvider(env.AI,messagesFor(input));}catch(error){console.warn('advisor: provider_failure',{code:Number.isSafeInteger(error?.code)?error.code:null,status:Number.isSafeInteger(error?.status)?error.status:null});return {status:'unavailable'};}const diagnosis=parseDiagnosis(result?.response,input.language);if(!diagnosis){console.warn('advisor: invalid_schema',{responseType:typeof result?.response,length:typeof result?.response==='string'?result.response.length:null});return {status:'invalid_response'};}if(!screenOutput(diagnosis)){console.warn('advisor: output_screened');return {status:'invalid_response'};}return {status:'generated',diagnosis};};
 return await Promise.race([guarded(),new Promise(resolve=>{timer=setTimeout(()=>{expired=true;console.warn('advisor: timeout');resolve({status:'unavailable'});},timeoutMs);})]);
 } catch {return {status:'unavailable'};} finally {clearTimeout(timer);}
}
