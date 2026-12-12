import fs from 'node:fs';
import assert from 'node:assert/strict';
import {categoryLabels,kinds,roundQuestions,makeTimeline} from './rounds.js';
const at=f=>new URL(f,import.meta.url);
const files=['original-bank.json','geo-bank.json','openquizz-bank.json'];
const bank=files.flatMap(f=>JSON.parse(fs.readFileSync(at(f),'utf8')));
const ids=new Set(),prompts=new Set(),categories={},origins={};
for(const q of bank){
  assert.match(q.id,/^[a-z]+-[0-9a-f]{16}$/);
  assert(!ids.has(q.id),'duplicate ID '+q.id);ids.add(q.id);
  const p=q.prompt.toLocaleLowerCase('fr').normalize('NFD').replace(/\p{M}+/gu,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  assert(!prompts.has(p),'duplicate prompt '+q.prompt);prompts.add(p);
  assert(categoryLabels[q.category]&&kinds[q.kind],q.id+' tags');
  assert(q.options.length===4&&new Set(q.options).size===4&&!q.options.some(x=>typeof x!=='string'||!x.trim()),q.id+' options');
  assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,q.id+' answer');
  assert(typeof q.explanation==='string'&&q.explanation.length>=28,q.id+' explanation');
  assert(!q.source||new URL(q.source).protocol==='https:',q.id+' source');
  categories[q.category]=(categories[q.category]||0)+1;origins[q.kind]=(origins[q.kind]||0)+1;
}
assert(bank.length>=2000);
for(const category of Object.keys(categoryLabels))assert(categories[category]>=15,'missing or underpopulated: '+category);
const byId=new Map(bank.map(q=>[q.id,q]));
for(let i=0;i<100;i++){
 const seed='test-'+i;const today=roundQuestions(bank,{seed,size:10});
 assert(today.length===10);
 assert.deepEqual(roundQuestions(bank,{seed,size:10}),today);
 assert(new Set(today.map(q=>q.category)).size===10);
 for(const q of today){const orig=byId.get(q.id);assert.equal(q.options[q.answer],orig.options[orig.answer]);}
 const f=makeTimeline(seed,20);
 for(const q of f){const [event,lo,hi]=q.id.match(/frise-(-?\d+)-(-?\d+)-(-?\d+)(?:$)/).slice(1).map(Number);assert(lo<hi);assert.equal(q.answer,event<lo?0:event>hi?2:1);}
}
for(const category of Object.keys(categoryLabels)){
 const q=roundQuestions(bank,{seed:'test',category,size:10});assert(q.every(q=>q.category===category));
}
console.log(JSON.stringify({total:bank.length,origins,categories},null,2));
