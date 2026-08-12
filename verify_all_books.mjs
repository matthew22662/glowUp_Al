import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const cs=await readFile('curriculum.js','utf8');
const es=await readFile('lesson_engine.js','utf8');
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(cs,ctx);vm.runInContext(es,ctx);
const C=ctx.window.Z360Curriculum,E=ctx.window.Z360LessonEngine;
const errs=[];let count=0;let minWords=1e9,minTitle='';
const bad=/(?:^|[\s«"'])составь\b|(?:^|[\s«"'])придумай\b|(?:^|[\s«"'])сформулируй\b|найди\s+сам\b|самостоятельно\s+придум/i;
for(let g=1;g<=11;g++){
 const subs=C.subjects[g]||C.subjects[String(g)];
 for(const subject of subs){
  const chapters=C.roadmaps[subject][g]||C.roadmaps[subject][String(g)];
  for(let ci=0;ci<chapters.length;ci++){
   for(let li=0;li<4;li++){
    const d=E.makeLesson(subject,chapters[ci],g,li,`${g}-${ci}-${li}`);count++;
    for(const k of ['about','notes','mechanism','examples','terms','extra','dontConfuse','quick','testQA']){
      if(!Array.isArray(d[k])||!d[k].length) errs.push(`${g}/${subject}/${d.title}: missing ${k}`);
    }
    if(d.about.length!==3) errs.push(`${g}/${subject}/${d.title}: about must be 3 lines`);
    if(d.testQA.length<4) errs.push(`${g}/${subject}/${d.title}: too few topic questions`);
    const text=JSON.stringify(d);
    if(bad.test(text)) errs.push(`${g}/${subject}/${d.title}: self-task wording`);
    if(!d.examples.some(x=>String(x).length>35)) errs.push(`${g}/${subject}/${d.title}: no concrete example`);
    const words=text.replace(/[{}\[\]":,]/g,' ').split(/\s+/).filter(Boolean).length;
    if(words<minWords){minWords=words;minTitle=`${g}/${subject}/${d.title}`}
   }
  }
 }
}
if(errs.length){console.error(errs.slice(0,60).join('\n'));console.error(`Total errors: ${errs.length}`);process.exit(1)}
console.log(`✓ ALL BOOKS: ${count} lessons checked; min structured payload ${minWords} words (${minTitle})`);
