/* =========================================================
   Sarathi Dev M — Portfolio
   ========================================================= */

const PROJECTS = [
  {
    id: 'audio-shield',
    index: '01',
    title: 'Audio Shield',
    category: 'AI, Android, Digital Safety',
    filterGroup: 'ai-security',
    platform: 'mobile',
    badge: 'Voice Spoof Detection',
    summary:
      'A call-safety Android concept that analyzes live call audio for signs of synthetic voice cloning, alerts the user to scam risk, and enables quick call termination and cyber-safety reporting.',
    problem:
      'Scammers use convincing AI-cloned voices of relatives or trusted contacts to create urgency and pressure victims into transferring money or sharing sensitive data.',
    solution:
      'Real-time audio feature extraction paired with a synthetic-speech classifier that raises an immediate risk alert and lets the user hang up and save evidence for a report.',
    workflow: [
      'Capture short call audio segments with clear user notice and Android runtime permissions.',
      'Extract spectral and acoustic speech features in an on-device or secure FastAPI analysis pipeline.',
      'Score the audio using a classifier trained on genuine and synthetic cloned speech samples.',
      'Display a non-intrusive risk alert with one-tap hang-up and optional report logging.'
    ],
    tech: ['Android (Kotlin)', 'Python Audio', 'FastAPI', 'PostgreSQL']
  },
  {
    id: 'smart-campus',
    index: '02',
    title: 'Smart Campus',
    category: 'IoT, Attendance, Campus Systems',
    filterGroup: 'iot-systems',
    platform: 'mobile',
    badge: 'Dual-Layer Tracking',
    summary:
      'Separates campus gate arrival from classroom attendance by combining student ID card chip scans at entrances with a dedicated staff app and optional OpenCV face-matching checks.',
    problem:
      'An entrance gate scan alone cannot confirm whether a student actually attended class, which makes manual reconciliation slow for faculty.',
    solution:
      'A two-event architecture that links RFID/NFC gate logs with classroom attendance records from staff, with automated follow-up on mismatches.',
    workflow: [
      'Scan the RFID/NFC chip in the student ID card at the campus entrance.',
      'Send timestamped entry events to a central SQL attendance service.',
      'Faculty mark or verify classroom presence through a separate staff mobile interface.',
      'Compare campus arrival with class presence and notify authorized staff of any mismatch.'
    ],
    tech: ['RFID/NFC', 'Android (Kotlin)', 'Python', 'OpenCV', 'SQL', 'REST API']
  },
  {
    id: 'abord',
    index: '03',
    title: 'Abord',
    category: 'Property, Marketplace, Construction',
    filterGroup: 'marketplace',
    platform: 'web',
    previewUrl: 'abord.app/marketplace',
    badge: 'Unified PropTech',
    summary:
      'An integrated real estate and construction marketplace where users can buy, sell or rent homes, hire verified engineers with project portfolios, and source building materials.',
    problem:
      'Property discovery, civil engineering services, customer reviews and raw material pricing are scattered across disconnected channels.',
    solution:
      'A unified digital marketplace that connects buyers, verified engineers and material suppliers (cement, bricks) with transparent budgets and traceable enquiries.',
    workflow: [
      'Publish verified property listings for buying, selling or renting.',
      'Showcase engineer portfolios, completed buildings and client feedback.',
      'List construction materials with supplier agreements, unit pricing and availability.',
      'Enable direct customer enquiries with a clear scope and payment milestones.'
    ],
    tech: ['React / Flutter', 'Django REST', 'PostgreSQL', 'Cloud Storage']
  },
  {
    id: 'aegis-h2o',
    index: '04',
    title: 'Aegis H2O',
    category: 'IoT, Sustainability, Water Technology',
    filterGroup: 'iot-systems',
    platform: 'web',
    previewUrl: 'aegis-h2o.iot/dashboard',
    badge: 'ESP32 and ZLD Research',
    summary:
      'Real-time water quality monitoring using ESP32 microcontrollers and analog pH sensors, paired with research on industrial Zero Liquid Discharge (ZLD) and recycling microplastics into 3D printing filament.',
    problem:
      'Industrial textile wastewater treatment needs continuous water quality monitoring and sustainable ways to recover synthetic microplastic waste.',
    solution:
      'Hardware-to-cloud IoT pH monitoring dashboards, along with thermal extrusion recycling workflows (240°C to 280°C) that convert recovered synthetic fibers into 3D printing filament.',
    workflow: [
      'Connect analog pH sensors to ESP32 Dev Modules for continuous water quality sampling.',
      'Stream sensor data to a real-time IoT dashboard with threshold alerts.',
      'Analyze the stages of ZLD effluent treatment for textile clusters.',
      'Evaluate mechanical extrusion settings (240°C to 280°C) for upcycling synthetic microfibers into 3D filament.'
    ],
    tech: ['ESP32 Dev Module', 'Analog pH Sensors', 'IoT Dashboard', 'Sustainability R&D']
  },
  {
    id: 'quantum-pqc',
    index: '05',
    title: 'Quantum Computing and PQC',
    category: 'Quantum, Security, Visual Media',
    filterGroup: 'ai-security',
    platform: 'web',
    previewUrl: 'quantum-pqc.lab/storyboard',
    badge: 'Lattice PQC and Qubits',
    summary:
      'An exploration of lattice-based Post-Quantum Cryptography (PQC) standards and Quantum Key Distribution (QKD), supported by educational storyboards on qubits and entanglement.',
    problem:
      'Advances in quantum computing threaten classical public-key encryption, while quantum mechanics concepts remain abstract for learners.',
    solution:
      'A technical study of quantum-resistant cryptographic protocols, with visual storytelling analogies that explain superposition and entanglement.',
    workflow: [
      'Research lattice-based PQC standards and QKD architectures.',
      'Design visual analogies and structured storyboards that illustrate qubits and quantum entanglement.',
      'Turn complex quantum state transitions into easy-to-understand educational scripts.'
    ],
    tech: ['Post-Quantum Cryptography', 'Lattice Standards', 'QKD Concepts', 'Visual Storyboarding']
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Native scrolling keeps the same sequence for wheel, touch and keyboard. */
// Motion is on by default; ?motion=off disables it for this page visit.
const motionDisabled = new URLSearchParams(location.search).get('motion') === 'off';
const motionEnabled = () => !motionDisabled;
const sections = Array.from(document.querySelectorAll('.page-view'));

function goToSection(page) {
  const section = document.getElementById(`page-${page}`);
  if (!section) return;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: motionEnabled() ? 'smooth' : 'instant' });
}

