{
// Put your contact address here, e.g. 'hello@yourdomain.com'. Leave empty until you have one.
const EMAIL = '';

const T = {
  onyx: {
    name:'Onyx', subject:'Computing', badge:'</>',
    line:'Patient, dry-humoured and allergic to copy-paste. Onyx makes you find the bug yourself.',
    covers:['Python and JavaScript','Data structures','Algorithms','Debugging','Databases and SQL','Operating systems'],
    ways:[['Answer','Ask “What does a hash map do?” and get a clear answer, with the part of your notes it came from.'],['Teach','Ask “Why is my code slow?” and get questions that lead you to the loop.'],['Navigate','Say “Take me through recursion” and choose each next step yourself.']],
    modes:{
      answer:[['u','Why does my loop never end?'],['t','Your loop runs while i < 10, but nothing in the body changes i. Add i += 1 at the end of the loop and it stops after ten passes.']],
      teach:[['u','Why does my loop never end?'],['t','Good question. What condition tells the loop to stop?'],['u','i < 10'],['t','And what changes i on each pass? Read the loop body slowly.'],['u','Oh. I never increment it.']],
      navigate:[['u','Take me through loops.'],['t','Sure. Where do you want to start?',['How a while loop checks its condition','Off-by-one errors','When to use for instead of while']],['u','Off-by-one errors.']]
    }
  },
  euler: {
    name:'Euler', subject:'Mathematics', badge:'π',
    line:'Calm and curious. Euler would rather give you a hint than the answer, and celebrates every attempt.',
    covers:['Algebra','Calculus','Linear algebra','Probability','Statistics','Proof writing'],
    ways:[['Answer','Ask “What is a derivative?” and get a clear answer, with the part of your notes it came from.'],['Teach','Ask “How do I prove this?” and get hints that build the proof with you.'],['Navigate','Say “Walk me through eigenvalues” and choose each next step yourself.']],
    modes:{
      answer:[['u','How do I solve x² − 5x + 6 = 0?'],['t','Factor it as (x − 2)(x − 3) = 0, so x = 2 or x = 3. Both check out: 4 − 10 + 6 = 0 and 9 − 15 + 6 = 0.']],
      teach:[['u','How do I solve x² − 5x + 6 = 0?'],['t','Nice start. Can you find two numbers that multiply to 6 and add to −5?'],['u','−2 and −3?'],['t','Check them: (−2)(−3) = 6 and −2 + −3 = −5. So how could you factor the equation?'],['u','(x − 2)(x − 3) = 0']],
      navigate:[['u','Walk me through quadratics.'],['t','Happy to. Pick where to begin:',['Factoring','The quadratic formula','Completing the square']],['u','The quadratic formula.']]
    }
  }
};
const MODES = {
  answer:{label:'Answer', cap:'Direct answers, grounded in your course materials.'},
  teach:{label:'Teach', cap:'Socratic questions that build understanding step by step.'},
  navigate:{label:'Navigate', cap:'You pick the topic and the pace, and the tutor follows.'}
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const owl = (k, label) => `<svg class="owl t-${k}" viewBox="0 0 100 100" ${label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"'}><use href="#owl"/></svg>`;
const msgs = list => list.map((m, i) => `<li class="${m[0]}" style="--i:${i}"><span class="vh">${m[0] === 'u' ? 'Student' : 'Tutor'}: </span>${esc(m[1])}${m[2] ? '<ul>' + m[2].map(o => `<li>${esc(o)}</li>`).join('') + '</ul>' : ''}</li>`).join('');

function mountDemo(el, tutor, lock){
  const st = {tutor, mode:'teach'};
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
$('#roster').innerHTML = Object.entries(T).map(([k, t]) => `<article class="row t-${k}"><div class="wrap row-in">${owl(k, t.name)}<div><h3 class="name">${t.name}</h3><p class="subj">${t.subject}</p><p class="prose">${esc(t.line)}</p><a class="link" href="#${k}">Meet ${t.name}</a></div><ol class="msgs" aria-label="Sample exchange with ${t.name}">${msgs(t.modes.teach.slice(0, 2))}</ol></div></article>`).join('');

// Tutor page
function renderTutor(k){
  const t = T[k], others = Object.keys(T).filter(x => x !== k);
  const v = $('#v-tutor');
  v.className = `t-${k}`;
  v.innerHTML = `<section class="band th"><div class="wrap th-in">
    <div class="big">${owl(k, t.name)}<span class="badge" aria-hidden="true">${esc(t.badge)}</span></div>
    <div><a class="back" href="#">Back to all tutors</a><p class="subj" style="margin:12px 0 0">${t.subject} tutor</p><h1 class="poster">${t.name}</h1><p class="prose" style="font-size:21px">${esc(t.line)}</p>
    <div class="acts"><button class="btn c" data-scroll="try">Try a conversation</button><button class="btn ghost" data-scroll="covers">What ${t.name} covers</button></div></div>
  </div></section>
  <section class="band" id="try"><div class="wrap"><h2 class="sec-h">Talk to ${t.name}</h2><div class="demo" id="demo-tutor"></div><p class="note">Sample conversations, written to show each mode.</p></div></section>
  <section class="band" id="covers" style="padding-top:0"><div class="wrap"><h2 class="sec-h">What ${t.name} covers</h2><ul class="covers">${t.covers.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h2 class="sec-h">Three ways to learn with ${t.name}</h2><dl class="ways">${t.ways.map(w => `<div><dt>${w[0]}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl></div></section>
  <section class="band" style="padding-top:0"><div class="wrap"><h2 class="sec-h">Meet the others</h2><div class="others">${others.map(o => `<a class="other t-${o}" href="#${o}">${owl(o)}<span><b>${T[o].name}</b><small>${T[o].subject}</small></span></a>`).join('')}<div class="other"><span class="q" aria-hidden="true">?</span><span><b>Next</b><small>Revealed soon</small></span></div></div></div></section>`;
  mountDemo($('#demo-tutor'), k, true);
}

// Routing on #onyx, #euler, #about
function route(){
  const h = location.hash.slice(1);
  const view = T[h] ? 'tutor' : h === 'about' ? 'about' : h === 'contact' ? null : 'home';
  if (!view) return;
  $('#v-home').hidden = view !== 'home';
  $('#v-tutor').hidden = view !== 'tutor';
  $('#v-about').hidden = view !== 'about';
  if (view === 'tutor') renderTutor(h);
  const key = view === 'tutor' ? h : view;
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = view === 'tutor' ? `${T[h].name}, ${T[h].subject.toLowerCase()} tutor | Lexicon` : view === 'about' ? 'About | Lexicon' : 'Lexicon tutors';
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
}
