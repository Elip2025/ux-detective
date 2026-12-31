(() => {
  /* Case files: role packs (cases.js) + the everyday pack (heuristics.js). Role packs may reuse an everyday case by id. */
  const R = window.UXD_ROLES || { ROLES: [], CASES: [] };
  const byId = Object.fromEntries(CASES.map(c => [c.id, c]));
  const PACKS = R.ROLES.map(r => ({ ...r, cases: R.CASES.filter(c => c.role === r.id).map(c => c.ref ? byId[c.id] : c) }))
    .concat([{ id: 'everyday', name: 'Everyday apps', short: 'All', blurb: 'Ten consumer apps, one for each heuristic.', cases: CASES }]);
  const pack = id => PACKS.find(p => p.id === id) || PACKS[0];
  const game = document.getElementById('game');
  let mode = 'pm', order = [], i = 0, score = 0, log = [], st = {};
  if (!PACKS.some(p => p.id === mode)) mode = PACKS[0].id;

  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ico = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  const focusEl = el => { if (!el) return; el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); };

  function start() {
    const roles = PACKS.filter(p => p.id !== 'everyday'), ev = pack('everyday');
    const card = p => `<button type="button" class="mode${p.id === 'everyday' ? ' mode-wide' : ''}" data-mode="${p.id}" aria-pressed="${p.id === mode}"><span class="role-ico" aria-hidden="true">${p.short}</span><b>${p.name}</b><span>${p.blurb}</span><span class="cnt">${p.cases.length} cases · about ${Math.round(p.cases.length * .8)} min</span></button>`;
    game.innerHTML = `<div class="fade-in"><div class="play-bar"><span class="play-step">Step 1 of 3 · Choose your role</span></div><div class="play-body">
      <h3 class="part-h"><span class="pn">1</span>Choose your role<span class="tipw"><button type="button" class="qm" aria-expanded="false" aria-controls="ux-tip1"><span aria-hidden="true">?</span><span class="vh">What is a role?</span></button><span class="bubble" id="ux-tip1" role="note" hidden>Each role has its own case file: five fictional screens from tools that role uses. Everyday apps has ten consumer apps, one per heuristic.</span></span></h3>
      <p class="role-intro">Every role has its own case file: five fictional screens from tools that role uses every day, each breaking a different heuristic.</p>
      <div class="modes roles" role="group" aria-label="Role">${roles.map(card).join('')}</div>
      <div class="modes" role="group" aria-label="General case file">${card(ev)}</div>
      <div class="start-how">
        <h3 class="part-h"><span class="pn">2</span>How to play<span class="tipw"><button type="button" class="qm" aria-expanded="false" aria-controls="ux-tip2"><span aria-hidden="true">?</span><span class="vh">What is a heuristic?</span></button><span class="bubble" id="ux-tip2" role="note" hidden>A usability heuristic is a rule of thumb for good interfaces, such as “show the system status”. The game uses Jakob Nielsen’s ten.</span></span></h3>
        <ol class="how-play">
          <li><div><b>Read the case</b><span>A fictional product, a task and a frustrated user.</span></div></li>
          <li><div><b>Find the problem</b><span>Click the part of the screen that causes it. Some parts work fine.</span></div></li>
          <li><div><b>Name the heuristic</b><span>Pick the principle it breaks, then compare the screen before and after the fix.</span></div></li>
        </ol>
        ${sheet()}
      </div>
      <div class="next-row go-row"><p class="small-note">Many real problems break more than one heuristic. Each case names a best fit and, where fair, a second defensible answer.</p>
        <button type="button" class="btn btn-primary" id="go">${ico('i-search')} <span id="go-l">Start: ${pack(mode).name}</span></button></div>
    </div></div>`;
    game.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => { mode = b.dataset.mode; game.querySelectorAll('.mode').forEach(x => x.setAttribute('aria-pressed', String(x === b))); document.getElementById('go-l').textContent = `Start: ${pack(mode).name}`; const go = document.getElementById('go'); go.scrollIntoView({ behavior: RM() ? 'auto' : 'smooth', block: 'center' }); go.classList.remove('pulse'); void go.offsetWidth; go.classList.add('pulse'); }));
    document.getElementById('go').addEventListener('click', () => { order = pack(mode).cases.slice(); i = 0; score = 0; log = []; renderCase(true); });
  }

  const sheet = () => `<details class="sheet"><summary>The ten heuristics (cheat sheet)</summary><ol>${H.slice(1).map(h => `<li><b>${h.n}.</b> ${h.d}</li>`).join('')}</ol></details>`;

  function casebar() {
    return `<div class="casebar play-bar"><div class="meta"><span class="play-step">Step 2 of 3 · Case ${i + 1} of ${order.length}</span><ol class="dots" aria-hidden="true">${order.map((_, k) => `<li class="${k < i ? 'done' : k === i ? 'now' : ''}"></li>`).join('')}</ol></div>
      <div class="meta"><span class="score-pill" id="score">Score ${score}<span class="vh"> points</span></span><details class="switch" id="switch"><summary class="link-btn">Switch role</summary><div class="switch-pop"><p>${log.length ? `Your ${pack(mode).name} round ends here (score ${score}).` : 'Jump straight to another case file.'}</p><ul>${PACKS.map(p => `<li><button type="button" data-to="${p.id}"${p.id === mode ? ' aria-current="true"' : ''}><span class="role-ico" aria-hidden="true">${p.short}</span>${p.name}</button></li>`).join('')}</ul></div></details><button type="button" class="link-btn" id="quit">End round</button></div></div>`;
  }

  function renderCase(first) {
    const c = order[i];
    st = { tries: 0, found: false, revealed: false, spot: 0, h: null, hp: 0 };
    game.innerHTML = `<div class="fade-in">${casebar()}<div class="play-body">
      <div class="case">
        <div class="case-main">
          <div class="brief"><span class="app-name">${c.app}</span><h2 id="ctitle">${c.title}</h2><p>${c.brief}</p>
            <blockquote class="quote">“${esc(c.quote)}”<small>${c.who}</small></blockquote></div>
          <div class="ba" id="ba" hidden></div>
          <div class="frame inspecting" id="frame">
            <div class="frame-bar"><i><span></span></i><span class="frame-url">${c.url}</span><span class="frame-tag">Fictional</span></div>
            <div class="mk" role="group" aria-label="Fictional interface. Each part is a button you can inspect.">
              ${c.regions.map(r => `<button type="button" class="hot" data-r="${r.id}" data-badge="Inspect" aria-label="Inspect: ${r.label}">${r.html}</button>`).join('')}
            </div>
          </div>
          <p class="mk-hint">${ico('i-search')} Hover or tab through the screen, then click the part that causes the problem.</p>
        </div>
        <div class="case-side">
          <div class="stage active" id="s1"><h3><span class="n">1</span>Find the problem<span class="tipw"><button type="button" class="qm" aria-expanded="false" aria-controls="ux-tip3"><span aria-hidden="true">?</span><span class="vh">What is finding the problem?</span></button><span class="bubble" id="ux-tip3" role="note" hidden>Hover or tab through the fictional screen and click the part that causes the user’s frustration. First try: 1 point.</span></span></h3><p>Which part of this screen explains the user's frustration?</p><div id="s1msg" aria-live="polite"></div></div>
          <div class="stage locked" id="s2"><h3><span class="n">2</span>Name the heuristic<span class="tipw"><button type="button" class="qm" aria-expanded="false" aria-controls="ux-tip4"><span aria-hidden="true">?</span><span class="vh">What is naming the heuristic?</span></button><span class="bubble" id="ux-tip4" role="note" hidden>Pick the usability principle the problem breaks. Best fit: 2 points; a second defensible answer: 1 point.</span></span></h3><p>Unlocks once you find the problem.</p><div id="s2body"></div></div>
        </div>
      </div></div></div>`;
    document.getElementById('quit').addEventListener('click', summary);
    const sw = document.getElementById('switch');
    sw.querySelectorAll('[data-to]').forEach(b => b.addEventListener('click', () => { mode = b.dataset.to; order = pack(mode).cases.slice(); i = 0; score = 0; log = []; renderCase(false); }));
    sw.addEventListener('keydown', e => { if (e.key === 'Escape') { sw.open = false; sw.querySelector('summary').focus(); } });
    game.querySelectorAll('.hot').forEach(b => b.addEventListener('click', () => inspect(b)));
    if (!first) focusEl(document.getElementById('ctitle')); else focusEl(game);
  }

  function inspect(btn) {
    if (st.found || btn.getAttribute('aria-disabled') === 'true') return;
    const c = order[i], r = c.regions.find(x => x.id === btn.dataset.r), box = document.getElementById('s1msg');
    st.tries++;
    if (r.issue) {
      st.found = true; st.spot = st.tries === 1 && !st.revealed ? 1 : 0;
      markFound(btn);
      const pts = st.spot ? '+1 point for finding it first time.' : st.revealed ? 'Shown for you, so no point this time.' : 'Found it. Points only count on the first try.';
      box.innerHTML = `<div class="msg yes fade-in">${ico('i-check')}<span><b>That's the problem.</b> ${pts}</span></div>`;
      if (st.spot) addScore(1);
      openStage2();
    } else {
      btn.classList.add('fine'); btn.setAttribute('aria-disabled', 'true'); btn.setAttribute('aria-label', `${r.label}: looks fine`);
      box.innerHTML = `<div class="msg no fade-in">${ico('i-x')}<span><b>${r.label} works.</b> ${r.why} Try another part.</span></div>
        ${st.tries >= 2 ? `<button type="button" class="link-btn" id="reveal">${ico('i-eye')} Show me the problem</button>` : ''}`;
      const rv = document.getElementById('reveal');
      if (rv) rv.addEventListener('click', () => { st.revealed = true; inspect(game.querySelector(`.hot[data-r="${c.regions.find(x => x.issue).id}"]`)); });
    }
  }

  function markFound(btn) {
    const c = order[i];
    document.getElementById('frame').classList.remove('inspecting'); game.querySelector('.mk-hint').hidden = true;
    game.querySelectorAll('.hot').forEach(b => {
      b.setAttribute('aria-disabled', 'true');
      const r = c.regions.find(x => x.id === b.dataset.r);
      if (r.issue && (b === btn || c.regions.filter(x => x.issue).length > 1)) { b.classList.add('found'); b.setAttribute('aria-label', `${r.label}: issue found`); }
    });
  }

  function openStage2() {
    const s1 = document.getElementById('s1'), s2 = document.getElementById('s2');
    s1.classList.replace('active', 'done'); s2.classList.replace('locked', 'active');
    s2.querySelector('p').textContent = 'Which usability heuristic does this break most clearly?';
    document.getElementById('s2body').innerHTML = `<ul class="heurs" role="list">${H.slice(1).map((h, k) => `<li><button type="button" class="h" data-h="${k + 1}"><span class="num">${String(k + 1).padStart(2, '0')}</span><b>${h.n}</b><span class="d">${h.d}</span></button></li>`).join('')}</ul><div id="fb"></div>`;
    s2.querySelectorAll('.h').forEach(b => b.addEventListener('click', () => answer(+b.dataset.h)));
    focusEl(s2.querySelector('h3'));
  }

  function answer(h) {
    if (st.h) return;
    const c = order[i]; st.h = h;
    const best = h === c.best, also = c.also.includes(h);
    st.hp = best ? 2 : also ? 1 : 0;
    if (st.hp) addScore(st.hp);
    document.querySelector('.heurs').classList.add('answered');
    document.querySelectorAll('.h').forEach(b => {
      const k = +b.dataset.h; b.disabled = true;
      let tag = '';
      if (k === c.best) { b.classList.add('best'); tag = k === h ? 'Best fit · your answer' : 'Best fit'; }
      else if (c.also.includes(k)) { b.classList.add('also'); tag = k === h ? 'Also defensible · your answer' : 'Also defensible'; }
      else if (k === h) { b.classList.add('picked'); tag = 'Your answer'; }
      if (tag) b.insertAdjacentHTML('beforeend', `<span class="tagline">${tag}</span>`);
    });
    const verdict = best ? 'Spot on.' : also ? 'Defensible, not the best fit.' : 'Not quite.';
    const note = best ? '' : also ? `<p class="alt">${c.alsoWhy[h]}</p>` : `<p class="alt"><b>Why not “${H[h].n}”?</b> ${c.wrongs[h] || `It is a useful lens, but here it doesn't explain the core problem as directly as “${H[c.best].n}”.`}</p>`;
    const others = c.also.filter(k => k !== h).map(k => `<p class="alt">${c.alsoWhy[k]}</p>`).join('');
    const last = i === order.length - 1;
    log.push({ c, spot: st.spot, revealed: st.revealed, h, hp: st.hp });
    document.getElementById('fb').innerHTML = `<div class="fb fade-in" id="fbbox">
      <p class="verdict" id="verdict">${best ? ico('i-check') : ico('i-search')} ${verdict}<span class="pts">+${st.spot + st.hp} this case</span></p>
      ${note}
      <div><h4>What's wrong</h4><p>${c.issue}</p></div>
      <div><h4>Best fit: ${H[c.best].n}</h4><p>${c.whyBest}</p></div>
      ${others}
      <div><h4>Fix idea</h4><p>${c.fix}</p>${hasFix(c) ? `<button type="button" class="link-btn" id="seefix">${ico('i-eye')} See the redesign</button>` : ''}</div>
      <div><h4>How you'd confirm it</h4><p>${c.test}</p></div>
      <div class="next-row"><button type="button" class="btn btn-primary" id="next">${last ? 'See my case report' : 'Next case'} ${ico('i-arrow')}</button></div>
    </div>`;
    document.getElementById('next').addEventListener('click', () => { if (last) summary(); else { i++; renderCase(false); } });
    if (hasFix(c)) {
      const ba = document.getElementById('ba');
      ba.hidden = false; ba.classList.add('new');
      ba.innerHTML = `<div class="ba-seg" role="group" aria-label="Compare the screen"><button type="button" data-v="before" aria-pressed="true">Before</button><button type="button" data-v="after" aria-pressed="false">After</button></div><span class="ba-note" aria-live="polite">Compare the problem with a redesign.</span>`;
      ba.querySelectorAll('button').forEach(b => b.addEventListener('click', () => view(b.dataset.v)));
      document.getElementById('seefix').addEventListener('click', () => { view('after'); ba.querySelector('[data-v="after"]').focus({ preventScroll: true }); ba.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
    }
    focusEl(document.getElementById('verdict'));
  }

  const FIX = window.UXD_FIXES || {};
  const hasFix = c => !!FIX[c.id];
  function view(v) {
    const c = order[i], fx = FIX[c.id], after = v === 'after';
    document.querySelectorAll('#ba button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
    document.getElementById('ba').classList.remove('new');
    document.querySelector('#ba .ba-note').textContent = after ? 'Redesigned version. The changed parts are marked Fixed.' : 'The original screen with the problem.';
    const frame = document.getElementById('frame'); frame.classList.toggle('after', after);
    frame.querySelector('.frame-tag').textContent = after ? 'Redesign' : 'Fictional';
    game.querySelectorAll('.hot').forEach(b => {
      const r = c.regions.find(x => x.id === b.dataset.r);
      if (!fx[r.id]) return;
      b.innerHTML = after ? fx[r.id] : r.html;
      b.classList.toggle('fixed', after); b.classList.toggle('found', !after);
      b.setAttribute('aria-label', `${r.label}: ${after ? 'redesigned' : 'issue found'}`);
      b.classList.remove('swap'); void b.offsetWidth; b.classList.add('swap');
    });
  }

  function addScore(n) {
    score += n; const p = document.getElementById('score');
    p.innerHTML = `Score ${score}<span class="vh"> points</span>`; p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump');
  }

  function summary() {
    const played = log.length, max = played * 3;
    const pct = max ? score / max : 0;
    const rank = !played ? 'No cases closed yet' : pct >= .85 ? 'Senior detective' : pct >= .6 ? 'Sharp-eyed investigator' : pct >= .35 ? 'Detective in training' : 'Fresh on the case';
    const missed = log.filter(l => l.hp < 2);
    game.innerHTML = `<div class="fade-in"><div class="play-bar"><span class="play-step">Step 3 of 3 · Case report</span></div><div class="play-body">
      <div class="sum-top"><div><p class="eyebrow">Case report · ${pack(mode).name}</p><h2 id="stitle" style="font-size:clamp(1.8rem,3.4vw,2.6rem)">${rank}</h2>
        <p class="rank" style="font-weight:500;color:var(--color-text-muted)">${played ? `${played} case${played > 1 ? 's' : ''} closed · ${log.filter(l => l.hp === 2).length} best-fit heuristic${log.filter(l => l.hp === 2).length === 1 ? '' : 's'} · ${log.filter(l => l.spot).length} problem${log.filter(l => l.spot).length === 1 ? '' : 's'} found first time` : 'Start a round to build your report.'}</p></div>
        <div class="big-score" aria-label="Score ${score} of ${max}">${score}<small> / ${max}</small></div></div>
      <div class="sum-grid">
        <div><h3>Your cases</h3>${played ? `<ol class="log">${log.map(l => `<li><b>${l.c.title}</b><span class="r">+${l.spot + l.hp}</span><span class="s">Problem: ${l.spot ? 'found first time' : l.revealed ? 'shown' : 'found after a retry'} · Heuristic: ${l.hp === 2 ? 'best fit' : l.hp === 1 ? 'defensible' : `missed (best fit: ${H[l.c.best].n})`}</span></li>`).join('')}</ol>` : '<p>No cases yet.</p>'}
          <div class="next-row"><button type="button" class="btn btn-primary" id="again">${ico('i-reset')} Play again</button><button type="button" class="btn" id="full">Choose another role</button></div></div>
        <div><h3>${missed.length ? 'Worth a second look' : played ? 'Clean sweep' : 'Ten heuristics'}</h3>
          ${missed.length ? `<ul class="revisit">${missed.map(l => `<li><b>${H[l.c.best].n}</b>${H[l.c.best].d} <span style="color:var(--color-text-muted)">Seen in “${l.c.title}”.</span></li>`).join('')}</ul>` : played ? '<p>You named the best-fit heuristic in every case.</p>' : ''}
          <div class="debrief"><p><b>Remember:</b> heuristics help you spot likely problems quickly, but they are an expert's informed guess. Several reviewers find more than one, and only watching real people use a product shows which problems matter most.</p><p>Every case included a way to confirm the problem with research. That step is the real job.</p></div>
          ${sheet()}
        </div>
      </div></div></div>`;
    document.getElementById('again').addEventListener('click', () => { order = pack(mode).cases.slice(); i = 0; score = 0; log = []; renderCase(true); });
    document.getElementById('full').addEventListener('click', () => { start(); focusEl(game); });
    focusEl(document.getElementById('stitle'));
  }

  document.addEventListener('click', e => { const sw = document.getElementById('switch'); if (sw && sw.open && !sw.contains(e.target)) sw.open = false; });
  start();

  /* Back to top: appears after one screen of scrolling; the ring shows how far down the page you are. */
  const top = document.getElementById('toTop'), ring = top.querySelector('.ring');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight, y = scrollY;
    top.hidden = y < Math.min(600, innerHeight * .8);
    ring.style.strokeDashoffset = String(100 - (max > 0 ? Math.min(100, y / max * 100) : 0));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  top.addEventListener('click', () => { scrollTo({ top: 0, behavior: RM() ? 'auto' : 'smooth' }); document.querySelector('.brand').focus({ preventScroll: true }); });
})();
