/* =========================================================
   Nithisvaran M — Portfolio  |  vanilla JS
   ========================================================= */
(function () {
  'use strict';

  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const GH_USER = 'Nithisvaran-M';
  const LINKEDIN = 'https://www.linkedin.com/in/nithisvaran-m-820652370/';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===================== DATA (all real) ===================== */

  const PROJECTS = [
    {
      name: 'AuthShield',
      repo: 'AuthShield',
      emoji: '🛡️',
      cats: ['security'],
      featured: true,
      flag: 'Flagship security tool',
      live: 'https://nithisvaran-m.github.io/AuthShield/',
      desc: 'Resume-listed authentication-security project built with Python, Flask and JavaScript. Performs real-time entropy analysis, brute-force time estimation, cryptographic scoring and secure password generation through a cyber-themed responsive UI with a Flask backend and secure client-server architecture.',
      tags: ['Password Security', 'Python Flask', 'Entropy Analysis', 'Brute Force Estimation', 'Secure Generation']
    },
    {
      name: 'Kumari Pro',
      repo: 'kumari-pro',
      emoji: '🔐',
      cats: ['security', 'forensics'],
      featured: true,
      flag: 'Full investigation suite',
      live: null,
      desc: 'Resume-listed cyber security suite built with HTML, JavaScript and CSS. Includes a deep metadata viewer for EXIF/GPS extraction, image analysis and PDF forensics; an AI CyberChef-style auto-detector for Base64, Hex, ROT13 and 20+ cipher formats; strings/GREP regex extraction for suspicious artefacts; and a signature-based malware scanner for 30+ threats including Meterpreter, ransomware and reverse shells.',
      tags: ['EXIF/GPS', 'PDF Forensics', '30+ Threat Signatures', '20+ Ciphers', 'IOC Extraction']
    },
    {
      name: 'Linux Security Command Lab',
      repo: 'linux_project',
      emoji: '🐧',
      cats: ['linux', 'security'],
      featured: true,
      flag: 'Security fundamentals',
      live: null,
      desc: 'Hands-on documentation of the Linux command layer that underpins VAPT and SOC work: file permissions and ownership, process inspection, log examination and text-processing pipelines. This is the substrate every investigation starts on.',
      tags: ['Kali Linux', 'Shell Forensics', 'Permissions', 'Log Analysis', 'Bash']
    },
    {
      name: 'Bug Triage AI',
      repo: 'bug-triage-ai',
      emoji: '🐛',
      cats: ['other', 'security'],
      live: 'https://bug-triage-ai-alpha.vercel.app',
      desc: 'A vulnerability and defect triage platform with a dedicated Security team route. Ingests reports, classifies severity, scores priority and confidence, flags duplicates and auto-assigns to the right team — including a Security dashboard for vulnerability assessment. Zero-database, session-only architecture so no report data is ever persisted server-side.',
      tags: ['Severity Triage', 'Vulnerability Routing', 'Zero-DB', 'TypeScript']
    },
    {
      name: 'Restaurant Support Chatbot',
      repo: 'restaurant-support-chatbot',
      emoji: '🍽️',
      cats: ['other'],
      live: 'https://restaurant-support-chatbot.vercel.app',
      desc: 'A supporting build outside my security focus — a customer-support chatbot handling bookings, order tracking, complaints, FAQs and human escalation. Included here as evidence of application delivery, not as my core discipline.',
      tags: ['Side Project', 'Conversational UX', 'TypeScript', 'MIT']
    },
    {
      name: 'Login Pages Collection',
      repo: 'Login-pages',
      emoji: '🎨',
      cats: ['other', 'security'],
      live: 'https://nithisvaran-m.github.io/Login-pages/',
      desc: 'A study of authentication interfaces — the front door of every system I later try to secure. Explores form ergonomics, credential-entry patterns and the UX side of login flows, in pure CSS.',
      tags: ['Auth UI', 'Login Flows', 'CSS3', 'Interface Study']
    }
  ];

  const SKILLS = {
    security: [
      ['VAPT & OWASP Top 10', 90, 'Hands-on exploitation and validation of SQLi, XSS, IDOR and broken authentication using Burp Suite and Metasploit.'],
      ['CVSS-Based Vulnerability Reporting', 88, 'PoC-driven assessment reports with risk ratings, remediation steps and post-fix validation.'],
      ['Network Reconnaissance', 86, 'Nmap, Wireshark and Nikto workflows for service discovery, attack-surface mapping and misconfiguration detection.'],
      ['MITRE ATT&CK Mapping', 82, 'Mapping findings to attacker tactics and techniques so reports explain behaviour, not just symptoms.'],
      ['Authentication & Password Security', 90, 'Entropy analysis, brute-force estimation, cryptographic scoring and secure password generation.'],
      ['Incident Response Fundamentals', 80, 'Threat triage, evidence collection and remediation-focused response thinking.']
    ],
    forensics: [
      ['Metadata & PDF Forensics', 89, 'EXIF/GPS extraction, image analysis and PDF artefact inspection in Kumari Pro.'],
      ['Strings & GREP IOC Extraction', 88, 'Regex-based extraction of suspicious strings, paths, domains and artefacts from binaries.'],
      ['Signature-Based Malware Triage', 86, '30+ signatures for Meterpreter, ransomware, reverse shells and other threat indicators.'],
      ['CTF Forensics', 82, 'Practical forensics from CTF and TryHackMe-style investigation challenges.'],
      ['Reverse Engineering Basics', 74, 'Resume-listed practice area through CTF work; improving steadily.'],
      ['OSINT & Research', 78, 'Threats, zero-days and security writeups as part of ongoing researcher practice.']
    ],
    defense: [
      ['SOC Log Monitoring', 84, 'Supported real-time log monitoring, alert correlation and threat triage during VAPT internship.'],
      ['SIEM & Alert Triage', 80, 'Resume-listed SOC workflow: SIEM review, log analysis and incident response escalation.'],
      ['Kali Linux & Windows', 85, 'Hands-on security workflows across Kali Linux, Windows and VMware labs.'],
      ['Protocols & Traffic Basics', 82, 'TCP/IP, DNS, HTTP/HTTPS, SSL/TLS and SSH fundamentals for network investigation.'],
      ['Active Directory Exploitation', 70, 'TryHackMe practice area; positioned honestly as growing capability.'],
      ['Privilege Escalation', 74, 'TryHackMe and lab practice across Linux/Windows escalation concepts.']
    ],
    code: [
      ['Python', 70, 'Used for security tooling and Flask-backed analysis workflows.'],
      ['Bash', 66, 'Automation and CLI investigation support on Linux.'],
      ['SQL', 62, 'Useful for database-aware testing and SQL injection understanding.'],
      ['Java / C / C++', 55, 'Resume-listed programming foundation, kept secondary to security.'],
      ['HTML / CSS / JavaScript', 68, 'Used to build usable interfaces for security tools.']
    ],
    ai: [
      ['AI-Assisted Classification', 62, 'Applied severity/priority classification in a side project. A helper, not my discipline.'],
      ['LLM API Integration', 58, 'Wiring model APIs behind heuristic fallbacks so tools work without keys.'],
      ['Heuristic Rule Engines', 60, 'Deterministic rule-based scoring — which I generally trust more than a model.'],
      ['Prompt Structuring', 55, 'Getting consistent, parseable output when a model is genuinely the right tool.']
    ]
  };

  const TIMELINE = [
    { date: '2021 - 2027', title: 'B.E. Cyber Security — CGPA 8.3', text: 'Formal cyber security degree at Prince Dr. K. Vasudevan College of Engg. & Tech, Chennai. This is the academic base behind the hands-on VAPT and SOC work.', tag: 'Education' },
    { date: 'AUG 2025', title: 'Started at the foundation — Linux', text: 'Opened my GitHub with the Linux Command Lab. Before touching any security tool, I wanted the host layer cold: permissions, processes, logs and text pipelines. Every investigation starts on a terminal.', tag: 'Foundations' },
    { date: 'DEC 2025 - JAN 2026', title: 'VAPT Intern — Enzodent Net Pvt Ltd', text: 'Executed web and network penetration testing, OWASP Top 10 exploitation, CVSS-scored reporting, SOC-style alert triage and post-remediation retesting.', tag: 'VAPT' },
    { date: 'JAN 2026', title: 'AuthShield — entering authentication security', text: 'My first real security tool. Built a password strength analyzer computing Shannon entropy, detecting weak patterns and predicting brute-force crack times — architected so credentials are processed entirely on-device.', tag: 'AppSec' },
    { date: 'APR 2026', title: 'Kumari Pro — expanding into forensics', text: 'Moved from a single tool to a full investigation suite: metadata forensics, a transform/encoding bench, malware scanning and strings + GREP IOC extraction. This is where my forensics work really began.', tag: 'Forensics' },
    { date: 'MAY 2026', title: 'Studying the attack surface — auth interfaces', text: 'Built the Login Pages Collection to study authentication front-ends closely. The login form is the most attacked surface in most applications; understanding it as a designer sharpens how I assess it as a defender.', tag: 'AppSec' },
    { date: 'MAY 2026', title: 'Supporting build — support chatbot', text: 'A deliberate step outside my security focus to keep application-delivery skills current. Shipped to production and earned its first GitHub star.', tag: 'Supporting' },
    { date: 'JUN 2026', title: 'Bug Triage AI — severity & vulnerability routing', text: 'Applied triage thinking to incoming reports: severity classification, confidence scoring, duplicate detection and a dedicated Security route for vulnerability assessment — on a zero-persistence architecture.', tag: 'Triage' },
    { date: 'NOW', title: 'SOC and VAPT readiness', text: 'Continuing hands-on practice in SIEM/log analysis, packet inspection with Wireshark, enumeration with Nmap, Burp Suite testing, TryHackMe labs and OWASP Top 10 exploitation.', tag: 'Next' }
  ];

  const LANG_COLORS = {
    TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', CSS: '#563d7c',
    HTML: '#e34c26', Shell: '#89e051', Other: '#8b949e'
  };

  /* ===================== PRELOADER ===================== */
  const preloader = $('#preloader');
  const preBar = $('#preBar');
  const preStatus = $('#preStatus');
  const steps = [
    'initialising secure session…', 'loading modules…', 'verifying integrity…',
    'decrypting assets…', 'access granted ✓'
  ];
  let p = 0, si = 0;
  const preTimer = setInterval(() => {
    p = Math.min(100, p + Math.random() * 16 + 6);
    preBar.style.width = p + '%';
    const ns = Math.min(steps.length - 1, Math.floor(p / 21));
    if (ns !== si) { si = ns; preStatus.textContent = steps[si]; }
    if (p >= 100) {
      clearInterval(preTimer);
      preStatus.textContent = steps[steps.length - 1];
      setTimeout(() => {
        preloader.classList.add('done');
        document.body.classList.remove('locked');
        kickReveal();
      }, 480);
    }
  }, 190);
  document.body.classList.add('locked');

  /* ===================== THEME ===================== */
  const root = document.documentElement;
  const saved = localStorage.getItem('nm-theme');
  if (saved) root.setAttribute('data-theme', saved);
  $('#themeToggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('nm-theme', next);
    toast(next === 'dark' ? '🌙 Dark mode' : '☀️ Light mode');
  });

  /* ===================== CURSOR ===================== */
  if (!reduce && window.matchMedia('(hover:hover)').matches && window.innerWidth > 900) {
    const dot = $('#cursorDot'), ring = $('#cursorRing');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a,button,.pcard,.stat-card,input,textarea,.chips span'))
        ring.classList.add('grow');
    });
    document.addEventListener('mouseout', e => {
      if (e.target.closest('a,button,.pcard,.stat-card,input,textarea,.chips span'))
        ring.classList.remove('grow');
    });
  }

  /* ===================== PARTICLE BACKGROUND ===================== */
  (function particles() {
    if (reduce) return;
    const cv = $('#bgCanvas'), ctx = cv.getContext('2d');
    let w, h, pts = [], dpr = Math.min(devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
      cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
      const count = Math.min(90, Math.floor((innerWidth * innerHeight) / 17000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .28 * dpr, vy: (Math.random() - .5) * .28 * dpr,
        r: (Math.random() * 1.5 + .6) * dpr
      }));
    }
    addEventListener('resize', resize);
    addEventListener('mousemove', e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; }, { passive: true });
    resize();

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const light = root.getAttribute('data-theme') === 'light';
      const base = light ? '53,87,232' : '0,229,192';
      const alt = light ? '139,42,224' : '91,124,255';

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${base},.55)`;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy, max = (135 * dpr) ** 2;
          if (d2 < max) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${alt},${(1 - d2 / max) * .22})`;
            ctx.lineWidth = .6 * dpr; ctx.stroke();
          }
        }
        const mdx = a.x - mouse.x, mdy = a.y - mouse.y, md2 = mdx * mdx + mdy * mdy;
        const mmax = (170 * dpr) ** 2;
        if (md2 < mmax) {
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${base},${(1 - md2 / mmax) * .35})`;
          ctx.lineWidth = .8 * dpr; ctx.stroke();
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ===================== TYPING ===================== */
  (function typing() {
    const el = $('#typed');
    const words = [
      'Analyst.', 'Tool Developer.', 'Forensics Enthusiast.',
      'Defender.', 'Privacy Advocate.'
    ];
    if (reduce) { el.textContent = words[0]; return; }
    let wi = 0, ci = 0, del = false;
    (function tick() {
      const word = words[wi];
      ci += del ? -1 : 1;
      el.textContent = word.slice(0, ci);
      let delay = del ? 45 : 85;
      if (!del && ci === word.length) { delay = 1900; del = true; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 320; }
      setTimeout(tick, delay);
    })();
  })();

  /* ===================== NAV ===================== */
  const nav = $('#nav'), burger = $('#burger'), navLinks = $('#navLinks');
  burger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-link').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open'); burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));

  /* LinkedIn refuses iframe embeds, so use a simple top-page redirect only. */
  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('a[href*="linkedin.com/in/"]');
    if (!link) return;

    e.preventDefault();
    redirectToLinkedIn(link.href);
  });

  const sections = $$('section[id]');
  const scrollBar = $('#scrollBar'), toTop = $('#toTop');
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('stuck', y > 40);
    toTop.classList.toggle('on', y > 600);
    const max = document.documentElement.scrollHeight - innerHeight;
    scrollBar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    let cur = 'home';
    sections.forEach(s => { if (y >= s.offsetTop - innerHeight * 0.35) cur = s.id; });
    $$('.nav-link').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  }
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ===================== REVEAL ===================== */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const d = parseInt(en.target.dataset.delay || '0', 10);
      setTimeout(() => en.target.classList.add('in'), d);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  function observeReveals() { $$('.reveal:not(.in)').forEach(el => io.observe(el)); }
  function kickReveal() { observeReveals(); onScroll(); }
  observeReveals();

  /* ===================== COUNTERS ===================== */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, suf = el.dataset.suffix || '';
      const dur = 1500, t0 = performance.now();
      (function step(now) {
        const k = Math.min(1, (now - t0) / dur);
        const value = target * (1 - Math.pow(1 - k, 3));
        el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suf;
        if (k < 1) requestAnimationFrame(step);
      })(t0);
      cio.unobserve(el);
    });
  }, { threshold: .5 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ===================== SKILLS ===================== */
  const panelsWrap = $('#skillPanels');
  Object.keys(SKILLS).forEach((cat, i) => {
    const div = document.createElement('div');
    div.className = 'spanel' + (i === 0 ? ' on' : '');
    div.dataset.cat = cat;
    div.innerHTML = SKILLS[cat].map(([name, lvl, desc]) => `
      <div class="skill">
        <div class="skill-top"><span class="skill-name">${name}</span><span class="skill-lvl">${lvl}%</span></div>
        <div class="skill-desc">${desc}</div>
        <div class="bar"><i data-w="${lvl}"></i></div>
      </div>`).join('');
    panelsWrap.appendChild(div);
  });
  function fillBars(panel) {
    requestAnimationFrame(() => $$('.bar i', panel).forEach((b, i) => {
      b.style.width = '0%';
      setTimeout(() => { b.style.width = b.dataset.w + '%'; }, 60 + i * 70);
    }));
  }
  const sio = new IntersectionObserver(e => {
    if (e[0].isIntersecting) { fillBars($('.spanel.on')); sio.disconnect(); }
  }, { threshold: .2 });
  sio.observe(panelsWrap);

  $$('.stab').forEach(btn => btn.addEventListener('click', () => {
    $$('.stab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    $$('.spanel').forEach(pn => pn.classList.remove('on'));
    const active = $(`.spanel[data-cat="${btn.dataset.cat}"]`);
    active.classList.add('on');
    fillBars(active);
  }));

  /* ===================== PROJECTS ===================== */
  const grid = $('#projGrid');
  grid.innerHTML = PROJECTS.map((pr, i) => `
    <article class="pcard reveal${pr.featured ? ' featured' : ''}" data-cats="${pr.cats.join(' ')}" data-delay="${i * 70}" data-tilt>
      <div class="p-top">
        <div class="p-emoji">${pr.emoji}</div>
        <div class="p-badges">
          ${pr.featured ? '<span class="badge star">★ Security</span>' : '<span class="badge">Supporting</span>'}
          ${pr.live ? '<span class="badge live">Live</span>' : '<span class="badge">Source</span>'}
        </div>
      </div>
      ${pr.flag ? `<div class="p-flag">${pr.flag}</div>` : ''}
      <h3 class="p-title">${pr.name}</h3>
      <p class="p-desc">${pr.desc}</p>
      <div class="p-tags">${pr.tags.map(t => `<span>${t}</span>`).join('')}</div>
      <div class="p-links">
        ${pr.live ? `<a class="p-link primary" href="${pr.live}" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/></svg>Live demo</a>` : ''}
        <a class="p-link" href="https://github.com/${GH_USER}/${pr.repo}" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 19.9 4a4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.6 12.6 0 0 0-6.6 0C6.9.1 5.8.4 5.8.4A4.9 4.9 0 0 0 5.7 4a5.2 5.2 0 0 0-1.4 3.7c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V21"/></svg>Code</a>
      </div>
    </article>`).join('');

  function applyFilter(f) {
    $$('.pcard').forEach(card => {
      const show = f === 'all' || card.dataset.cats.split(' ').includes(f);
      card.classList.toggle('hide', !show);
      if (show) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = 'panelIn .5s var(--ease)'; }
    });
  }
  $$('.filt').forEach(b => b.addEventListener('click', () => {
    $$('.filt').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    applyFilter(b.dataset.f);
  }));
  applyFilter('security'); // security-first by default

  /* spotlight follow on project cards */
  document.addEventListener('mousemove', e => {
    const card = e.target.closest && e.target.closest('.pcard');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ===================== 3D TILT ===================== */
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        const py = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateY(-6px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ===================== MAGNETIC BUTTONS ===================== */
  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ===================== TIMELINE ===================== */
  $('#timeline').innerHTML = TIMELINE.map((t, i) => `
    <div class="tl-item reveal" data-delay="${i * 60}">
      <div class="tl-date">${t.date}${t.tag ? ` <span class="tl-tag t-${t.tag.toLowerCase()}">${t.tag}</span>` : ''}</div>
      <div class="tl-card"><h4>${t.title}</h4><p>${t.text}</p></div>
    </div>`).join('');
  observeReveals();

  /* ===================== GITHUB LIVE DATA ===================== */
  const fmtDate = iso => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  fetch(`https://api.github.com/users/${GH_USER}`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(u => {
      $('#ghName').textContent = u.name || 'Nithisvaran M';
      $('#ghLoc').textContent = u.location || 'India';
      animateTo($('#ghRepos'), u.public_repos);
      animateTo($('#ghFollowers'), u.followers);
      animateTo($('#ghFollowing'), u.following);
    })
    .catch(() => {
      $('#ghRepos').textContent = '7';
      $('#ghFollowers').textContent = '1';
      $('#ghFollowing').textContent = '3';
    });

  function animateTo(el, n) {
    const t0 = performance.now(), dur = 1100;
    (function s(now) {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(s);
    })(t0);
  }

  fetch(`https://api.github.com/users/${GH_USER}/repos?per_page=100&sort=updated`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(repos => {
      if (!Array.isArray(repos)) throw 0;
      renderRepos(repos);
      renderLangs(repos);
    })
    .catch(() => {
      $('#ghRepos-list').innerHTML =
        `<div class="ldr">GitHub API unavailable right now — browse everything at
         <a href="https://github.com/${GH_USER}" target="_blank" rel="noopener" style="color:var(--c1)">@${GH_USER}</a>.</div>`;
      $('#langBars').innerHTML = fallbackLangs();
    });

  function renderRepos(repos) {
    const list = repos
      .filter(r => !r.fork)
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 6);
    $('#ghRepos-list').innerHTML = list.map((r, i) => `
      <a class="rcard reveal" data-delay="${i * 60}" href="${r.html_url}" target="_blank" rel="noopener">
        <h4><svg viewBox="0 0 24 24"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/><path d="M4 17.5h16"/></svg>${r.name}</h4>
        <p>${r.description ? esc(r.description).slice(0, 130) + (r.description.length > 130 ? '…' : '') : 'No description provided.'}</p>
        <div class="rmeta">
          <span>${r.language ? `<i class="dot" style="background:${LANG_COLORS[r.language] || LANG_COLORS.Other}"></i>${r.language}` : '—'}</span>
          <span>★ ${r.stargazers_count}</span>
          <span>${fmtDate(r.pushed_at)}</span>
        </div>
      </a>`).join('');
    observeReveals();
  }

  function renderLangs(repos) {
    const counts = {};
    repos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (!total) { $('#langBars').innerHTML = fallbackLangs(); return; }
    const rows = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    $('#langBars').innerHTML = rows.map(([lang, n]) => {
      const pct = Math.round((n / total) * 100);
      return `<div class="lrow"><em>${lang}</em>
        <div class="bar"><i style="width:0%;background:${LANG_COLORS[lang] || LANG_COLORS.Other};box-shadow:none" data-w="${pct}"></i></div>
        <b>${pct}%</b></div>`;
    }).join('');
    setTimeout(() => $$('#langBars .bar i').forEach((b, i) =>
      setTimeout(() => { b.style.width = b.dataset.w + '%'; }, i * 110)), 260);
  }

  function fallbackLangs() {
    return [['TypeScript', 43], ['JavaScript', 29], ['CSS', 14], ['Python', 14]]
      .map(([l, p]) => `<div class="lrow"><em>${l}</em>
        <div class="bar"><i style="width:${p}%;background:${LANG_COLORS[l]};box-shadow:none"></i></div>
        <b>${p}%</b></div>`).join('');
  }

  const esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ===================== CONTACT FORM ===================== */
  const form = $('#contactForm'), cfStatus = $('#cfStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#cfName'), subject = $('#cfSubject'), msg = $('#cfMsg');
    let ok = true;
    [name, subject, msg].forEach(f => {
      const bad = !f.value.trim();
      f.classList.toggle('err', bad);
      if (bad) ok = false;
    });
    if (!ok) { cfStatus.style.color = 'var(--c4)'; cfStatus.textContent = 'Please complete every field.'; return; }

    const body =
