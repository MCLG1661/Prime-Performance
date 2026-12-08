import {DurableObject} from 'cloudflare:workers';
import {nextReservation} from '../../advisor/quota.js';
export class AdvisorQuota extends DurableObject {
 async fetch(request){
  if(request.method!=='POST'||new URL(request.url).pathname!=='/reserve')return new Response(null,{status:404});
  const day=new Date().toISOString().slice(0,10);
  const allowed=await this.ctx.storage.transaction(async tx=>{
   const next=nextReservation(await tx.get('daily'),day);
   if(!next)return false;
   await tx.put('daily',next);
   return true;
  });
  return new Response(null,{status:allowed?204:429});
 }
}
export default {fetch(){return new Response(null,{status:404});}};
