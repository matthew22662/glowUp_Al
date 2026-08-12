(() => {
'use strict';
const C=window.Z360Curriculum,S=window.PONYATNO_SOURCES||{},T=window.PONYATNO_TEXTBOOKS||{},F=window.PONYATNO_FEATURES||{},E=window.Z360LessonEngine;
const app=document.getElementById('app'),modal=document.getElementById('modal'),modalContent=document.getElementById('modalContent');
const esc=(s='')=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const subjectEmoji=s=>({
 'Русский язык':'✍️','Литературное чтение':'📖','Литература':'📚','Математика':'➗','Алгебра':'𝒙²','Геометрия':'📐','Вероятность и статистика':'🎲','Окружающий мир':'🌍','История':'🏛️','Обществознание':'⚖️','География':'🗺️','Биология':'🧬','Физика':'⚡','Химия':'🧪','Английский язык':'🇬🇧','Информатика':'💻','Труд (технология)':'🛠️','Изобразительное искусство':'🎨','Музыка':'🎵','Физическая культура':'🏃','ОРКСЭ':'🤝','ОБЗР':'🛡️','Индивидуальный проект':'🚀'
}[s]||'✨');
function initMotion(){
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 document.querySelectorAll('.reveal-on-scroll').forEach(el=>{
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{threshold:.08});
  io.observe(el);
 });
 document.querySelectorAll('.tilt-card').forEach(card=>{
  card.addEventListener('pointermove',e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.setProperty('--rx',`${(-y*5).toFixed(2)}deg`);card.style.setProperty('--ry',`${(x*7).toFixed(2)}deg`);
   card.style.setProperty('--mx',`${((e.clientX-r.left)/r.width*100).toFixed(1)}%`);card.style.setProperty('--my',`${((e.clientY-r.top)/r.height*100).toFixed(1)}%`);
  });
  card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')});
 });
}
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const state={grade:+localStorage.getItem('p_grade')||8,subject:localStorage.getItem('p_subject')||'',chapter:0,lesson:0,target:+localStorage.getItem('p_target')||9,completed:load('p_completed',[]),eventDone:load('p_eventDone',[]),account:load('p_account',null),api:{checked:false,online:false,ai:false,price:399}};
function subjects(g){return C.subjects[String(g)]||C.subjects[g]||[]}
function chapters(g,s){const m=C.roadmaps[s],a=m&&(m[String(g)]||m[g]);if(!Array.isArray(a)||!a.length)throw new Error(`Нет программы ${g}/${s}`);return a}
function ensureSubject(){const a=subjects(state.grade);if(!a.includes(state.subject))state.subject=a[0]}
function save(){ensureSubject();localStorage.setItem('p_grade',state.grade);localStorage.setItem('p_subject',state.subject);localStorage.setItem('p_target',state.target);localStorage.setItem('p_completed',JSON.stringify(state.completed));localStorage.setItem('p_eventDone',JSON.stringify(state.eventDone));localStorage.setItem('p_account',JSON.stringify(state.account));document.getElementById('gradeBtn').textContent=`${state.grade} класс`;document.getElementById('accountBtn').textContent=state.account?(state.account.plan==='pro'?'Pro · '+state.account.name:state.account.name):'Войти'}
function id(ci,li){return `g${state.grade}-${state.subject}-${ci}-${li}`}
function getLesson(){return E.makeLesson(state.subject,chapters(state.grade,state.subject)[state.chapter],state.grade,state.lesson,id(state.chapter,state.lesson))}
function openModal(html){modalContent.innerHTML=html;modal.classList.add('open');modal.setAttribute('aria-hidden','false')}
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
async function api(path,opt={}){const headers={'Content-Type':'application/json',...(opt.headers||{})};if(state.account?.token)headers.Authorization=`Bearer ${state.account.token}`;const r=await fetch(path,{...opt,headers});const ct=r.headers.get('content-type')||'';const data=ct.includes('json')?await r.json():await r.blob();if(!r.ok)throw new Error(data?.error||`HTTP ${r.status}`);return data}
async function checkApi(){if(state.api.checked)return;state.api.checked=true;try{const h=await api('/api/health');state.api.online=true;state.api.ai=!!h.ai;const cfg=await api('/api/public-config');state.api.price=cfg.proPrice||399}catch{state.api.online=false}}
function sourceList(subject){const main=T.textbook?T.textbook(state.grade,subject):null;return [...(main?[{name:main.name,note:`Основная учебная линия · ${main.publisher||''}`}]:[]),...(S[subject]||[]).slice(0,1)]}
function renderHome(){
 ensureSubject();save();
 const sample=E.makeLesson('Физика','Масса, плотность и взаимодействие тел',7,1,'sample-density');
 app.innerHTML=`<div class="wrap premium-home">
  <section class="premium-hero reveal-on-scroll"><div class="hero-floaters" aria-hidden="true"><span>⚛️</span><span>🧬</span><span>π</span><span>🧪</span><span>📚</span><span>✨</span></div>
   <div class="premium-hero-copy">
    <span class="premium-pill">Электронная школа 1–11 классов</span>
    <h1>Учебник, который <span>наконец хочется читать.</span></h1>
    <p>Готовые конспекты без воды: определения, формулы, конкретные примеры, важные отличия, дополнительная информация и вопросы именно по теме.</p>
    <div class="hero-proof">
     <span>✓ Все основные школьные предметы</span>
     <span>✓ Готовые примеры вместо «сделай сам»</span>
     <span>✓ Помощник знает открытый урок</span>
    </div>
    <div class="actions premium-actions">
     <button class="primary premium-primary" id="toSubjects">Начать учиться</button>
     <button class="pro-button premium-pro" id="toPro">Посмотреть Pro</button>
    </div>
   </div>
   <div class="hero-preview">
    <div class="preview-window">
     <div class="preview-top"><span></span><span></span><span></span><b>Физика · 7 класс</b></div>
     <span class="eyebrow">Пример урока</span>
     <h3>Плотность вещества</h3>
     <p>${esc(sample.about[1])}</p>
     <div class="preview-formula">ρ = m / V</div>
     <div class="preview-example"><b>Пример</b><span>780 г ÷ 100 см³ = 7,8 г/см³</span></div>
     <small>Так выглядит каждый конспект: готовое объяснение, а не инструкция ученику.</small>
    </div>
   </div>
  </section>

  <section class="value-strip reveal-on-scroll">
   <div><b>1–11</b><span>классы</span></div>
   <div><b>${subjects(state.grade).length}</b><span>предметов в ${state.grade} классе</span></div>
   <div><b>4</b><span>коротких конспекта в каждой теме</span></div>
   <div class="value-pro"><b>Pro</b><span>ИИ, память, языки и подготовка</span></div>
  </section>

  <section class="section" id="grades">
   <div class="section-head premium-section-head"><div><span class="eyebrow">Шаг 1</span><h2>Выбери класс</h2></div><span>сейчас выбран ${state.grade}</span></div>
   <div class="grade-grid premium-grade-grid">${Array.from({length:11},(_,i)=>i+1).map(g=>`<button class="grade ${g===state.grade?'active':''}" data-grade="${g}"><span><b>${g}</b><small>класс</small></span></button>`).join('')}</div>
  </section>

  <section class="section" id="subjects">
   <div class="section-head premium-section-head"><div><span class="eyebrow">Шаг 2</span><h2>Предметы ${state.grade} класса</h2></div><span>${subjects(state.grade).length} предметов</span></div>
   <div class="subject-grid premium-subject-grid">${subjects(state.grade).map(s=>`<button class="card premium-card tilt-card reveal-on-scroll" data-subject="${esc(s)}"><span class="subject-emoji" aria-hidden="true">${subjectEmoji(s)}</span><span class="icon">${esc(C.icons[s]||'•')}</span><h3>${esc(s)}</h3><p>${esc((C.descriptions[s]||'Основные темы школьной программы.').replace(/^Курс «[^»]+».*$/,'Полный школьный курс с готовыми электронными конспектами.'))}</p><div class="meta"><span>${chapters(state.grade,s).length} тем</span><span>${chapters(state.grade,s).length*4} урока</span></div><span class="card-arrow">Открыть →</span></button>`).join('')}</div>
  </section>

  <section class="event-showcase reveal-on-scroll" id="eventCard">
   <div class="autumn-decoration">🍂 <span>🍁</span> 🍃</div>
   <div><span class="premium-pill autumn-pill">Сезонная программа</span><h2>Осенний старт</h2><p>21 день коротких повторений перед новым классом. Выбираешь будущий класс — получаешь небольшой план на каждый день.</p></div>
   <button class="secondary autumn-button">Открыть программу →</button>
  </section>

  <section class="pro-showcase reveal-on-scroll">
   <div class="pro-showcase-copy"><span class="premium-pill pro-pill">Понятно Pro</span><h2>Не только уроки. Система, которая помогает учиться сильнее.</h2><p>Фото задания, аудио → конспект, память, скорочтение, языки, экзаменационный режим, умное повторение и личная аналитика.</p><button class="pro-button premium-pro" id="homeBuyPro">Посмотреть Pro · ${state.api.price||399} ₽/мес</button></div>
   <div class="mini-feature-grid">${(F.pro||[]).slice(0,6).map(x=>`<button class="mini-feature" data-feature="${x.id}"><span>${x.icon}</span><b>${esc(x.title)}</b><small>${esc(x.desc)}</small></button>`).join('')}</div>
  </section>
 </div>`;
 document.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{state.grade=+b.dataset.grade;state.chapter=0;ensureSubject();save();renderHome();setTimeout(()=>document.getElementById('subjects')?.scrollIntoView({behavior:'smooth'}),30)});
 document.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{state.subject=b.dataset.subject;state.chapter=0;state.lesson=0;save();renderCourse()});
 document.querySelectorAll('[data-feature]').forEach(b=>b.onclick=()=>openFeature(b.dataset.feature));
 document.getElementById('eventCard').onclick=renderEvent;
 document.getElementById('toSubjects').onclick=()=>document.getElementById('subjects')?.scrollIntoView({behavior:'smooth'});
 document.getElementById('toPro').onclick=renderPro;
 document.getElementById('homeBuyPro').onclick=renderPro;
 initMotion();
}
function renderCourse(){
 ensureSubject();
 const ch=chapters(state.grade,state.subject);
 if(state.chapter>=ch.length)state.chapter=0;
 const current=ch[state.chapter];
 const lessons=Array.from({length:4},(_,i)=>E.makeLesson(state.subject,current,state.grade,i,id(state.chapter,i)));
 app.innerHTML=`<div class="course premium-course">
  <aside class="side"><button class="back" id="backHome">← Все предметы</button><div class="side-title"><small>${state.grade} класс</small><h2>${esc(state.subject)}</h2></div><div class="chapters">${ch.map((x,i)=>`<button data-ch="${i}" class="${i===state.chapter?'active':''}">${esc(x)}</button>`).join('')}</div></aside>
  <section class="course-main"><span class="eyebrow">${esc(state.subject)} · ${state.grade} класс</span><h1>${esc(current)}</h1><p>Открой короткий конспект по учебной теме: главное содержание, готовый пример, важные слова и вопросы по теме.</p><div class="lesson-list">${lessons.map((l,i)=>`<button class="lesson-link premium-lesson-link" data-lesson="${i}"><span class="num">${i+1}</span><span><strong>${esc(l.title)}</strong><small>${state.completed.includes(id(state.chapter,i))?'✓ Изучен':'Конспект · пример · контрольная'}</small></span><span class="go">Читать →</span></button>`).join('')}</div></section>
 </div>`;
 document.getElementById('backHome').onclick=renderHome;
 document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{state.chapter=+b.dataset.ch;state.lesson=0;renderCourse()});
 document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{state.lesson=+b.dataset.lesson;renderLesson()});
 initMotion();
}
async function renderLesson(){
 const d=getLesson(),sources=sourceList(state.subject),mainSource=sources[0];
 const full=(d.fullNotes||d.compactNotes||d.notes||d.summary||[]).filter(Boolean).slice(0,16);
 const examples=(d.examples||[]).slice(0,3);
 const facts=(d.keyFacts||[]).slice(0,12);
 const terms=(d.terms||[]).slice(0,8).map(x=>`<div class="term-item"><b>${esc(x.term)}</b><span>${esc(x.definition)}</span></div>`).join('');
 const remember=(d.remember||d.quick||[]).slice(0,7);
 const pitfalls=(d.dontConfuse||[]).slice(0,5);
 const qa=(d.testQA||[]).slice(0,8).map((x,i)=>`<details class="qa"><summary>${i+1}. ${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('');
 app.innerHTML=`<article class="lesson textbook-lesson full-textbook-lesson">
  <button class="back" id="backCourse">← К теме</button>
  <div class="crumb">${state.grade} класс · ${esc(state.subject)} · ${esc(d.chapter)}</div>
  <h1>${esc(d.title)}</h1>
  ${mainSource?`<div class="textbook-source"><span>📘 Учебная линия</span><b>${esc(mainSource.name)}</b><small>Конспект написан своими словами и охватывает основные сведения темы. Для буквальной сверки каждого параграфа нужен электронный экземпляр конкретного учебника.</small></div>`:''}
  <div class="lesson-tools"><button class="tool" id="askLesson">Спросить помощника</button><button class="tool" id="voiceLesson">Озвучить</button><button class="tool" id="noteLesson">Заметка</button><button class="tool" id="completeLesson">${state.completed.includes(d.id)?'✓ Изучен':'Отметить изученным'}</button></div>

  <section class="book-section main-notes"><span class="block-kicker">Содержание темы</span><h2>Полный конспект</h2><div id="summaryText">${full.map(x=>`<p>${esc(x)}</p>`).join('')}${d.formulas?.length?`<div class="formula">${d.formulas.slice(0,7).map(esc).join('<br>')}</div>`:''}</div></section>

  ${facts.length?`<section class="book-section facts-block"><span class="block-kicker">Точно знать</span><h2>Правила, факты и связи</h2><ul id="factsText">${facts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}

  <section class="book-section example-block"><span class="block-kicker">Готовые разборы</span><h2>Примеры</h2><div id="examplesText">${examples.map((x,i)=>`<div class="worked-example"><b>Пример ${i+1}</b><p>${esc(x)}</p></div>`).join('')}</div></section>

  ${terms?`<section class="book-section"><span class="block-kicker">Термины</span><h2>Слова и определения</h2><div class="terms-grid" id="termsText">${terms}</div></section>`:''}

  ${pitfalls.length?`<section class="book-section warning-block"><span class="block-kicker">Важно</span><h2>Что нельзя упустить</h2><ul>${pitfalls.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}

  ${remember.length?`<section class="book-section remember-block"><span class="block-kicker">Итог</span><h2>Что нужно запомнить</h2><ul id="rememberText">${remember.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}

  <section class="book-section control-block"><span class="block-kicker">Контроль</span><h2>Вопросы именно по теме</h2><div id="qaText">${qa}</div></section>
 </article>`;
 document.getElementById('backCourse').onclick=renderCourse;
 document.getElementById('askLesson').onclick=()=>openAssistant(d);
 document.getElementById('noteLesson').onclick=()=>openNote(d);
 document.getElementById('completeLesson').onclick=()=>{state.completed=state.completed.includes(d.id)?state.completed.filter(x=>x!==d.id):[...state.completed,d.id];save();syncProgress();renderLesson()};
 document.getElementById('voiceLesson').onclick=()=>speakLesson(d);
 await checkApi();
 if(state.api.ai)refreshLessonWithAi(d,sources);
}
async function refreshLessonWithAi(d,sources){
 const key='p_ai_deep_'+d.id;
 const cached=load(key,null);
 if(cached){applyAiLesson(cached);return}
 try{
   const x=await api('/api/lesson-ai',{method:'POST',body:JSON.stringify({grade:state.grade,subject:state.subject,chapter:d.chapter,title:d.title,sources:sources.map(s=>s.name)})});
   if(x.notes||x.summary){localStorage.setItem(key,JSON.stringify(x));applyAiLesson(x)}
 }catch{}
}
function applyAiLesson(x){
 const s=document.getElementById('summaryText');
 if(s&&Array.isArray(x.notes))s.innerHTML=x.notes.map(v=>`<p>${esc(v)}</p>`).join('')+(Array.isArray(x.formulas)&&x.formulas.length?`<div class="formula">${x.formulas.map(esc).join('<br>')}</div>`:'');
 const f=document.getElementById('factsText');if(f&&Array.isArray(x.keyFacts))f.innerHTML=x.keyFacts.map(v=>`<li>${esc(v)}</li>`).join('');
 const e=document.getElementById('examplesText');if(e&&Array.isArray(x.examples))e.innerHTML=x.examples.map((v,i)=>`<div class="worked-example"><b>Пример ${i+1}</b><p>${esc(v)}</p></div>`).join('');
 const q=document.getElementById('qaText');if(q&&Array.isArray(x.testQA))q.innerHTML=x.testQA.map((v,i)=>`<details class="qa"><summary>${i+1}. ${esc(v.q)}</summary><p>${esc(v.a)}</p></details>`).join('');
 const t=document.getElementById('termsText');if(t&&Array.isArray(x.terms))t.innerHTML=x.terms.map(v=>`<div class="term-item"><b>${esc(v.term)}</b><span>${esc(v.definition)}</span></div>`).join('');
 const r=document.getElementById('rememberText');if(r&&Array.isArray(x.remember))r.innerHTML=x.remember.map(v=>`<li>${esc(v)}</li>`).join('');
}
async function speakLesson(d){
 const text=[...(d.compactNotes||d.notes||d.summary||[]),...(d.examples||[]),...(d.remember||d.quick||[])].join(' ');
 await checkApi();
 if(state.api.ai){try{const r=await fetch('/api/tts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})});if(r.ok){const blob=await r.blob();new Audio(URL.createObjectURL(blob)).play();return}}catch{}}
 if('speechSynthesis'in window){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ru-RU';speechSynthesis.speak(u)}else alert('Озвучка недоступна в этом браузере.');
}

function renderPro(){
 app.innerHTML=`<div class="wrap pro-page premium-pro-page">
  <section class="pro-hero">
   <div><span class="premium-pill pro-pill">Понятно Pro</span><h1>Инструменты, которые превращают конспекты в личную систему обучения.</h1><p>Школьные уроки остаются основой. Pro добавляет ИИ-разборы, работу с фото и аудио, память, языки, подготовку и аналитику.</p>
   <div class="actions"><button class="pro-button premium-pro" id="buyPro">Подключить Pro · ${state.api.price||399} ₽/мес</button><button class="secondary glass-secondary" id="accountPro">У меня уже есть доступ</button></div></div>
   <div class="price-card"><span>PRO</span><b>${state.api.price||399} ₽</b><small>в месяц</small><ul><li>Фото → разбор задания</li><li>Аудио → готовый конспект</li><li>Умное повторение</li><li>Память и скорочтение</li><li>3 языка</li><li>Экзаменационный режим</li></ul><button class="pro-button" id="priceBuy">Попробовать Pro</button></div>
  </section>
  <section class="section"><div class="section-head premium-section-head"><div><span class="eyebrow">Внутри Pro</span><h2>Что получает ученик</h2></div><span>всё в одном аккаунте</span></div><div class="feature-grid premium-feature-grid">${(F.pro||[]).map(x=>`<button class="card feature-card premium-feature-card ${state.account?.plan==='pro'?'':'locked'}" data-feature="${x.id}"><span class="feature-glow">${x.icon}</span><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p>${state.account?.plan==='pro'?'<span class="pro-badge">Доступно</span>':'<span class="pro-badge">Pro</span>'}</button>`).join('')}</div></section>
  <section class="free-pro-compare"><div><span class="eyebrow">Free</span><h3>Школьная база</h3><p>Конспекты по предметам, примеры, вопросы по теме, помощник в базовом режиме.</p></div><div class="compare-pro"><span class="eyebrow">Pro</span><h3>Персональная система</h3><p>Всё из Free + фото, аудио, языки, память, сезонные программы, экзамены и расширенная аналитика.</p></div></section>
 </div>`;
 document.querySelectorAll('[data-feature]').forEach(b=>b.onclick=()=>openFeature(b.dataset.feature));
 document.getElementById('buyPro').onclick=startCheckout;
 document.getElementById('priceBuy').onclick=startCheckout;
 document.getElementById('accountPro').onclick=openAccount;
 initMotion();
}
function requirePro(id){if(state.account?.plan==='pro')return true;if(['memory','speed','languages'].includes(id))return true;openModal(`<span class="eyebrow">Pro</span><h2>Эта функция входит в Pro</h2><p>Подключи Pro или войди в аккаунт, которому администратор уже дал доступ.</p><div class="actions"><button class="pro-button" id="modalBuy">Подключить Pro</button><button class="secondary" id="modalLogin">Войти</button></div>`);document.getElementById('modalBuy').onclick=startCheckout;document.getElementById('modalLogin').onclick=openAccount;return false}
function openFeature(id){if(id==='autumn'){renderEvent();return}if(!requirePro(id))return;if(id==='memory'){app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">Техника обучения</span><h1>Запоминание</h1><div class="memory-list">${(F.memoryTechniques||[]).map(x=>`<div class="memory-item"><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('')}</div></div>`}else if(id==='speed'){app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">Тренировка</span><h1>Скорочтение</h1><p>Цель — увеличить темп, не теряя понимание. Читай текст одну минуту, затем ответь на вопрос.</p><div class="speed-box"><div class="reading-text" id="readingText">Научное знание развивается не только благодаря новым фактам, но и благодаря новым способам связывать уже известные наблюдения. Хороший читатель замечает структуру текста: тезис, объяснение, пример и вывод. Это позволяет читать быстрее без поверхностного «проглатывания» слов.</div><div class="big-number" id="timer">60</div><button class="primary" id="startTimer">Начать минуту</button></div></div>`;document.getElementById('startTimer').onclick=()=>{let n=60;document.getElementById('startTimer').disabled=true;const t=setInterval(()=>{n--;document.getElementById('timer').textContent=n;if(n<=0){clearInterval(t);document.getElementById('timer').textContent='Готово';document.getElementById('startTimer').disabled=false}},1000)}}else if(id==='languages'){renderLanguages()}else if(id==='photo'){renderPhoto()}else if(id==='audio'){renderAudio()}else if(id==='repeat'){renderRepeat()}else if(id==='exam'){openExam()}else if(id==='analytics'){renderAnalytics()}if(document.getElementById('fBack'))document.getElementById('fBack').onclick=renderPro}
function renderLanguages(lang='English'){const words=F.languages?.[lang]||[];app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">Языки</span><h1>Мини-урок</h1><div class="lang-box"><div class="lang-tabs">${Object.keys(F.languages||{}).map(l=>`<button data-lang="${l}" class="${l===lang?'active':''}">${l}</button>`).join('')}</div>${words.map(w=>`<div class="memory-item"><div class="word">${esc(w.word)}</div><p><b>${esc(w.meaning)}</b></p><p>${esc(w.example)}</p></div>`).join('')}</div></div>`;document.getElementById('fBack').onclick=renderPro;document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>renderLanguages(b.dataset.lang))}
function renderPhoto(){app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">ИИ-помощник</span><h1>Разобрать задание по фотографии</h1><div class="photo-box"><div class="upload"><input type="file" id="photoInput" accept="image/*"><p>Сфотографируй условие целиком и без сильных бликов.</p></div><div class="field"><textarea id="photoQuestion" placeholder="Что нужно сделать? Например: реши и объясни по шагам."></textarea></div><button class="primary" id="photoSend">Разобрать</button><div class="result" id="photoResult">Результат появится здесь.</div></div></div>`;document.getElementById('fBack').onclick=renderPro;document.getElementById('photoSend').onclick=async()=>{const f=document.getElementById('photoInput').files[0];if(!f)return alert('Выбери фотографию.');const b64=await fileToBase64(f);document.getElementById('photoResult').textContent='Разбираю…';try{const x=await api('/api/assistant',{method:'POST',body:JSON.stringify({role:'solver',message:document.getElementById('photoQuestion').value||'Реши задание на фотографии и объясни по шагам.',imageBase64:b64.split(',')[1],imageMime:f.type,lesson:{grade:String(state.grade),subject:state.subject,title:'Задание по фотографии',context:''}})});document.getElementById('photoResult').textContent=x.text}catch(e){document.getElementById('photoResult').textContent=e.message}}}
function renderAudio(){app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">Второй помощник</span><h1>Аудиозапись → конспект</h1><p>Можно записать объяснение прямо в браузере или загрузить аудиофайл.</p><div class="audio-box"><div class="actions"><button class="primary" id="recordBtn">Начать запись</button><button class="secondary" id="stopBtn" disabled>Остановить</button></div><div class="field"><label>Или выбрать файл</label><input type="file" id="audioInput" accept="audio/*"></div><button class="primary" id="audioSend">Сделать конспект</button><div class="result" id="audioResult">Конспект появится здесь.</div></div></div>`;document.getElementById('fBack').onclick=renderPro;let rec,chunks=[],recorded=null;document.getElementById('recordBtn').onclick=async()=>{const stream=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(stream);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{recorded=new Blob(chunks,{type:rec.mimeType});stream.getTracks().forEach(t=>t.stop())};rec.start();document.getElementById('recordBtn').disabled=true;document.getElementById('stopBtn').disabled=false};document.getElementById('stopBtn').onclick=()=>{rec?.stop();document.getElementById('recordBtn').disabled=false;document.getElementById('stopBtn').disabled=true};document.getElementById('audioSend').onclick=async()=>{const f=document.getElementById('audioInput').files[0],blob=f||recorded;if(!blob)return alert('Сначала запиши или выбери аудио.');document.getElementById('audioResult').textContent='Расшифровываю и составляю конспект…';const data=await blobToBase64(blob);try{const x=await api('/api/audio-notes',{method:'POST',body:JSON.stringify({audioBase64:data.split(',')[1],mimeType:blob.type||'audio/webm',subject:state.subject,grade:state.grade})});document.getElementById('audioResult').textContent=`РАСШИФРОВКА\n${x.transcript}\n\nКОНСПЕКТ\n${x.notes}`}catch(e){document.getElementById('audioResult').textContent=e.message}}}
function renderRepeat(){const items=state.completed.slice(-12).reverse();app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">Умное повторение</span><h1>Что повторить сегодня</h1><p>Темы возвращаются после изучения. В этой автономной версии используется простой график 1–3–7–14 дней.</p><div class="memory-list">${items.length?items.map((x,i)=>`<div class="memory-item"><h3>${esc(x)}</h3><p>Повторение №${(i%4)+1}. Попробуй сначала восстановить тему без подсказки.</p></div>`).join(''):'<div class="memory-item"><h3>Пока пусто</h3><p>Отметь несколько уроков изученными — они появятся здесь.</p></div>'}</div></div>`;document.getElementById('fBack').onclick=renderPro}
function openExam(){const d=getLesson();openAssistant(d,'Проведи мини-экзамен по этой теме: 5 вопросов по одному, без подсказки до моего ответа. После каждого ответа коротко оцени и объясни ошибку.')}
function renderAnalytics(){app.innerHTML=`<div class="feature-shell"><button class="back" id="fBack">← Pro</button><span class="eyebrow">Прогресс</span><h1>Аналитика</h1><div class="stats"><div class="stat"><b>${state.completed.length}</b><span>изученных уроков</span></div><div class="stat"><b>${state.eventDone.length}</b><span>дней сезонной программы</span></div><div class="stat"><b>${state.grade}</b><span>текущий класс</span></div><div class="stat"><b>${state.account?.plan==='pro'?'Pro':'Free'}</b><span>тариф</span></div></div></div>`;document.getElementById('fBack').onclick=renderPro}
function eventPlan(){const base=subjects(Math.max(1,state.target-1));return Array.from({length:21},(_,i)=>{const sub=base[i%base.length],ch=chapters(Math.max(1,state.target-1),sub);return{day:i+1,subject:sub,topic:ch[i%ch.length],minutes:10+(i%3)*2}})}
function renderEvent(){const plan=eventPlan();app.innerHTML=`<div class="wrap event-page"><section class="event-hero"><span class="eyebrow" style="color:#b36325">Сезонное событие</span><h1>Осенний старт</h1><p>21 день небольших повторений, чтобы спокойно войти в новый класс. Первые 3 дня доступны всем, полный план — в Pro.</p><div class="target-grade"><b>Будущий класс:</b>${Array.from({length:10},(_,i)=>i+2).map(g=>`<button data-target="${g}" class="${g===state.target?'active':''}">${g}</button>`).join('')}</div></section><div class="days">${plan.map(d=>{const locked=d.day>3&&state.account?.plan!=='pro',done=state.eventDone.includes(d.day);return`<button class="day ${locked?'locked':''} ${done?'done':''}" data-day="${d.day}" ${locked?'data-locked="1"':''}><b>День ${d.day}</b><small>${esc(d.subject)} · ${d.minutes} мин</small><br><small>${esc(d.topic)}</small></button>`}).join('')}</div></div>`;document.querySelectorAll('[data-target]').forEach(b=>b.onclick=()=>{state.target=+b.dataset.target;save();renderEvent()});document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{if(b.dataset.locked){renderPro();return}const d=plan[+b.dataset.day-1];openModal(`<span class="eyebrow">День ${d.day} · ${d.minutes} минут</span><h2>${esc(d.subject)}: ${esc(d.topic)}</h2><p><b>1.</b> Вспомни без подсказки 3 факта или правила из этой темы.</p><p><b>2.</b> Открой школьный конспект и проверь себя.</p><p><b>3.</b> Объясни главное одной минутой своими словами.</p><button class="primary" id="eventComplete">Готово</button>`);document.getElementById('eventComplete').onclick=()=>{if(!state.eventDone.includes(d.day))state.eventDone.push(d.day);save();syncProgress();closeModal();renderEvent()}})}
function openAssistant(d=null,prefill=''){openModal(`<span class="eyebrow">Помощник</span><h2>${d?esc(d.title):'Вопрос по учёбе'}</h2><div class="result" id="chat" style="min-height:170px">Напиши вопрос. Можно открыть фото-помощника отдельно из Pro.</div><div class="field"><textarea id="assistantInput" placeholder="Твой вопрос…">${esc(prefill)}</textarea></div><button class="primary" id="assistantSend">Отправить</button>`);document.getElementById('assistantSend').onclick=async()=>{const msg=document.getElementById('assistantInput').value.trim();if(!msg)return;document.getElementById('chat').textContent='Разбираю…';try{const x=await api('/api/assistant',{method:'POST',body:JSON.stringify({role:'nuk',message:msg,lesson:d?{grade:String(state.grade),subject:state.subject,title:d.title,context:[...(d.notes||d.summary||[]),...(d.mechanism||[]),...(d.examples||[]),...(d.extra||[])].join('\n')}:{grade:String(state.grade),subject:state.subject,title:'',context:''}})});document.getElementById('chat').textContent=x.text}catch(e){document.getElementById('chat').textContent=e.message}};if(prefill)setTimeout(()=>document.getElementById('assistantSend')?.click(),60)}
async function openAccount(){if(state.account){openModal(`<span class="eyebrow">Аккаунт</span><h2>${esc(state.account.name)}</h2><p>${esc(state.account.email)} · ${state.account.grade} класс · ${state.account.plan==='pro'?'Pro':'Free'}</p><button class="secondary" id="logoutBtn">Выйти</button>`);document.getElementById('logoutBtn').onclick=()=>{state.account=null;save();closeModal();renderHome()};return}openModal(`<span class="eyebrow">Вход ученика</span><h2>Email + код доступа</h2><div class="field"><label>Email</label><input id="loginEmail" type="email"></div><div class="field"><label>Код доступа</label><input id="loginCode"></div><button class="primary" id="loginBtn">Войти</button><div class="result" id="loginMsg">Код создаёт администратор.</div>`);document.getElementById('loginBtn').onclick=async()=>{try{const x=await api('/api/client/login',{method:'POST',body:JSON.stringify({email:document.getElementById('loginEmail').value,code:document.getElementById('loginCode').value})});state.account=x;state.grade=x.grade||state.grade;ensureSubject();save();closeModal();renderHome()}catch(e){document.getElementById('loginMsg').textContent=e.message}}}
async function startCheckout(){await checkApi();if(!state.api.online){alert('Для оплаты нужен серверный режим Laero/Node.js.');return}const email=state.account?.email||prompt('Email для Pro:');if(!email)return;try{const x=await api('/api/payment/checkout',{method:'POST',body:JSON.stringify({email})});if(x.url)location.href=x.url;else alert('Платёжная ссылка ещё не настроена. Укажи PRO_CHECKOUT_URL на сервере или выдай Pro через админку.')}catch(e){alert(e.message)}}
async function syncProgress(){if(!state.account?.token)return;try{await api('/api/client/progress',{method:'POST',body:JSON.stringify({completed:state.completed.length,eventDays:state.eventDone.length,grade:state.grade})})}catch{}}
function fileToBase64(file){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(file)})}function blobToBase64(blob){return fileToBase64(blob)}
async function openAdmin(){openModal(`<span class="eyebrow">Администратор</span><h2>Вход в админку</h2><div class="field"><label>Пароль</label><input id="adminPassword" type="password"></div><button class="primary" id="adminLogin">Войти</button><div class="result" id="adminMsg">Укажи ADMIN_PASSWORD на сервере.</div>`);document.getElementById('adminLogin').onclick=async()=>{try{const x=await api('/api/admin/login',{method:'POST',body:JSON.stringify({password:document.getElementById('adminPassword').value})});sessionStorage.setItem('p_admin',x.token);closeModal();renderAdmin()}catch(e){document.getElementById('adminMsg').textContent=e.message}}}
async function adminApi(path,opt={}){const token=sessionStorage.getItem('p_admin');return api(path,{...opt,headers:{...(opt.headers||{}),Authorization:`Bearer ${token}`}})}
async function renderAdmin(){try{const data=await adminApi('/api/admin/dashboard');const clients=data.clients||[];app.innerHTML=`<div class="admin"><span class="eyebrow">Админка</span><h1>Клиенты и доступ</h1><div class="stats"><div class="stat"><b>${data.stats.clients}</b><span>клиентов</span></div><div class="stat"><b>${data.stats.pro}</b><span>Pro</span></div><div class="stat"><b>${data.stats.active}</b><span>активных</span></div><div class="stat"><b>${data.stats.progress}</b><span>изучено уроков</span></div></div><div class="admin-grid"><section class="panel"><h2>Клиенты</h2><div class="table-wrap"><table><thead><tr><th>Имя</th><th>Email</th><th>Класс</th><th>Тариф</th><th>Статус</th><th>Прогресс</th><th></th></tr></thead><tbody>${clients.map(c=>`<tr><td>${esc(c.name)}</td><td>${esc(c.email)}</td><td>${c.grade}</td><td><span class="status ${c.plan==='pro'?'pro':''}">${c.plan}</span></td><td>${c.status}</td><td>${c.progress?.completed||0}</td><td><button class="secondary" data-edit="${c.id}">Изменить</button></td></tr>`).join('')}</tbody></table></div></section><aside class="panel"><h2>Добавить клиента</h2><div class="field"><label>Имя</label><input id="newName"></div><div class="field"><label>Email</label><input id="newEmail" type="email"></div><div class="field"><label>Класс</label><select id="newGrade">${Array.from({length:11},(_,i)=>`<option>${i+1}</option>`).join('')}</select></div><div class="field"><label>Тариф</label><select id="newPlan"><option value="free">Free</option><option value="pro">Pro</option></select></div><button class="primary" id="createClient">Создать доступ</button><div class="result" id="createResult">После создания здесь появится код доступа.</div><hr style="border:0;border-top:1px solid var(--line);margin:20px 0"><h2>Цена Pro</h2><div class="field"><input id="priceInput" type="number" value="${data.settings.proPrice||399}"></div><button class="secondary" id="saveSettings">Сохранить</button></aside></div></div>`;document.getElementById('createClient').onclick=async()=>{try{const x=await adminApi('/api/admin/clients',{method:'POST',body:JSON.stringify({name:document.getElementById('newName').value,email:document.getElementById('newEmail').value,grade:+document.getElementById('newGrade').value,plan:document.getElementById('newPlan').value})});document.getElementById('createResult').textContent=`Код доступа: ${x.accessCode}`;setTimeout(renderAdmin,1200)}catch(e){document.getElementById('createResult').textContent=e.message}};document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>editClient(clients.find(c=>c.id===b.dataset.edit)));document.getElementById('saveSettings').onclick=async()=>{await adminApi('/api/admin/settings',{method:'POST',body:JSON.stringify({proPrice:+document.getElementById('priceInput').value})});renderAdmin()}}catch{openAdmin()}}
function editClient(c){openModal(`<span class="eyebrow">Клиент</span><h2>${esc(c.name)}</h2><div class="field"><label>Тариф</label><select id="editPlan"><option value="free" ${c.plan==='free'?'selected':''}>Free</option><option value="pro" ${c.plan==='pro'?'selected':''}>Pro</option></select></div><div class="field"><label>Статус</label><select id="editStatus"><option value="active" ${c.status==='active'?'selected':''}>active</option><option value="disabled" ${c.status==='disabled'?'selected':''}>disabled</option></select></div><div class="field"><label>Класс</label><input id="editGrade" type="number" min="1" max="11" value="${c.grade}"></div><button class="primary" id="saveClient">Сохранить</button>`);document.getElementById('saveClient').onclick=async()=>{await adminApi('/api/admin/client/update',{method:'POST',body:JSON.stringify({id:c.id,plan:document.getElementById('editPlan').value,status:document.getElementById('editStatus').value,grade:+document.getElementById('editGrade').value})});closeModal();renderAdmin()}}
document.getElementById('homeBtn').onclick=renderHome;document.getElementById('schoolBtn').onclick=renderHome;document.getElementById('eventBtn').onclick=renderEvent;document.getElementById('proBtn').onclick=renderPro;document.getElementById('assistantBtn').onclick=()=>openAssistant();document.getElementById('gradeBtn').onclick=()=>{openModal(`<span class="eyebrow">Класс</span><h2>Выбери класс</h2><div class="grade-grid">${Array.from({length:11},(_,i)=>i+1).map(g=>`<button class="grade" data-mg="${g}"><b>${g}</b><small>класс</small></button>`).join('')}</div>`);document.querySelectorAll('[data-mg]').forEach(b=>b.onclick=()=>{state.grade=+b.dataset.mg;ensureSubject();save();closeModal();renderHome()})};document.getElementById('accountBtn').onclick=openAccount;document.getElementById('adminBtn').onclick=openAdmin;document.getElementById('modalClose').onclick=closeModal;modal.onclick=e=>{if(e.target===modal)closeModal()};ensureSubject();save();checkApi();renderHome();
})();