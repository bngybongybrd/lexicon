{
// Put your contact address here, e.g. 'hello@yourdomain.com'. Leave empty until you have one.
const EMAIL = 'lexiconsg.ai@gmail.com';

const T = {
  onyx: {
    name:'Onyx', subject:'H2 Computing', badge:'</>',
    line:'Patient, dry-humoured and allergic to copy-paste. Onyx makes you find the bug yourself.',
    covers:['Programming fundamentals','Data structures','Algorithms','Computer networks','Databases','Social, ethical and security impact'],
    ways:[
      ['Answer','Ask “What does a hash table do?” and get a clear answer, with the part of your notes it came from.'],
      ['Educator','Say “Take me through recursion” and pick where to start. Onyx then asks the questions that get you there, at your pace.'],
      ['Examiner','Paste in an exam-style question with your answer and get it marked, with every mark you gained or lost explained.']
    ],
    sample:[['u','Why does my loop never end?'],['t','Good question. What condition tells the loop to stop?']],
    modes:{
      answer:[
        ['u','Why does my loop never end?'],
        ['t','Your loop runs while i < 10, but nothing in the body changes i. Add i += 1 at the end of the loop and it stops after ten passes.']
      ],
      educator:[
        ['u','Can we go through loops? Mine never ends.'],
        ['t','Sure. Where do you want to start?',['How a loop decides to stop','Updating the counter','Off-by-one errors']],
        ['u','How a loop decides to stop.'],
        ['t','Good choice. What condition tells your loop to stop?'],
        ['u','i < 10'],
        ['t','And what changes i on each pass? Read the loop body slowly.'],
        ['u','Oh. I never increment it.']
      ],
      examiner:[
        ['u','Mark my answer, please.\nQ: A sorted list holds 1000 items. Explain why binary search is more efficient than linear search here. [4 marks]\nMy answer: Binary search is faster because it halves the list each time, so it needs fewer comparisons.'],
        ['t','2 out of 4 marks.',[
          'Gained 1: binary search halves the part of the list left to search at each step.',
          'Gained 1: it needs fewer comparisons.',
          'Lost 1: no numbers. Binary search needs at most about 10 comparisons for 1000 items; linear search can need all 1000.',
          'Lost 1: no time complexity. Binary search is O(log n); linear search is O(n).'
        ]],
        ['t','Add the worst-case numbers and the time complexities, and that answer gets full marks.']
      ]
    }
  }
};
const MODES = {
  answer:{label:'Answer', cap:'Direct answers, grounded in your course materials.'},
  educator:{label:'Educator', cap:'You pick the topic and the pace, and the tutor follows, with Socratic questions that build understanding step by step.'},
  examiner:{label:'Examiner', cap:'Give it an exam-style question, inspired by A-level and school papers, with your answer. It marks your work, tells you how many marks you got, and explains where you gained and lost them.'}
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const owl = (k, label) => `<svg class="owl t-${k}" viewBox="0 0 100 100" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><use href="#owl"/></svg>`;
const msgs = list => list.map((m, i) => `<li class="${m[0]}" style="--i:${i}"><span class="vh">${m[0] === 'u' ? 'Student' : 'Tutor'}: </span>${esc(m[1])}${m[2] ? '<ul>' + m[2].map(o => `<li>${esc(o)}</li>`).join('') + '</ul>' : ''}</li>`).join('');

function mountDemo(el, tutor, lock){
  const st = {tutor, mode:'educator'};
  const draw = () => {
    const t = T[st.tutor];
    el.className = `demo t-${st.tutor}${lock ? ' lock' : ''}`;
    el.innerHTML = (lock ? '' : `<div class="rail" role="group" aria-label="Choose a tutor"><p class="rail-h">Choose a tutor</p>${Object.keys(T).map(k => `<button class="pick t-${k}" data-t="${k}" aria-pressed="${k === st.tutor}">${owl(k)}<span><b>${T[k].name}</b><small>${T[k].subject}</small></span></button>`).join('')}<div class="pick soon"><span class="q" aria-hidden="true">?</span><span><b>Next tutor</b><small>Coming soon</small></span></div></div>`)
      + `<div class="chat"><div class="chat-top"><div class="who">${owl(st.tutor)}<b>${t.name}</b></div><div class="modes" role="group" aria-label="How ${t.name} replies">${Object.keys(MODES).map(m => `<button data-m="${m}" aria-pressed="${m === st.mode}">${MODES[m].label}</button>`).join('')}</div></div><ol class="msgs" aria-label="Sample conversation with ${t.name}">${msgs(t.modes[st.mode])}</ol><p class="cap" aria-live="polite"><b>${MODES[st.mode].label}.</b> ${MODES[st.mode].cap}</p></div>`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    let sel;
    if (b.dataset.t){ st.tutor = b.dataset.t; sel = `[data-t="${st.tutor}"]`; }
    else if (b.dataset.m){ st.mode = b.dataset.m; sel = `[data-m="${st.mode}"]`; }
    else return;
    draw(); el.querySelector(sel)?.focus();
  });
  draw();
}

// Home: demo and roster
mountDemo($('#demo-home'), 'onyx', false);
$('#roster').innerHTML = Object.entries(T).map(([k, t]) => `<article class="row t-${k}"><div class="wrap row-in">${owl(k, t.name)}<div><h3 class="name">${t.name}</h3><p class="subj">${t.subject}</p><p class="prose">${esc(t.line)}</p><a class="link" href="#${k}">Meet ${t.name}</a></div><ol class="msgs" aria-label="Sample exchange with ${t.name}">${msgs(t.sample)}</ol></div></article>`).join('');

// Tutor page
function renderTutor(k){
  const t = T[k], others = Object.keys(T).filter(x => x !== k);
  const v = $('#v-tutor');
  v.className = `t-${k}`;
  v.innerHTML = `<section class="band th"><div class="wrap"><a class="back" href="#"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>Back to all tutors</a></div><div class="wrap th-in">
    <div class="big">${owl(k, t.name)}<span class="badge" aria-hidden="true">${esc(t.badge)}</span></div>
    <div><p class="subj">${t.subject} tutor</p><h1 class="poster">${t.name}</h1><p class="prose" style="font-size:21px">${esc(t.line)}</p>
    <div class="acts"><button class="btn c" data-scroll="try">Try a conversation</button><button class="btn ghost" data-scroll="covers">What ${t.name} covers</button></div></div>
  </div></section>
  <section class="band" id="try"><div class="wrap"><h2 class="sec-h">Talk to ${t.name}</h2><div class="demo" id="demo-tutor"></div><p class="note">Sample conversations, written to show each mode. The exam question is written in the style of A-level papers, not taken from one.</p></div></section>
  <section class="band" id="covers" style="padding-top:0"><div class="wrap"><h2 class="sec-h">What ${t.name} covers</h2><ul class="covers">${t.covers.map(c => `<li>${esc(c)}</li>`).join('')}</ul><p class="more">And more, across the rest of the syllabus.</p></div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h2 class="sec-h">Three ways to learn with ${t.name}</h2><dl class="ways">${t.ways.map(w => `<div><dt>${w[0]}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl></div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h2 class="sec-h">Meet the others</h2><div class="others">${others.map(o => `<a class="other t-${o}" href="#${o}">${owl(o)}<span><b>${T[o].name}</b><small>${T[o].subject}</small></span></a>`).join('')}<div class="other"><span class="q" aria-hidden="true">?</span><span><b>Next</b><small>Revealed soon</small></span></div></div></div></section>`;
  mountDemo($('#demo-tutor'), k, true);
}

// Routing on #onyx, #how-it-works, #preview, #pilot, #about
const PAGES = {about:'About', 'how-it-works':'How it works', preview:'Preview', pilot:'Join the pilot'};
function route(){
  const h = location.hash.slice(1);
  const view = T[h] ? 'tutor' : PAGES[h] ? h : h === 'contact' ? null : 'home';
  if (!view) return;
  $('#v-home').hidden = view !== 'home';
  $('#v-tutor').hidden = view !== 'tutor';
  $('#v-about').hidden = view !== 'about';
  $('#v-how').hidden = view !== 'how-it-works';
  $('#v-preview').hidden = view !== 'preview';
  $('#v-pilot').hidden = view !== 'pilot';
  if (view === 'tutor') renderTutor(h);
  const key = view === 'tutor' ? h : view;
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = view === 'tutor' ? `${T[h].name} | Lexicon` : PAGES[view] ? `${PAGES[view]} | Lexicon` : 'Lexicon';
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();

// In-page scrolling
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-scroll]'); if (!b) return;
  document.getElementById(b.dataset.scroll)?.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'});
});

// Contact
const talk = $('#talk'), mail = $('#mail');
if (EMAIL){ talk.href = `mailto:${EMAIL}?subject=${encodeURIComponent('A Lexicon tutor for my course')}`; mail.textContent = EMAIL; }
else { talk.hidden = true; mail.textContent = 'Contact email coming soon.'; mail.style.fontSize = '17px'; }

// Reveal sign-up
$('#notify').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#email'), out = $('#notify-msg'), v = input.value.trim();
  if (!v || !input.checkValidity()){ out.textContent = 'Enter an email address, like you@university.edu.'; input.focus(); return; }
  if (EMAIL){
    out.innerHTML = `To join the list, send a short note to <a href="mailto:${esc(EMAIL)}?subject=${encodeURIComponent('Reveal list')}&body=${encodeURIComponent('Please email ' + v + ' on reveal day.')}">${esc(EMAIL)}</a>.`;
  } else {
    out.textContent = 'The reveal list opens soon. Check back here in a few days.';
  }
});

// Preview: app screen tabs (arrow keys move between tabs)
const tabs = [...document.querySelectorAll('.pv-tabs [role=tab]')];
function pick(tab){
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => pick(t));
  t.addEventListener('keydown', e => {
    const step = {ArrowRight:1, ArrowLeft:-1}[e.key]; if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length]; pick(next); next.focus(); e.preventDefault();
  });
});

// Pilot sign-up (no backend yet: uses the contact email once EMAIL is set)
$('#pilot').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#p-email'), out = $('#pilot-msg'), v = input.value.trim();
  if (!v || !input.checkValidity()){ out.textContent = 'Enter an email address, like you@example.com.'; input.focus(); return; }
  if (EMAIL){
    const body = `Role: ${$('#p-role').value}\nSchool: ${$('#p-school').value}\nEmail: ${v}`;
    out.innerHTML = `To register, send this note to <a href="mailto:${esc(EMAIL)}?subject=${encodeURIComponent('Onyx pilot')}&body=${encodeURIComponent(body)}">${esc(EMAIL)}</a>.`;
  } else {
    out.textContent = 'Pilot registration opens soon. Check back here in a few days.';
  }
});
}
