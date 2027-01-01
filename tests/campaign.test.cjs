const test=require('node:test');
const assert=require('node:assert/strict');
const c=require('../campaign-core.js');
test('every affordable decision path completes without negative budget or invalid scores',()=>{let paths=0;function visit(s){if(s.index===5){paths++;assert.ok(c.outcome(s));assert.ok(s.budget>=0);assert.equal(s.history.length,5);assert.ok(s.river<=100&&s.trust<=100);return;}const choices=c.rounds[s.index].choices.filter(x=>c.available(s,x));assert.ok(choices.length);for(const x of choices)visit(c.choose(s,x.id));}visit(c.createCampaign());assert.ok(paths>30);});
test('earlier safeguards modify later outcomes',()=>{let s=c.createCampaign();s=c.choose(s,'avoid');s=c.choose(s,'limits');s=c.choose(s,'review');const after=c.choose(s,'citizen');assert.equal(after.history.at(-1).river,4);assert.match(c.context(s),/buffer.*limits/);});
test('resources reserved for remaining turns and invalid answers rejected',()=>{let s=c.createCampaign();assert.equal(c.choose(s,'invalid'),null);s=c.choose(s,'avoid');s=c.choose(s,'limits');assert.equal(c.choose(s,'corridor'),null);assert.ok(c.choose(s,'review'));});