function initPageNavigation() {
  const menu = document.getElementById('mobileMenu');
  const toggle = document.getElementById('menuToggle');
  const links = document.querySelectorAll('.nav-links button, .mobile-menu button');
  const setMenuOpen = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  sections.forEach((section) => { section.tabIndex = -1; });
  toggle.addEventListener('click', () => setMenuOpen(!menu.classList.contains('open')));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('#menuToggle')) setMenuOpen(false);
    const button = event.target.closest('[data-page], #backToTop');
    if (!button) return;
    event.preventDefault();
    goToSection(button.dataset.page || 'home');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  let active;
  let frame;
  function highlightSection() {
    frame = null;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? sections.at(-1) :
      sections.findLast((section) => section.getBoundingClientRect().top <= innerHeight * 0.36);
    if (active === current) return;
    active = current;
    for (const link of links) {
      const selected = current?.id === `page-${link.dataset.page}`;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function requestHighlight() {
    if (!frame) frame = requestAnimationFrame(highlightSection);
  }
  window.addEventListener('scroll', requestHighlight, { passive: true });
  window.addEventListener('resize', requestHighlight);
  highlightSection();
}

// Pointer parallax lives on the image so it composes with the scrolling portrait.
function initPointerMotion() {
  const hero = document.querySelector('.video-hero');
  const image = hero.querySelector('img');
  const reset = () => image.style.removeProperty('transform');
  hero.addEventListener('pointermove', (event) => {
    if (!motionEnabled() || event.pointerType !== 'mouse') return;
    const x = event.clientX / innerWidth - 0.5;
    const y = event.clientY / innerHeight - 0.5;
    image.style.transform = `translate(${x * 54}px, ${y * 38}px) rotateY(${x * 11}deg) rotateX(${-y * 7}deg)`;
  });
  hero.addEventListener('pointerleave', reset);
}

function initScrollMotion() {
  const root = document.documentElement;
  const hero = document.querySelector('.video-hero');
  const home = document.getElementById('page-home');
  const projects = document.getElementById('projectsList');
  const tracks = [];
  let frame;
  let position = scrollY;
  let lastTime = 0;

  // A paused Web Animation acts as a seekable timeline. Only the scroll position
  // drives its playhead, so reversing direction never restarts an entrance.
  function track(element, start, end, keyframes, easing = 'linear') {
    tracks.push({ element, keyframes, easing, start, distance: Math.max(1, end - start), previous: -1 });
  }

  function paint() {
    for (const track of tracks) {
      const progress = Math.max(0, Math.min(1, (position - track.start) / track.distance));
      if (progress === track.previous) continue;
      track.animation.currentTime = progress * 1000;
      track.previous = progress;
    }
  }

  // Smooth individual mouse-wheel steps without intercepting native scrolling.
  function update(time) {
    frame = null;
    const delta = scrollY - position;
    const elapsed = lastTime ? Math.min(48, Math.max(0, time - lastTime)) : 16;
    lastTime = time;
    if (Math.abs(delta) < 0.5 || Math.abs(delta) > innerHeight) {
      position = scrollY;
      lastTime = 0;
    } else {
      position += delta * (1 - Math.exp(-elapsed / 70));
      frame = requestAnimationFrame(update);
    }
    paint();
  }

  function measure() {
    cancelAnimationFrame(frame);
    frame = null;
    lastTime = 0;
    tracks.forEach(({ animation }) => animation.cancel());
    tracks.length = 0;
    const enabled = motionEnabled();
    root.classList.toggle('motion', enabled);
    root.classList.toggle('no-motion', !enabled);
    if (!enabled) return;

    const height = innerHeight;
    const wide = innerWidth > 900 && innerWidth / height >= 4 / 3;
    const stacked = matchMedia('(max-width: 579px), (max-aspect-ratio: 1/1)').matches;
    const maxScroll = root.scrollHeight - height;
    const top = (element) => element.getBoundingClientRect().top + scrollY;
    const hold = Math.max(height * 0.26, home.offsetHeight - hero.offsetHeight);
    const letters = hero.querySelectorAll('.word-letter');

    // Lift the center letters first, then fan the outside letters away.
    letters.forEach((letter, index) => {
      const distance = index - (letters.length - 1) / 2;
      const delay = Math.abs(distance) * hold * 0.065;
      track(letter, delay, hold + delay, [
        { transform: 'none', opacity: 1 },
        { transform: `translate3d(${distance * 5}%, -115%, 0) rotateX(-70deg) rotateZ(${distance * 3}deg)`, opacity: 0 }
      ]);
    });
    // On phones the labels sit below the image, so keep the zoom above them.
    const portraitZoom = stacked
      ? ['translateY(-9%) scale(1.12)', 'translateY(-13%) scale(1.16)']
      : wide
        ? ['translateY(-8%) scale(1.29)', 'translateY(7%) scale(1.34)']
        : ['translateY(-5%) scale(1.12)', 'translateY(3%) scale(1.14)'];
    track(hero.querySelector('.hero-portrait-layer'), 0, hold + height * 0.38, [
      { transform: 'none' },
      { transform: portraitZoom[0], offset: 0.56 },
      { transform: portraitZoom[1] }
    ]);
    track(hero.querySelector('.project-count-badge'), 0, hold, [
      { transform: 'none', opacity: 1 },
      { transform: 'translate(5vw, -14vh) rotate(14deg)', opacity: 0 }
    ]);
    for (const [selector, shift] of [['.hero-float-left', -1], ['.hero-float-right', 1]]) {
      const driftX = shift < 0 && wide ? 1.4 : (wide ? 3 : 1);
      track(hero.querySelector(selector), 0, hold, [
        { transform: 'none' },
        { transform: `translate(${shift * driftX}vw, ${stacked ? 1 : -5}vh)` }
      ]);
    }

    document.querySelectorAll('.tech-row').forEach((row, i) => {
      const distance = (i ? 1 : -1) * (wide ? 18 : 8);
      const start = top(row) - height * 0.98;
      const end = Math.min(maxScroll, top(row) - height * 0.35);
      track(row, Math.min(start, end - 120), end, [
        { transform: `translateX(${distance}%)` },
        { transform: 'translateX(0%)' }
      ], 'ease-out');
    });

    function reveal(selector, from) {
      document.querySelectorAll(selector).forEach((element) => {
        if (!element.offsetHeight) return;
        const y = top(element);
        const end = Math.min(maxScroll, y - height * 0.59);
        track(element, Math.min(y - height * 0.98, end - 85), end,
          [from, { transform: 'none', opacity: 1, ...(from.clipPath && { clipPath: 'inset(0%)' }) }], 'ease-out');
      });
    }
    reveal('.page-title, .projects-heading, .tech-heading, .contact-card h2', {
      transform: 'translateY(64px) rotate(3deg)', clipPath: 'inset(0 0 100% 0)', opacity: 0.25
    });
    reveal('.tech-card', { transform: 'perspective(800px) translateY(28px) rotateX(17deg) scale(.85)', opacity: 0.22 });
    reveal('.cap-card, .tier-block', { transform: 'translateY(54px)', opacity: 0.15 });
    reveal('.page-intro, .tech-subtitle, .tag-row, .tier-filters, .achievement-card, .tech-hud-row, .contact-row',
      { transform: 'translateY(36px)', opacity: 0 });

    // The gradient travels along the inline text, across line breaks and paragraphs.
    const copy = document.querySelector('.about-copy');
    const paragraphs = copy.querySelectorAll('p');
    const start = top(copy) - height * 0.86;
    const rawEnd = top(copy.querySelector('.tag-row')) - height * 0.62;
    const span = Math.max(height * 0.22, rawEnd - start) / paragraphs.length;
    paragraphs.forEach((paragraph, index) => {
      track(paragraph, start + span * index, start + span * (index + 1),
        [{ backgroundPosition: '100% 0%' }, { backgroundPosition: '0% 0%' }]);
    });

    // Measure from the grid, since the sticky cards may already be overlapping.
    let nextTop = top(projects);
    const gap = parseFloat(getComputedStyle(projects).rowGap);
    const cards = Array.from(projects.children, card => ({ card, height: card.offsetHeight }));
    for (const { card, height: cardHeight } of cards) {
      card.style.setProperty('--card-height', `${cardHeight}px`);
      nextTop += cardHeight + gap;
      if (!card.nextElementSibling) break;
      const start = nextTop - height * 0.9;
      const end = nextTop - height * 0.15;
      track(card, start, end, [
        { transform: 'none', filter: 'brightness(1)' },
        { transform: 'scale(.92)', filter: 'brightness(0.95)' }
      ]);
      card.querySelectorAll(':scope > *').forEach((child) => {
        track(child, start, end, [
          { opacity: 1 },
          { opacity: 0.4 }
        ]);
      });
    }

    // Finish measuring before any transforms can affect another element's bounds.
    for (const track of tracks) {
      track.animation = track.element.animate(track.keyframes, {
        duration: 1000, fill: 'both', easing: track.easing
      });
      track.animation.pause();
    }
    position = scrollY;
    paint();
  }

  window.addEventListener('scroll', () => {
    if (tracks.length && !frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener('resize', measure);
  const layout = new ResizeObserver(measure);
  sections.forEach((section) => layout.observe(section));
  const platform = new MutationObserver(measure);
  platform.observe(projects, { childList: true });
  measure();
}

let currentPlatform = 'mobile';

function renderProject(project) {
  const steps = project.workflow.slice(0, 3).map((step) => `
    <li><span class="mini-dot" aria-hidden="true"></span><span>${escapeHtml(step)}</span></li>
  `).join('');
  const technologies = project.tech.map((item) =>
    `<span class="stack-chip">${escapeHtml(item)}</span>`
  ).join('');
  const platform = project.platform === 'web' ? project.previewUrl : 'Mobile App';
  return `
    <article class="showcase-card" data-id="${project.id}">
      <div class="project-index">${project.index}</div>
      <div class="project-heading">
        <div class="showcase-cat">${escapeHtml(platform)} &nbsp; / &nbsp; ${escapeHtml(project.category)}</div>
        <h3 class="showcase-title">${escapeHtml(project.title)}</h3>
      </div>
      <button type="button" class="btn-inspect" data-open-modal="${project.id}">Focused View →</button>
      <div class="project-description">
        <span class="project-badge">${escapeHtml(project.badge)}</span>
        <p class="showcase-summary">${escapeHtml(project.summary)}</p>
        <div class="stack-chips">${technologies}</div>
      </div>
      <ul class="showcase-mini-steps">${steps}</ul>
    </article>
  `;
}

function renderPlatformProjects(platform) {
  const container = document.getElementById('projectsList');
  currentPlatform = platform;
  container.innerHTML = PROJECTS.filter((p) => p.platform === platform).map(renderProject).join('');

  document.querySelectorAll('.proj-toggle-btn').forEach((btn) => {
    const active = btn.dataset.platform === platform;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function initProjects() {
  const container = document.getElementById('projectsList');
  if (!container) return;

  // Keep hero badge count synced to real project array length
  const badgeCount = document.getElementById('heroProjectCount');
  if (badgeCount) {
    badgeCount.textContent = String(PROJECTS.length);
  }

  renderPlatformProjects(currentPlatform);

  document.querySelectorAll('.proj-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (currentPlatform !== btn.dataset.platform) renderPlatformProjects(btn.dataset.platform);
    });
  });

  const prevBtn = document.getElementById('projPrevBtn');
  const nextBtn = document.getElementById('projNextBtn');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentPlatform === 'web') {
        renderPlatformProjects('mobile');
      } else {
        goToSection('skills');
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentPlatform === 'mobile') {
        renderPlatformProjects('web');
      } else {
        goToSection('tech-stack');
      }
    });
  }

  container.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-modal]');
    if (!trigger) return;
    openProjectModal(trigger.getAttribute('data-open-modal'));
  });
}

