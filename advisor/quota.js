// Global reservation through a private Durable Object binding. Fail closed.
export const DAILY_LIMIT=20;
export function quotaReservation(env) {
 return async()=>{
  if(env?.ADVISOR_FREE_PLAN_VERIFIED!=='true'||!env.ADVISOR_QUOTA){console.warn('advisor quota: missing binding or free-plan attestation');throw Error('quota unavailable');}
  const ns=env.ADVISOR_QUOTA;
  const response=await ns.get(ns.idFromName('prime-advisor-global')).fetch('https://quota.internal/reserve',{method:'POST'});
  if(response.status===429)return false;
  if(response.status!==204){console.warn('advisor quota: unexpected response');throw Error('quota unavailable');}
  return true;
 };
}
export function nextReservation(previous,day){
 const count=previous?.day===day?previous.count:0;
 if(!Number.isSafeInteger(count)||count<0||count>=DAILY_LIMIT)return null;
 return {day,count:count+1};
}
