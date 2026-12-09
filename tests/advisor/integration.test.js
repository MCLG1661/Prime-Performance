import test from 'node:test';
import assert from 'node:assert/strict';
import {afterDelivery} from '../../advisor/delivery.js';
import {quotaReservation,nextReservation} from '../../advisor/quota.js';
import {MODEL} from '../../advisor/provider.js';
const data={nome:'Synthetic Person',empresa:'Synthetic Company',email:'synthetic@example.com',area:'Marketing',desafio:'Improve lead qualification'};
function setup(language='en'){
 let state,calls=0;
 const env={ADVISOR_ENABLED:'true',ADVISOR_FREE_PLAN_VERIFIED:'true',ADVISOR_QUOTA:{idFromName:n=>n,get:()=>({fetch:async()=>{const next=nextReservation(state,'2026-12-08');if(!next)return new Response(null,{status:429});state=next;return new Response(null,{status:204});}})},AI:{run:async(model,params)=>{calls++;assert.equal(model,MODEL);assert.equal(params.max_completion_tokens,2048);const input=JSON.parse(params.messages[1].content);assert.deepEqual(Object.keys(input),['language','area','challenge']);assert.equal(input.language,language);assert.equal(input.area,'marketing');return {choices:[{message:{content:JSON.stringify({schemaVersion:'1.0',language,summary:language==='en'?'Review lead quality.':'Avaliar qualidade dos leads.',pillars:['marketing'],opportunities:[],nextSteps:[],missingInformation:[]})}}]};}}};
 return {env,calls:()=>calls,submit:(consent=true,override={})=>afterDelivery({...data,...override},language,consent,env,{reserve:quotaReservation(env)})};
}
for(const language of ['en','pt-BR'])test('full simulated chain '+language,async()=>{const s=setup(language);const r=await s.submit();assert.equal(r.ok,true);assert.equal(r.advisor.status,'generated');assert.equal(r.advisor.diagnosis.language,language);assert.equal(s.calls(),1);});
test('daily cap preserves lead',async()=>{const s=setup();for(let i=0;i<20;i++)assert.equal((await s.submit()).advisor.status,'generated');assert.deepEqual(await s.submit(),{ok:true,advisor:{status:'rate_limited'}});assert.equal(s.calls(),20);});
test('no consent and sensitive challenge do not consume inference',async()=>{const s=setup();assert.deepEqual(await s.submit(false),{ok:true});assert.equal((await s.submit(true,{desafio:'synthetic@example.com'})).advisor.status,'unavailable');assert.equal(s.calls(),0);});
test('unverified free plan preserves lead',async()=>{const s=setup();delete s.env.ADVISOR_FREE_PLAN_VERIFIED;assert.deepEqual(await s.submit(),{ok:true,advisor:{status:'unavailable'}});assert.equal(s.calls(),0);});
test('provider rejection preserves lead',async()=>{const s=setup();s.env.AI.run=async()=>{throw Error('synthetic failure')};assert.deepEqual(await s.submit(),{ok:true,advisor:{status:'unavailable'}});});