let modalOpener;

function openProjectModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  const backdrop = document.getElementById('projectModal');
  const body = document.getElementById('projectModalBody');
  if (!project || !backdrop || !body) return;

  const workflowHtml = project.workflow
    .map(
      (step, i) => `
      <li>
        <span class="step-num">${i + 1}</span>
        <span>${escapeHtml(step)}</span>
      </li>`
    )
    .join('');

  const techHtml = project.tech
    .map((item) => `<span class="stack-chip">${escapeHtml(item)}</span>`)
    .join('');

  body.innerHTML = `
    <div class="project-kicker">
      <span class="project-index">PROJECT ${project.index}</span>
      <span class="project-category">• ${escapeHtml(project.category)}</span>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;margin-bottom:1rem;">
      <h2 class="project-title" style="font-size:1.85rem;">${escapeHtml(project.title)}</h2>
      <span class="project-badge">${escapeHtml(project.badge)}</span>
    </div>
    <p class="project-summary">${escapeHtml(project.summary)}</p>
    <div class="project-ps-grid">
      <div class="ps-box problem">
        <h4>Problem</h4>
        <p>${escapeHtml(project.problem)}</p>
      </div>
      <div class="ps-box">
        <h4>Solution</h4>
        <p>${escapeHtml(project.solution)}</p>
      </div>
    </div>
    <div class="workflow-box">
      <h4>Workflow</h4>
      <ol class="workflow-steps" style="grid-template-columns:1fr;">
        ${workflowHtml}
      </ol>
    </div>
    <div style="margin-top:1rem;">
      <h4 style="font-size:0.74rem;font-weight:800;text-transform:uppercase;letter-spacing:0.09em;color:var(--muted);margin-bottom:0.55rem;">Tech Stack</h4>
      <div class="stack-chips">${techHtml}</div>
    </div>
  `;

  modalOpener = document.activeElement;
  backdrop.classList.add('open');
  backdrop.querySelector('.modal-panel').scrollTop = 0;
  document.getElementById('modalCloseBtn').focus({ preventScroll: true });
  document.querySelectorAll('main, .navbar, .social-rail, .footer').forEach((el) => { el.inert = true; });
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  const backdrop = document.getElementById('projectModal');
  if (!backdrop?.classList.contains('open')) return;
  backdrop.classList.remove('open');
  document.querySelectorAll('main, .navbar, .social-rail, .footer').forEach((el) => { el.inert = false; });
  modalOpener?.focus({ preventScroll: true });
  document.body.style.overflow = '';
}

function initModal() {
  const backdrop = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });
}

/* =========================================================
   Skill Tier Filters
   ========================================================= */
function initSkillTiers() {
  const buttons = document.querySelectorAll('.tier-btn');
  const blocks = document.querySelectorAll('.tier-block');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tier');
      buttons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      blocks.forEach((block) => {
        block.classList.toggle('hidden', target !== 'all' && block.getAttribute('data-tier-block') !== target);
      });
    });
  });
}

/* =========================================================
   Copy to Clipboard + Toast
   ========================================================= */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function fallbackCopyText(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(`Copied: ${text}`);
  } catch (err) {
    showToast('Copy not supported here');
  }
  document.body.removeChild(ta);
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(`Copied: ${text}`))
          .catch(() => fallbackCopyText(text));
      } else {
        fallbackCopyText(text);
      }
    });
  });
}

initPageNavigation();
initSkillTiers();
initProjects();
initPointerMotion();
initScrollMotion();
initModal();
initCopyButtons();
