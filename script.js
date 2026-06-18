/* ===================== LOADER ===================== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
});

/* ===================== PARTICLES ===================== */
const particleField = document.getElementById('particles');
const PARTICLE_COUNT = window.innerWidth < 700 ? 20 : 45;
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const startX = Math.random() * 100;
  const duration = 10 + Math.random() * 16;
  const delay = Math.random() * 16;
  const dx = (Math.random() * 80 - 40) + 'px';
  p.style.left = startX + 'vw';
  p.style.bottom = '-10px';
  p.style.setProperty('--dx', dx);
  p.style.animationDuration = duration + 's';
  p.style.animationDelay = '-' + delay + 's';
  if (Math.random() > 0.6) p.style.background = 'var(--blue)';
  particleField.appendChild(p);
}

/* ===================== SCROLL PROGRESS ===================== */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progressBar.style.width = pct + '%';
});

/* ===================== MOBILE NAV ===================== */
const mobileToggle = document.getElementById('mobile-toggle');
const navEl = document.getElementById('nav');
mobileToggle.addEventListener('click', () => navEl.classList.toggle('open'));
navEl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navEl.classList.remove('open')));

/* ===================== THEME TOGGLE ===================== */
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☀️' : '🌓';
});

/* ===================== REVEAL ON SCROLL ===================== */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

/* ===================== SKILL BARS ===================== */
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.bar-fill');
      bars.forEach(b => { b.style.width = b.dataset.w + '%'; });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.skill-card, .gh-langs').forEach(el => barObserver.observe(el));

/* ===================== ROLE ROTATOR ===================== */
const roles = ['Java Full Stack Developer', 'Cybersecurity Enthusiast', 'Network Security Learner'];
let roleIdx = 0;
const roleTextEl = document.getElementById('role-text');
function rotateRole() {
  roleTextEl.style.opacity = 0;
  setTimeout(() => {
    roleIdx = (roleIdx + 1) % roles.length;
    roleTextEl.textContent = roles[roleIdx];
    roleTextEl.style.opacity = 1;
  }, 350);
}
roleTextEl.style.transition = 'opacity 0.35s ease';
setInterval(rotateRole, 2600);

/* ===================== HERO TYPED LINE ===================== */
const typedTarget = document.getElementById('hero-typed');
const typedFullText = '> Building Secure, Scalable & Intelligent Digital Solutions';
let typedIdx = 0;
function typeHero() {
  if (typedIdx <= typedFullText.length) {
    typedTarget.textContent = typedFullText.slice(0, typedIdx);
    typedIdx++;
    setTimeout(typeHero, 32);
  } else {
    typedTarget.innerHTML += '<span class="caret" style="background:var(--blue); display:inline-block; width:8px; height:1em; margin-left:4px; vertical-align:middle; animation: caretblink 0.9s steps(1) infinite;"></span>';
  }
}
setTimeout(typeHero, 1300);

/* ===================== CERT TABS ===================== */
document.querySelectorAll('.cert-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.cert-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const target = tab.dataset.tab;
    document.getElementById('cert-training').classList.toggle('hidden', target !== 'training');
    document.getElementById('cert-certs').classList.toggle('hidden', target !== 'certs');
  });
});

/* ===================== GITHUB COUNTERS (animated, illustrative) ===================== */
function animateCount(el, target, suffix = '') {
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const tick = () => {
    cur += step;
    if (cur >= target) { el.textContent = target + suffix; return; }
    el.textContent = cur + suffix;
    requestAnimationFrame(tick);
  };
  tick();
}
const ghObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(document.getElementById('gh-repos'), 18);
      animateCount(document.getElementById('gh-contrib'), 240, '+');
      animateCount(document.getElementById('gh-streak'), 12);
      ghObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
ghObserver.observe(document.getElementById('github'));

/* ===================== RESUME BUTTON ===================== */
document.getElementById('resume-btn').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('form-status').textContent = '';
  alert('Add your resume PDF link here — replace the href on the "Download Resume" button with your hosted resume file.');
});

/* ===================== CONTACT FORM (front-end only) ===================== */
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.textContent = '> sending...';
  setTimeout(() => {
    status.textContent = '> message queued. connect a backend (Formspree / EmailJS) to deliver it — see code comments.';
    e.target.reset();
  }, 900);
});

/* ===================== TERMINAL ===================== */
const termBody = document.getElementById('terminal-body');
const termInput = document.getElementById('term-input');

