import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile('curriculum.js','utf8');
const sandbox = {window:{}};
vm.createContext(sandbox);
vm.runInContext(source,sandbox);
const C = sandbox.window.Z360Curriculum;
if (!C) throw new Error('curriculum not loaded');

const errors = [];
for (let g=1; g<=11; g++) {
  const subjects = C.subjects[g] || C.subjects[String(g)];
  if (!Array.isArray(subjects) || !subjects.length) errors.push(`grade ${g}: no subjects`);
  for (const subject of subjects || []) {
    const map = C.roadmaps[subject];
    const chapters = map && (map[g] || map[String(g)]);
    if (!Array.isArray(chapters) || chapters.length < 5) errors.push(`${g}/${subject}: no class-specific roadmap`);
    if (Array.isArray(chapters) && new Set(chapters).size !== chapters.length) errors.push(`${g}/${subject}: duplicate chapters`);
  }
}

const forbidden = [
 [5,'Информатика'],[6,'Информатика'],
 [6,'Обществознание'],[7,'Обществознание'],[8,'Обществознание'],
 [8,'Изобразительное искусство'],[9,'Изобразительное искусство'],
 [9,'Музыка'],[7,'Химия'],[7,'ОБЗР']
];
for (const [g,s] of forbidden) if ((C.subjects[g]||[]).includes(s)) errors.push(`forbidden 2026/27 pair: ${g}/${s}`);

const required = [[2,'Английский язык'],[4,'ОРКСЭ'],[7,'Информатика'],[7,'Физика'],[8,'Химия'],[8,'ОБЗР'],[9,'Обществознание']];
for (const [g,s] of required) if (!(C.subjects[g]||[]).includes(s)) errors.push(`required pair missing: ${g}/${s}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

let pairs=0, lessons=0;
for (let g=1; g<=11; g++) {
  for (const subject of C.subjects[g]) {
    pairs++;
    lessons += (C.roadmaps[subject][g] || C.roadmaps[subject][String(g)]).length * 4;
  }
}
console.log(`✓ curriculum ${C.version}: 11 grades, ${pairs} grade/subject pairs, ${lessons} lessons`);
