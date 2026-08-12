import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const source=await readFile('lesson_engine.js','utf8');
const ctx={window:{}}; vm.createContext(ctx); vm.runInContext(source,ctx);
const E=ctx.window.Z360LessonEngine;
const d=E.makeLesson('Физика','Масса, плотность и взаимодействие тел',7,1,'density');
const errors=[];
if(d.title!=='Плотность вещества') errors.push('wrong density title: '+d.title);
const text=JSON.stringify(d);
for(const phrase of ['780 г','7,8 г/см³','1000 кг/м³','ρ = m/V']){
 if(!text.includes(phrase)) errors.push('density lesson missing '+phrase);
}
const qs=d.testQA.map(x=>x.q).join(' ');
for(const phrase of ['Что называется плотностью','единица плотности','Чему примерно равна плотность воды','Чем масса отличается']){
 if(!qs.includes(phrase)) errors.push('density QA missing '+phrase);
}
const forbidden=/(?:^|[\s«"'])составь\b|(?:^|[\s«"'])придумай\b|(?:^|[\s«"'])сформулируй\b|найди\s+сам\b|попробуй\s+объяснить\b/i;
const engineText=await readFile('lesson_engine.js','utf8');
if(forbidden.test(engineText)) errors.push('forbidden self-task wording remains');
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`✓ book lesson: ${d.title}, ${d.testQA.length} specific questions, concrete examples OK`);