function termPrint(promptText, output, cls) {
  return new Promise(resolve => {
    const line = document.createElement('div');
    line.className = 'term-line';
    if (promptText !== null) {
      line.innerHTML = `<span class="term-prompt">${promptText}</span><span class="term-out">${output}</span>`;
    } else {
      line.innerHTML = `<span class="term-out ${cls || ''}">${output}</span>`;
    }
    termBody.appendChild(line);
    termBody.scrollTop = termBody.scrollHeight;
    resolve();
  });
}

const bootSequence = [
  { t: '> Initializing Security Dashboard...', cls: '' },
  { t: '> Loading user profile: sasidhar_reddy', cls: 'info' },
  { t: '> Network Status: SECURE', cls: 'ok' },
  { t: '> Vulnerability Scan Completed — 0 critical issues', cls: 'ok' },
  { t: '> Security Monitoring: ACTIVE', cls: 'ok' },
  { t: '> Threat Detection: ENABLED', cls: 'ok' },
  { t: '> Type "help" to explore this portfolio via command line.', cls: 'warn' },
];

let bootIdx = 0;
function runBoot() {
  if (bootIdx < bootSequence.length) {
    const item = bootSequence[bootIdx];
    termPrint(null, item.t, item.cls);
    bootIdx++;
    setTimeout(runBoot, 380);
  }
}
const termObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      runBoot();
      termObserver.disconnect();
    }
  });
}, { threshold: 0.3 });
termObserver.observe(document.getElementById('terminal-section'));

const commands = {
  help: () => `Available commands:
  about      — who I am
  skills     — technical skills summary
  projects   — featured project list
  education  — academic background
  certs      — training & certifications
  scan       — run a mock security scan
  contact    — get in touch
  clear      — clear the terminal`,
  about: () => `Sasidhar Reddy Bodolla — B.Tech CSE (Networks), MITS.
Focused on Java Full Stack Development, Cybersecurity & Networking.
CGPA: 7.44 | Graduating: 2027`,
  skills: () => `Languages: Java, Python
Frontend: HTML5, CSS3, JavaScript
Backend: Node.js, REST APIs
Security: Network Security, Web Security, Vulnerability Assessment
Networking: TCP/IP, Routing, Switching, Cisco`,
  projects: () => `1. Scan2Order — QR-based restaurant ordering (Java, MySQL)
2. AgriSmart — ML crop recommendation system (Python, ML)
Scroll to the Projects section for full details.`,
  education: () => `MITS — B.Tech CSE (Networks), 2023-2027, CGPA 7.44
Sri Siddhartha Junior College — Intermediate, 89%
ZP High School Mudivedu — SSC, 95%`,
  certs: () => `Training: HCL GUVI (Full Stack, DSA), Ethnotech Academy (Cyber Security)
Certifications: Cisco Networking Essentials, Cisco Cyber Security Essentials, Google AI Essentials`,
  contact: () => `Email: sasidharreddybodolla@gmail.com
GitHub: github.com/sasidhar-reddy-09
Use the Contact section below to send a message.`,
  clear: () => '__CLEAR__',
};

async function runScan() {
  const steps = [
    'Scanning ports... [22, 80, 443] open',
    'Checking SSL certificate... valid',
    'Running vulnerability checks...',
    'CVE database cross-reference... no critical matches',
    'Firewall rules verified',
    'Scan complete — system status: SECURE'
  ];
  for (const s of steps) {
    await new Promise(r => setTimeout(r, 280));
    await termPrint(null, '> ' + s, s.includes('SECURE') ? 'ok' : 'info');
  }
}

termInput.addEventListener('keydown', async (e) => {
  if (e.key !== 'Enter') return;
  const raw = termInput.value.trim();
  if (!raw) return;
  termPrint('$ ', raw);
  termInput.value = '';

  const cmd = raw.toLowerCase();
  if (cmd === 'clear') {
    termBody.innerHTML = '';
    return;
  }
  if (cmd === 'scan') {
    await termPrint(null, '> initiating security scan...', 'warn');
    await runScan();
    return;
  }
  if (commands[cmd]) {
    await termPrint(null, commands[cmd]().replace(/\n/g, '<br>'));
  } else {
    await termPrint(null, `command not found: "${raw}" — type "help" for available commands`, 'warn');
  }
});
