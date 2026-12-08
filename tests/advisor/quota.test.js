import test from 'node:test';
import assert from 'node:assert/strict';
import {nextReservation,quotaReservation,DAILY_LIMIT} from '../../advisor/quota.js';
test('daily ceiling and reset',()=>{let state;for(let i=0;i<DAILY_LIMIT;i++)state=nextReservation(state,'2026-12-08');assert.equal(state.count,20);assert.equal(nextReservation(state,'2026-12-08'),null);assert.equal(nextReservation(state,'2026-12-09').count,1);});
test('invalid counter fails closed',()=>assert.equal(nextReservation({day:'x',count:-1},'x'),null));
test('unverified plan blocks reservation',async()=>assert.rejects(quotaReservation({})()));
test('binding maps statuses',async()=>{for(const status of [204,429,500]){const reserve=quotaReservation({ADVISOR_FREE_PLAN_VERIFIED:'true',ADVISOR_QUOTA:{idFromName:n=>n,get:()=>({fetch:async()=>({status})})}});if(status===500)await assert.rejects(reserve());else assert.equal(await reserve(),status===204);}});