`Hi Nithisvaran,

${msg.value.trim()}

— ${name.value.trim()}
Subject: ${subject.value.trim()}`;

    const done = () => {
      cfStatus.style.color = 'var(--c1)';
      cfStatus.textContent = 'Copied! Redirecting to LinkedIn — paste it into a DM.';
      toast('📋 Message copied to clipboard');
      setTimeout(() => redirectToLinkedIn(LINKEDIN), 250);
      form.reset();
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(body).then(done).catch(fallbackCopy);
    } else fallbackCopy();

    function fallbackCopy() {
      const ta = document.createElement('textarea');
      ta.value = body; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); }
      catch (_) {
        cfStatus.style.color = 'var(--c1)';
        cfStatus.textContent = 'Redirecting to LinkedIn — send your message there.';
        redirectToLinkedIn(LINKEDIN);
      }
      document.body.removeChild(ta);
    }
  });

  /* ===================== TOAST ===================== */
  let toastTimer;
  function toast(text) {
    const t = $('#toast');
    t.textContent = text; t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
  }

  function redirectToLinkedIn(url) {
    try {
      window.top.location.href = url;
    } catch (_) {
      window.location.href = url;
    }
  }

  /* ===================== MISC ===================== */
  $('#yr').textContent = new Date().getFullYear();

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open'); burger.classList.remove('open');
    }
  });

  console.log('%cNithisvaran M','font-size:26px;font-weight:800;color:#00e5c0');
  console.log('%cSecurity + AI · github.com/Nithisvaran-M','color:#5b7cff;font-size:13px');
})();
