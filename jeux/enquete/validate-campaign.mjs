import { dossiers } from './dossiers.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ids = new Map(), flags = new Set(), titles = new Set(), places = new Set();
const counts = {affaires:0, lieux:0, indices:0, rapprochements:0};
for (const [i,d] of dossiers.entries()) {
  const num=i+1, chapter='dossier '+num;
  for (const field of ['title','opening','brief','ending','tone']) assert(d[field]?.trim(),chapter+': '+field);
  assert(!titles.has(d.title),chapter+': titre répété');
  titles.add(d.title); counts.affaires++;
  assert(d.rooms.length>=2,chapter+': lieux');
  assert.equal(new Set(d.rooms.map(r=>r.id)).size,d.rooms.length,chapter+': lieux répétés');
  assert.equal(d.theory.length,3,chapter+': trois hypothèses');
  assert.equal(new Set(d.theory).size,3,chapter+': hypothèses distinctes');
  const props=new Map();
  for(const room of d.rooms) {
    assert(room.label?.trim() && room.description?.trim(),chapter+': lieu sans description');
    assert(room.props.length>=2,chapter+': lieu vide');
    counts.lieux++; places.add(room.label);
    for(const p of room.props) {
      counts.indices++;
      assert(p.id && p.label?.trim() && p.text?.trim(),chapter+': indice non écrit');
      assert(!ids.has(p.id),chapter+': indice déjà utilisé '+p.id);
      assert(Number.isFinite(p.x) && Number.isFinite(p.y),chapter+': coordonnées invalide '+p.id);
      assert(p.x>0&&p.x<920&&p.y>0&&p.y<510,chapter+': indice hors scène '+p.id);
      assert(Array.isArray(p.needs),chapter+': dépendances invalides '+p.id);
      ids.set(p.id,num); props.set(p.id,p);
    }
  }
  assert(d.proof.length>0,chapter+': aucune combinaison gagnante');
  for(const combo of d.proof) {
    assert.equal(combo.length,2,chapter+': exactement deux preuves');
    assert(combo[0]!==combo[1] && combo.every(k=>props.has(k)),chapter+': preuves incompatibles');
  }
  const reachable=new Set();
  for(let n=0;n<props.size;n++) for(const p of props.values()){
    assert(p.needs.every(k=>props.has(k) || (ids.get(k)??Infinity)<num),chapter+': prérequis introuvable '+p.id);
    if(p.needs.every(k=>reachable.has(k)||(ids.get(k)??Infinity)<num))reachable.add(p.id);
  }
  assert.equal(reachable.size,props.size,chapter+': cycle dans les dépendances');
  if(d.bridge){
    assert(d.bridge.prompt?.trim() && d.bridge.feedback?.trim(),chapter+': conclusion liée incomplète');
    assert(d.bridge.options.length>=2 && d.bridge.options.every(k=>(ids.get(k)??Infinity)<num),chapter+': preuve de rappel absente ou future');
    assert(d.bridge.accepted.length && d.bridge.accepted.every(k=>d.bridge.options.includes(k)),chapter+': aucun rappel admis');
  }
  assert(d.choices.length>=2,chapter+': conséquences absentes');
  for(const [label,consequence,flag] of d.choices){
    assert(label?.trim() && consequence?.trim() && flag?.trim(),chapter+': conséquence incomplète');
    assert(!flags.has(flag),chapter+': conséquence répétée');
    flags.add(flag);
  }
  for(const cross of [d.cross,...(d.links??[])].filter(Boolean)){
    const sources=Array.isArray(cross.from)?cross.from:[cross.from];
    assert(sources.every(k=>(ids.get(k)??Infinity)<num),chapter+': lien sans source plus ancienne');
    assert(cross.requires.length && cross.requires.every(k=>props.has(k)||(ids.get(k)??Infinity)<num),chapter+': rapprochement incomplet');
    assert(cross.text?.trim(),chapter+': lien non écrit');
    counts.rapprochements++;
  }
}
assert(dossiers.length>=7);
const engine=readFileSync(new URL('./detective.js',import.meta.url),'utf8');
const trace=engine.match(/const traceIds=\[([^\]]*)\]/)?.[1];
for(const match of (trace??'').matchAll(/'([^']+)'/g)){
  assert(ids.has(match[1]),'Tableau des liens : pièce inconnue '+match[1]);
}
const chapterNumbers=dossiers.map(el=>Number(el.tone.match(/AFFAIRE (\d+)/)?.[1]));
assert.deepEqual(chapterNumbers,dossiers.map((_,i)=>i+1),'Numérotation incohérente.');
console.log(JSON.stringify({...counts, nomsDeLieuxDistincts:places.size},null,2));
