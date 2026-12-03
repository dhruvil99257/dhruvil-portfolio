/* =========================================================
   THE ENGINEERING OF QUALITY — interactions & motion
   GSAP + ScrollTrigger (CDN) for scroll storytelling,
   IntersectionObserver + CSS for simple reveals.
   Everything degrades to a fully readable static page.
   ========================================================= */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // If motion is allowed but GSAP failed to load, drop the hidden initial states.
  if (!hasGSAP) root.classList.remove('motion-ok');
  const motion = root.classList.contains('motion-ok');
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Platform module data ----------
     To show a real screenshot for a module, put the image in /assets
     and set `shot: 'assets/your-file.webp'`. It replaces the schematic. */
  const MODULES = [
    { key: 'gen', title: 'AI-Assisted Test Script Generation', short: 'Script Gen',
      desc: 'Converts test cases into Python Appium automation scripts. Each script is reviewed and validated, then reused in later runs without regenerating it.', shot: '' },
    { key: 'appium', title: 'Appium Mobile Automation', short: 'Appium',
      desc: 'Runs on connected Android devices and emulators managed through Android Studio, with scripts developed in VS Code.', shot: '' },
    { key: 'heal', title: 'AI-Assisted Self-Healing', short: 'Self-Healing',
      desc: 'Detects application UI changes and runs AI-assisted validation of previously generated scripts, so automation keeps working after UI updates.', shot: '' },
    { key: 'regress', title: 'Regression Testing', short: 'Regression',
      desc: 'Reusable regression workflows for repeated runs, so fixed bugs stay fixed and critical flows stay protected.', shot: '' },
    { key: 'tap', title: 'UI & Tap Testing', short: 'UI & Tap',
      desc: 'UI interaction and tap testing across the important screens of the app.', shot: '' },
    { key: 'web', title: 'Web QA Automation', short: 'Web QA',
      desc: 'Playwright-based workflows that apply the same automated testing and validation to web applications.', shot: '' },
    { key: 'locust', title: 'Locust Performance Testing', short: 'Locust',
      desc: 'Locust load tests that check responsiveness and behaviour under different usage conditions.', shot: '' },
    { key: 'monitor', title: 'Performance Monitoring Dashboard', short: 'Monitoring',
      desc: 'Load-test results organized in one centralized performance dashboard.', shot: '' },
    { key: 'bug', title: 'Automated Bug Reporting', short: 'Bug Reports',
      desc: 'An automated defect-detection workflow that produces structured, multi-format bug reports.', shot: '' },
    { key: 'linear', title: 'Linear Integration', short: 'Linear',
      desc: 'Files verified issues to Linear as tickets and assigns them to the right person in one click.', shot: '' }
  ];
  const OVERVIEW = { title: 'One centralized QA system', desc: 'Ten integrated modules for Android and web testing: from a written test case to an executed, validated and tracked result.' };

  const VIEWS = {
    gen: `<div class="row"><div class="panel"><span class="lbl">Test case</span><ul class="steps"><li>Open app &amp; log in</li><li>Add item to cart</li><li>Verify cart count</li></ul></div>
      <div class="panel"><span class="lbl">Generated script · review</span><div class="code"><span class="k">def</span> <span class="f">test_add_to_cart</span>(driver):
  login(driver)
  driver.find_element(
    <span class="s">"id"</span>, <span class="s">"add_btn"</span>).click()
  <span class="k">assert</span> cart_count() == <span class="s">1</span>
<span class="c"># reviewed &amp; validated</span></div></div></div>
      <div class="panel"><ul class="steps"><li class="ok">Test case → Python Appium script</li><li class="ok">Reviewed &amp; validated</li><li class="run">Reused in later runs, no regeneration</li></ul></div>`,
    appium: `<div class="row"><div class="panel" style="flex:.8"><div class="phone"><span></span><span></span><span class="hl"></span><span></span><span></span></div></div>
      <div class="panel"><span class="lbl">Session</span><ul class="steps"><li class="ok">Device / emulator connected</li><li class="ok">Appium session started</li><li class="ok">Navigate to screen</li><li class="run">Enter test data</li><li>Assert result</li></ul></div></div>`,
    heal: `<div class="panel diff"><span class="lbl">UI change detected · script maintenance</span><div class="del">- find_element("id", "btn_submit")</div><div class="add">+ find_element("accessibility id", "Submit")</div></div>
      <div class="panel"><ul class="steps"><li class="bad">UI updated: step no longer matches</li><li class="run">AI-assisted validation of existing script</li><li class="ok">Script updated &amp; re-run</li><li class="warn">Reviewed before reuse</li></ul></div>`,
    regress: `<div class="panel"><span class="lbl">Suite run</span><div class="matrix">${Array.from({ length: 40 }, (_, i) => `<i class="${i === 13 ? 'f' : i === 27 ? 'h' : ''}"></i>`).join('')}</div></div>
      <div class="panel"><ul class="steps"><li class="ok">Passed</li><li class="bad">Failed → bug report</li><li class="run">Self-healed → review</li></ul></div>`,
    tap: `<div class="row"><div class="panel" style="flex:.8"><div class="phone"><span></span><span class="hl"></span><span></span><span></span><span></span><i class="tap" style="left:52px;top:44px"></i></div></div>
      <div class="panel"><span class="lbl">Checks</span><ul class="steps"><li class="ok">Element visible</li><li class="ok">Tap target reachable</li><li class="run">State after tap</li><li>Layout on resize</li></ul></div></div>`,
    locust: `<div class="row"><div class="panel"><span class="lbl">locustfile.py</span><div class="code"><span class="k">class</span> <span class="f">AppUser</span>(HttpUser):
  wait_time = between(<span class="s">1</span>, <span class="s">3</span>)

  <span class="k">@task</span>
  <span class="k">def</span> <span class="f">browse</span>(self):
    self.client.get(<span class="s">"/api/items"</span>)</div></div>
      <div class="panel"><span class="lbl">Simulated users</span><div class="bars">${[18, 30, 42, 55, 66, 78, 88, 96].map(h => `<i style="height:${h}%"></i>`).join('')}</div></div></div>`,
    monitor: `<div class="panel"><span class="lbl">Response time over a load run</span><svg class="spark" viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sparkGrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5b8cff" stop-opacity=".35"/><stop offset="1" stop-color="#5b8cff" stop-opacity="0"/></linearGradient></defs><path class="area" d="M0 90 C30 86 50 80 80 78 S130 60 160 64 S210 40 240 46 S280 30 300 34 L300 110 L0 110Z"/><path d="M0 90 C30 86 50 80 80 78 S130 60 160 64 S210 40 240 46 S280 30 300 34"/></svg></div>
      <div class="row"><div class="panel"><span class="lbl">Response time</span><ul class="steps"><li class="run">Tracked</li></ul></div><div class="panel"><span class="lbl">Failures</span><ul class="steps"><li class="warn">Tracked</li></ul></div><div class="panel"><span class="lbl">Throughput</span><ul class="steps"><li class="ok">Tracked</li></ul></div></div>`,
    bug: `<div class="panel ticket"><span class="lbl">Structured report · example layout</span><b>Defect title</b><div class="meta"><span>Priority</span><span>Severity</span><span>Environment</span><span>Multi-format export</span></div>
      <ul class="steps"><li>Steps to reproduce</li><li class="ok">Expected result</li><li class="bad">Actual result</li><li class="run">Evidence attached</li></ul></div>`,
    linear: `<div class="row"><div class="panel"><span class="lbl">Verified issue</span><ul class="steps"><li class="ok">Structured report</li><li class="ok">Verified</li></ul></div><div class="panel"><span class="lbl">Linear</span><ul class="steps"><li class="ok">Ticket filed</li><li class="ok">Assigned to the right person</li><li class="run">Tracked to fix</li></ul></div></div>
      <div class="panel"><span class="lbl">One click</span><ul class="steps"><li class="ok">Verified issue → Linear ticket → owner</li></ul></div>`,
    web: `<div class="panel"><div class="browser"><div class="top"></div><div class="page"><span style="width:60%"></span><span class="hl"></span><span style="width:40%"></span></div></div></div>
      <div class="panel"><span class="lbl">Playwright</span><div class="code"><span class="k">await</span> page.goto(url)
<span class="k">await</span> page.<span class="f">fill</span>(<span class="s">"#email"</span>, email)
<span class="k">await</span> page.<span class="f">click</span>(<span class="s">"text=Submit"</span>)
<span class="k">await</span> <span class="f">expect</span>(page).toHaveURL(next_url)</div></div>`,
    overview: `<div class="overview-grid">${MODULES.map(m => `<span>${m.short}</span>`).join('')}</div>
      <div class="panel"><ul class="steps"><li class="ok">Test cases → scripts → execution → validation</li><li class="ok">Regression &amp; self-healing</li><li class="ok">Bug reports → Linear</li><li class="run">Performance testing alongside</li></ul></div>`
  };

  /* ---------- Header, nav, progress ---------- */
  const header = $('.site-header');
  const progress = $('.scroll-progress span');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      ticking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('#menuBtn');
  const nav = $('#siteNav');
  const closeMenu = () => { nav.classList.remove('open'); document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open navigation'); };
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  $$('a', nav).forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', e => { if (e.matches) closeMenu(); });

  const navLinks = $$('.nav a');
  const activeObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => activeObs.observe(s));

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Simple reveals ---------- */
  if (motion) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(el => revealObs.observe(el));
  }

  /* ---------- Hero 3D object (canvas, no library) ---------- */
  const canvas = $('#heroObject');
  const ctx = canvas.getContext('2d');
  const phi = (1 + Math.sqrt(5)) / 2;
  const V = [[-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0], [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi], [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]]
    .map(v => { const l = Math.hypot(...v); return v.map(c => c / l); });
  const E = [];
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) {
    const d = Math.hypot(V[i][0] - V[j][0], V[i][1] - V[j][1], V[i][2] - V[j][2]);
    if (d < 1.1) E.push([i, j]);
  }
  const ORBIT = Array.from({ length: 48 }, (_, i) => i / 48 * Math.PI * 2);
  let cw = 0, ch = 0, dpr = 1, rotX = 0.4, rotY = 0, targetMX = 0, targetMY = 0, mx = 0, my = 0, heroVisible = true, rafId = null;

  function sizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    cw = r.width; ch = r.height;
    canvas.width = cw * dpr; canvas.height = ch * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function project([x, y, z], ax, ay, scale) {
    let cy = Math.cos(ay), sy = Math.sin(ay);
    let x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    let cx = Math.cos(ax), sx = Math.sin(ax);
    let y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    const p = 3 / (3 + z2);
    return [cw / 2 + x1 * scale * p, ch / 2 + y1 * scale * p, z2];
  }
  function draw() {
    ctx.clearRect(0, 0, cw, ch);
    const s = Math.min(cw, ch) * 0.3;
    const ax = rotX + my * 0.35, ay = rotY + mx * 0.5;

    // orbit ring
    ORBIT.forEach((a, i) => {
      const p = project([Math.cos(a) * 1.65, 0, Math.sin(a) * 1.65], ax + 0.9, ay * 0.6, s);
      const alpha = 0.12 + (1 - (p[2] + 1.65) / 3.3) * 0.5;
      ctx.fillStyle = i % 8 === 0 ? `rgba(139,108,255,${alpha + .2})` : `rgba(242,244,248,${alpha * .5})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], i % 8 === 0 ? 2.6 : 1.1, 0, Math.PI * 2); ctx.fill();
    });

    // icosahedron wireframe
    const P = V.map(v => project(v, ax, ay, s));
    E.forEach(([a, b]) => {
      const depth = (P[a][2] + P[b][2]) / 2;
      const alpha = 0.1 + (1 - (depth + 1) / 2) * 0.55;
      ctx.strokeStyle = `rgba(91,140,255,${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(P[a][0], P[a][1]); ctx.lineTo(P[b][0], P[b][1]); ctx.stroke();
    });
    P.forEach(p => {
      const alpha = 0.25 + (1 - (p[2] + 1) / 2) * 0.75;
      ctx.fillStyle = `rgba(242,244,248,${alpha})`;
      ctx.beginPath(); ctx.arc(p[0], p[1], 2, 0, Math.PI * 2); ctx.fill();
    });
    // inner core
    const g = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, s * 0.6);
    g.addColorStop(0, 'rgba(91,140,255,.22)'); g.addColorStop(1, 'rgba(91,140,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cw / 2, ch / 2, s * 0.6, 0, Math.PI * 2); ctx.fill();
  }
  function loop() {
    rotY += 0.0028; rotX += 0.0009;
    mx += (targetMX - mx) * 0.05; my += (targetMY - my) * 0.05;
    draw();
    rafId = heroVisible ? requestAnimationFrame(loop) : null;
  }
  sizeCanvas();
  if (reduceMotion) draw();
  else {
    new IntersectionObserver(([e]) => {
      heroVisible = e.isIntersecting;
      if (heroVisible && !rafId && !document.hidden) loop();
    }).observe($('.hero'));
    document.addEventListener('visibilitychange', () => { if (!document.hidden && heroVisible && !rafId) loop(); });
  }
  window.addEventListener('resize', () => { sizeCanvas(); if (reduceMotion) draw(); });

  /* ---------- Skills: connection lines ---------- */
  const skillMap = $('#skillMap');
  const svg = $('#skillLinks');
  // Every category connects to the central "Quality Engineering" hub.
  const LINK_NODES = ['qa', 'auto', 'api', 'perf', 'proc', 'tools'];
  function buildLinks() {
    if (getComputedStyle(svg).display === 'none') return;
    const mapR = skillMap.getBoundingClientRect();
    const box = k => { const r = $(`[data-node="${k}"]`, skillMap).getBoundingClientRect(); return { x: r.left - mapR.left, y: r.top - mapR.top, w: r.width, h: r.height }; };
    const H = box('hub');
    let out = '<defs><linearGradient id="linkGrad" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5b8cff"/><stop offset="1" stop-color="#8b6cff"/></linearGradient></defs>';
    LINK_NODES.forEach((k, i) => {
      const B = box(k);
      const above = B.y + B.h <= H.y + 1;
      const x1 = H.x + H.w / 2 + (B.x + B.w / 2 - (H.x + H.w / 2)) * 0.25;
      const y1 = above ? H.y : H.y + H.h;
      const x2 = B.x + B.w / 2, y2 = above ? B.y + B.h : B.y;
      const dy = (y2 - y1) / 2;
      const d = `M${x1} ${y1} C${x1} ${y1 + dy} ${x2} ${y2 - dy} ${x2} ${y2}`;
      out += `<path id="lk${i}" d="${d}"/>`;
      if (!reduceMotion) out += `<circle r="2.5"><animateMotion dur="${3 + i * 0.4}s" repeatCount="indefinite"><mpath href="#lk${i}"/></animateMotion></circle>`;
    });
    svg.innerHTML = out;
  }
  buildLinks();
  if ('ResizeObserver' in window) new ResizeObserver(buildLinks).observe(skillMap);

  // Floating description next to the hovered / focused skill
  const tip = $('#skillTip');
  let hideTimer;
  const hideTip = () => {
    hideTimer = setTimeout(() => {
      tip.classList.remove('show');
      $$('.skill-node li.active').forEach(x => x.classList.remove('active'));
    }, 120);
  };
  $$('.skill-node li').forEach(li => {
    li.setAttribute('aria-describedby', 'skillTip');
    const show = () => {
      clearTimeout(hideTimer);
      $$('.skill-node li.active').forEach(x => x.classList.remove('active'));
      li.classList.add('active');
      tip.innerHTML = `<b>${li.textContent}</b>${li.dataset.desc}`;
      const mapR = skillMap.getBoundingClientRect(), r = li.getBoundingClientRect();
      tip.classList.add('show');
      const tw = tip.offsetWidth;
      let left = r.left - mapR.left + r.width / 2 - tw / 2;
      left = Math.max(0, Math.min(mapR.width - tw, left));
      tip.style.left = `${left}px`;
      tip.style.top = `${r.top - mapR.top - tip.offsetHeight - 10}px`;
    };
    li.addEventListener('mouseenter', show);
    li.addEventListener('focus', show);
    li.addEventListener('click', show);
    li.addEventListener('mouseleave', hideTip);
    li.addEventListener('blur', hideTip);
  });

  // Subtle tilt on skill cards (fine pointers only)
  if (finePointer && motion) {
    $$('.skill-node').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, { rotateX: -py * 4, rotateY: px * 4, transformPerspective: 900, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      });
      card.addEventListener('pointerleave', () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' }));
    });
  }

  /* ---------- Project cards: pointer glow ---------- */
  $$('.project-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Platform: build dashboard ---------- */
  const dashNav = $('#dashNav'), dashMain = $('#dashMain'), crumb = $('#dashCrumb');
  const modNum = $('#modNum'), modTitle = $('#modTitle'), modDesc = $('#modDesc'), modBar = $('#modBar');
  const STATES = [...MODULES, { key: 'overview', ...OVERVIEW, short: 'Overview' }];

  dashNav.innerHTML = MODULES.map((m, i) =>
    `<li><button type="button" data-i="${i}"><i>${String(i + 1).padStart(2, '0')}</i>${m.short}</button></li>`).join('');
  dashMain.innerHTML = STATES.map((m, i) => `
    <div class="view" data-i="${i}" aria-hidden="true">
      <div class="view-head"><h4>${m.title}</h4><span class="chip">${m.shot ? 'screenshot' : 'schematic'}</span></div>
      ${m.shot ? `<div class="view-shot"><img src="${m.shot}" alt="${m.title} screen of the QA platform" loading="lazy" decoding="async"></div>` : VIEWS[m.key]}
    </div>`).join('');
  $('#moduleList').innerHTML = MODULES.map(m => `<li><h4>${m.title}</h4><p>${m.desc}</p></li>`).join('');

  const navBtns = $$('button', dashNav), views = $$('.view', dashMain);
  let current = -1;
  function setModule(i) {
    i = Math.max(0, Math.min(STATES.length - 1, i));
    if (i === current) return;
    current = i;
    const m = STATES[i];
    navBtns.forEach((b, k) => {
      b.classList.toggle('on', k === i || i === MODULES.length);
      b.classList.toggle('seen', k < i);
      b.setAttribute('aria-pressed', String(k === i));
    });
    views.forEach((v, k) => { v.classList.toggle('on', k === i); v.setAttribute('aria-hidden', String(k !== i)); });
    crumb.textContent = m.short.toLowerCase();
    modNum.textContent = i < MODULES.length ? String(i + 1).padStart(2, '0') : '10';
    modTitle.textContent = m.title;
    modDesc.textContent = m.desc;
    modBar.style.width = `${((i + 1) / STATES.length) * 100}%`;
  }
  setModule(0);

  let platformST = null;
  navBtns.forEach(b => b.addEventListener('click', () => {
    const i = Number(b.dataset.i);
    if (platformST) {
      const y = platformST.start + ((i + 0.5) / STATES.length) * (platformST.end - platformST.start);
      window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      setModule(i);
    }
  }));

  /* ---------- Contact form (mailto) ---------- */
  const form = $('#contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    const message = String(f.get('message') || '').trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Dhruvil,\n\n${message}\n\nName: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:dhruvil20patel501@gmail.com?subject=${subject}&body=${body}`;
  });

  /* =========================================================
     GSAP motion (only when allowed and loaded)
     ========================================================= */
  if (!hasGSAP || !motion) {
    // static fallbacks
    $$('.flow li').forEach(li => li.classList.add('lit'));
    return;
  }

  /* Hero intro */
  $$('[data-split]').forEach(line => {
    const text = line.textContent;
    line.innerHTML = [...text].map(c => `<span class="char">${c}</span>`).join('');
  });
  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .fromTo('.hero-name .line:first-child .char', { y: 0, yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.045 }, 0.1)
    .fromTo('.hero-name .line-outline .char', { y: 0, yPercent: 105 }, { yPercent: 0, duration: 1.2, stagger: 0.04 }, 0.3)
    .fromTo('[data-hero-fade]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.6)
    .from('.hero-object', { opacity: 0, duration: 2, ease: 'power2.out' }, 0);

  // Mouse parallax
  if (finePointer) {
    const gx = gsap.quickTo('.hero-grid', 'x', { duration: 1.2, ease: 'power3' });
    const gy = gsap.quickTo('.hero-grid', 'y', { duration: 1.2, ease: 'power3' });
    const tx = gsap.quickTo('.hero-inner', 'x', { duration: 1.4, ease: 'power3' });
    $('.hero').addEventListener('pointermove', e => {
      const px = e.clientX / window.innerWidth - 0.5, py = e.clientY / window.innerHeight - 0.5;
      targetMX = px; targetMY = py;
      gx(px * -24); gy(py * -24); tx(px * 10);
    });
  }

  // Hero scroll-out: gentle drift only. No opacity fade, so the CTAs never look disabled.
  gsap.to('.hero-inner', {
    yPercent: -10, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.hero-object', {
    yPercent: -30, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  const mm = gsap.matchMedia();

  /* ---- Desktop: pinned storytelling ---- */
  mm.add('(min-width: 1081px)', () => {
    // Platform: dashboard entrance
    gsap.fromTo('#dash', { rotateX: 22, y: 80, scale: 0.9, opacity: 0.2 }, {
      rotateX: 0, y: 0, scale: 1, opacity: 1, ease: 'power2.out',
      scrollTrigger: { trigger: '#platformStage', start: 'top 95%', end: 'top 20%', scrub: 0.8 }
    });
    gsap.set('#platformStage', { perspective: 1400 });

    // Platform: pin and step through modules
    platformST = ScrollTrigger.create({
      trigger: '#platformStage', start: 'center center', end: () => `+=${STATES.length * 55}%`,
      pin: true, scrub: true, anticipatePin: 1,
      onUpdate: self => setModule(Math.floor(self.progress * STATES.length * 0.999))
    });

    return () => { platformST = null; };
  });

  /* ---- Tablet / mobile: simple scroll-linked reveals, no pinning ---- */
  mm.add('(max-width: 1080px)', () => {
    gsap.fromTo('#dash', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#dash', start: 'top 85%' } });
  });

  /* ---- All sizes ---- */
  // Skill cards progressive entrance + line draw
  gsap.from('.skill-node', {
    y: 50, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12,
    scrollTrigger: { trigger: '#skillMap', start: 'top 80%' }
  });
  gsap.from('.skill-node li', {
    opacity: 0, y: 10, duration: 0.5, stagger: 0.025, ease: 'power2.out',
    scrollTrigger: { trigger: '#skillMap', start: 'top 75%' }
  });
  ScrollTrigger.create({
    trigger: '#skillMap', start: 'top 70%', once: true,
    onEnter: () => {
      $$('path', svg).forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, delay: 0.4 + i * 0.12, ease: 'power2.inOut', onComplete: () => gsap.set(p, { clearProps: 'strokeDasharray,strokeDashoffset' }) });
      });
    }
  });

  // Workflow nodes light up in sequence while scrolling
  const flowItems = $$('.flow li');
  ScrollTrigger.create({
    trigger: '#flow', start: 'top 85%', end: 'bottom 45%', scrub: true,
    onUpdate: self => {
      const n = Math.ceil(self.progress * flowItems.length);
      flowItems.forEach((li, k) => li.classList.toggle('lit', k < n));
    },
    onLeave: () => flowItems.forEach(li => li.classList.add('lit'))
  });

  // Timeline progress line
  gsap.to('#timelineFill', {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '#timeline', start: 'top 70%', end: 'bottom 60%', scrub: true }
  });

  // Section headings: words rise out of a mask
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wrapWords = (text, accent) => text.split(/(\s+)/).map(t =>
    t.trim() ? `<span class="w"><span class="wi${accent ? ' accent' : ''}">${esc(t)}</span></span>` : (t ? ' ' : '')).join('');
  $$('[data-words]').forEach(el => {
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.innerHTML = [...el.childNodes].map(n => {
      if (n.nodeType === 3) return wrapWords(n.textContent, false);
      if (n.tagName === 'BR') return '<br />';
      return wrapWords(n.textContent, n.classList.contains('accent'));
    }).join('');
    gsap.from($$('.wi', el), {
      yPercent: 110, rotate: 4, duration: 1.1, stagger: 0.07, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });

  // Count-up numbers (real figures only, from the resume)
  $$('[data-count]').forEach(el => {
    const end = Number(el.dataset.count), pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    const fmt = v => `${pre}${Math.round(v).toLocaleString('en-US')}${suf}`;
    const obj = { v: 0 };
    el.textContent = fmt(0);
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(obj, { v: end, duration: end > 500 ? 2.2 : 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = fmt(obj.v); } })
    });
  });

  // Impact band: staggered entrance + accent line
  gsap.from('.stat', { y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 85%' } });
  ScrollTrigger.batch('.stat', { start: 'top 85%', once: true, onEnter: els => els.forEach((e, i) => setTimeout(() => e.classList.add('lit'), 200 + i * 150)) });

  // Defect portfolio bar fills to the real ratio (112 / 188)
  ScrollTrigger.create({ trigger: '.pf-chart', start: 'top 80%', once: true, onEnter: () => $('.pf-chart').classList.add('lit') });

  // Experience metric cards pop in
  gsap.utils.toArray('.t-metrics').forEach(m => gsap.from(m.children, {
    scale: 0.9, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(1.6)', scrollTrigger: { trigger: m, start: 'top 85%' }
  }));

  // Magnetic buttons (fine pointers only)
  if (finePointer) {
    $$('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
      });
      btn.addEventListener('pointerleave', () => gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' }));
    });
  }

  // Recalculate positions once web fonts settle
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildLinks(); ScrollTrigger.refresh(); });
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
