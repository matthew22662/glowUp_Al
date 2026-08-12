import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const ctx={window:{}};vm.createContext(ctx);
for(const f of ['curriculum.js','textbooks.js','lesson_engine.js'])vm.runInContext(await readFile(f,'utf8'),ctx);
const C=ctx.window.Z360Curriculum,T=ctx.window.PONYATNO_TEXTBOOKS,E=ctx.window.Z360LessonEngine;
let lessons=0;const errors=[];
for(let g=1;g<=11;g++)for(const subject of C.subjects[String(g)]||[]){
 const tb=T.textbook(g,subject);if(!tb?.name)errors.push(`Учебник не назначен: ${g}/${subject}`);
 for(const chapter of C.roadmaps[subject]?.[String(g)]||[])for(let i=0;i<4;i++){
  const d=E.makeLesson(subject,chapter,g,i,`f-${lessons++}`);
  if((d.fullNotes||[]).length<5)errors.push(`Мало содержания: ${g}/${subject}/${chapter}/${i}`);
  if((d.examples||[]).length<1)errors.push(`Нет примера: ${g}/${subject}/${chapter}/${i}`);
  if((d.testQA||[]).length<5)errors.push(`Мало вопросов: ${g}/${subject}/${chapter}/${i}`);
  if(!Array.isArray(d.keyFacts)||d.keyFacts.length<2)errors.push(`Мало фактов: ${g}/${subject}/${chapter}/${i}`);
 }
}
if(errors.length){console.error(errors.slice(0,80).join('\n'));process.exit(1)}
console.log(`✓ full textbook-style notes: ${lessons} lessons`);
console.log('✓ each lesson: fuller notes + facts + example + >=5 topic questions');
