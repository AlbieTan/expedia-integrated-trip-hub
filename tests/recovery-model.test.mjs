import {test} from 'node:test';
import assert from 'node:assert/strict';
import {classifySupport,initialRecovery,recoveryReducer,GOODWILL_LIMIT_USD} from '../src/recovery-model.ts';
const step=(state,type)=>recoveryReducer(state,{type});
const reported=()=>recoveryReducer(initialRecovery,{type:'report',issue:'hotel-refusal',message:'The hotel refused my confirmed booking. I was denied check-in.'});
const verified=()=>step(step(reported(),'connect'),'verify');

test('routing distinguishes present refusal, hypothetical questions and explicit human requests',()=>{
 assert.equal(classifySupport('I was denied check-in.'),'urgent');
 assert.equal(classifySupport('The hotel won’t honour my booking'),'urgent');
 assert.equal(classifySupport('What happens if I am denied check-in?'),'routine');
 assert.equal(classifySupport('I was not denied check-in'),'routine');
 assert.equal(classifySupport('Please connect me to a human'),'human');
 assert.equal(classifySupport('I was denied check-in. Please get me a human agent.'),'urgent');
 assert.equal(classifySupport('Where is my booking reference?'),'routine');
});
test('refund requires a human-verified eligible case and an explicit refund path',()=>{
 for(const state of [initialRecovery,reported(),step(reported(),'connect'),verified()])
  assert.equal(step(state,'simulate-deadline'),state);
 const triage=reported(); assert.equal(step(triage,'request-refund'),triage);
});
test('goodwill is capped and cannot be issued before verification or duplicated',()=>{
 assert.equal(step(initialRecovery,'accept-goodwill').goodwillUSD,0);
 const credit=step(verified(),'accept-goodwill');
 assert.equal(credit.goodwillUSD,75);assert.ok(credit.goodwillUSD<=GOODWILL_LIMIT_USD);
 assert.equal(step(credit,'accept-goodwill'),credit);
});
test('replacement consumes original payment without also producing a refund',()=>{
 const replacement=step(verified(),'rebook');
 assert.equal(replacement.stage,'rebooked');
 assert.equal(step(replacement,'request-refund'),replacement);
 assert.equal(step(replacement,'simulate-deadline'),replacement);
});
test('eligible unresolved case initiates a refund exactly once and cannot also rebook',()=>{
 const pending=step(verified(),'request-refund');
 assert.equal(pending.stage,'waiting');
 const refund=step(pending,'simulate-deadline');
 assert.equal(refund.stage,'refund-initiated');assert.equal(refund.elapsedHours,12);
 assert.equal(step(refund,'simulate-deadline'),refund);
 assert.equal(step(refund,'rebook'),refund);
 assert.equal(recoveryReducer(refund,{type:'report',issue:'hotel-refusal',message:'Again'}),refund);
});
test('goodwill is independent of the remedy and accepting a replacement while waiting closes the refund path',()=>{
 const credited=step(verified(),'accept-goodwill');
 const replacement=step(step(credited,'request-refund'),'rebook');
 assert.equal(replacement.stage,'rebooked');assert.equal(replacement.goodwillUSD,75);
 assert.equal(step(replacement,'simulate-deadline'),replacement);
});
