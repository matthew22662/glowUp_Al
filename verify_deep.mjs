import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const code = await readFile('lesson_engine.js','utf8');
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(code, sandbox);
const E = sandbox.window.Z360LessonEngine;
if (!E?.makeLesson) throw new Error('lesson engine not loaded');

const cases = [
  ['Физика','Тепловые явления',8,500],
  ['Алгебра','Квадратные уравнения',8,600],
  ['Химия','Атомы, элементы и периодическая система',8,500],
  ['Биология','Клетка и молекулярные основы жизни',9,450],
  ['История','Россия при Петре I',8,480]
];
const required = ['about','notes','mechanism','examples','terms','extra','dontConfuse','quick','testQA','mnemonic'];
const errors=[];
for (const [subject,chapter,grade,minWords] of cases) {
  const d=E.makeLesson(subject,chapter,grade,0,'verify');
  for (const key of required) {
    const v=d[key];
    if (!v || (Array.isArray(v) && !v.length)) errors.push(`${subject}/${chapter}: missing ${key}`);
  }
  if (!Array.isArray(d.about) || d.about.length!==3) errors.push(`${subject}/${chapter}: about must be 3 lines`);
  if (!Array.isArray(d.testQA) || d.testQA.length<3) errors.push(`${subject}/${chapter}: too few test questions`);
  const words=[...d.about,...d.notes,...d.mechanism,...d.examples,...d.extra,...d.dontConfuse,...d.quick,...d.testQA.flatMap(x=>[x.q,x.a]),d.mnemonic].join(' ').split(/\s+/).filter(Boolean).length;
  if (words<minWords) errors.push(`${subject}/${chapter}: ${words} words < ${minWords}`);
  console.log(`✓ ${subject}: ${words} words, ${d.testQA.length} контрольных вопросов`);
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log('✓ deep lesson structure: OK');
