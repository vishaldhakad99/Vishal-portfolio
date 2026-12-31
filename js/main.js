/* ============================================================
   VISHAL DHAKAD — INSTANT, NATIVE-SMOOTH JS
   Zero scroll hijacking (100% native touchpad & wheel physics),
   zero cursor lag, zero animation loops eating CPU.
============================================================ */

'use strict';

(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  /* ---------------- Smooth Anchor Click Only (Never Hijacks Touchpad!) ---------------- */
  function initAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------------- Scroll Progress Line & Auto-Hiding Navbar ---------------- */
  function initScrollUI() {
    const nav = document.getElementById('navbar');
    const line = document.getElementById('scroll-line');
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('mobile-menu');
    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      if (line) line.style.width = `${(y / max) * 100}%`;

      if (y > 160 && y > lastY + 6) nav?.classList.add('nav-hidden');
      else if (y < lastY - 6 || y < 100) nav?.classList.remove('nav-hidden');
      lastY = y;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();

    toggle?.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });

    menu?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
        if (toggle) toggle.textContent = 'Menu';
      });
    });
  }

  /* ---------------- Minimal Architectural SVG Previews ---------------- */
  function projectSvg(kind) {
    if (kind === 'gis') {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="640" height="400" fill="#0b0a09"/>
        <g stroke="rgba(242,239,233,0.06)" stroke-width="1">
          <line x1="0" y1="80" x2="640" y2="80"/><line x1="0" y1="160" x2="640" y2="160"/>
          <line x1="0" y1="240" x2="640" y2="240"/><line x1="0" y1="320" x2="640" y2="320"/>
          <line x1="128" y1="0" x2="128" y2="400"/><line x1="256" y1="0" x2="256" y2="400"/>
          <line x1="384" y1="0" x2="384" y2="400"/><line x1="512" y1="0" x2="512" y2="400"/>
        </g>
        <path d="M90 310 C180 230, 260 280, 340 185 S500 130, 560 95" fill="none" stroke="rgba(242,132,82,0.58)" stroke-width="2" stroke-dasharray="5 5"/>
        <circle cx="340" cy="185" r="78" fill="rgba(242,132,82,0.05)" stroke="rgba(242,132,82,0.36)"/>
        <circle cx="340" cy="185" r="38" fill="none" stroke="rgba(242,239,233,0.22)"/>
        <circle cx="340" cy="185" r="6" fill="#f28452"/>
        <circle cx="195" cy="252" r="4" fill="#f2efe9"/>
        <circle cx="485" cy="132" r="4" fill="#f2efe9"/>
        <text x="34" y="42" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">8-WARD PILOT · 500M GEOFENCE</text>
        <text x="34" y="366" fill="#f2efe9" font-family="Instrument Serif, serif" font-size="24">Live Fleet Telemetry</text>
      </svg>`;
    }
    if (kind === 'commerce') {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="640" height="400" fill="#0b0a09"/>
        <rect x="44" y="64" width="248" height="270" rx="10" fill="#11100e" stroke="rgba(242,239,233,0.12)"/>
        <rect x="316" y="64" width="280" height="122" rx="10" fill="#11100e" stroke="rgba(242,132,82,0.32)"/>
        <rect x="316" y="210" width="280" height="124" rx="10" fill="#11100e" stroke="rgba(242,239,233,0.12)"/>
        <text x="68" y="108" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.5">RBAC · 15+ SCHEMAS</text>
        <text x="68" y="176" fill="#f2efe9" font-family="Instrument Serif, serif" font-size="52">20/20</text>
        <text x="68" y="210" fill="#f28452" font-family="JetBrains Mono, monospace" font-size="11">JEST + SUPERTEST PASS</text>
        <line x1="68" y1="242" x2="262" y2="242" stroke="rgba(242,239,233,0.12)"/>
        <text x="68" y="276" fill="#c8c2b7" font-family="DM Sans, sans-serif" font-size="14">Atomic $inc inventory lock</text>
        <text x="342" y="106" fill="#f28452" font-family="JetBrains Mono, monospace" font-size="11">RAZORPAY CRYPTO</text>
        <text x="342" y="144" fill="#f2efe9" font-family="Instrument Serif, serif" font-size="30">HMAC-SHA256 Verified</text>
        <text x="342" y="252" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11">ASSISTANT</text>
        <text x="342" y="290" fill="#f2efe9" font-family="Instrument Serif, serif" font-size="30">Gemini AI + Voice</text>
      </svg>`;
    }
    if (kind === 'webrtc') {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect width="640" height="400" fill="#0b0a09"/>
        <circle cx="215" cy="200" r="84" fill="none" stroke="rgba(242,239,233,0.14)"/>
        <circle cx="425" cy="200" r="84" fill="none" stroke="rgba(242,132,82,0.34)"/>
        <line x1="215" y1="200" x2="425" y2="200" stroke="#f28452" stroke-width="1.5" stroke-dasharray="4 4"/>
        <circle cx="215" cy="200" r="7" fill="#f2efe9"/>
        <circle cx="425" cy="200" r="7" fill="#f28452"/>
        <text x="195" y="242" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11">PEER A</text>
        <text x="405" y="242" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11">PEER B</text>
        <text x="38" y="42" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="2">WEBRTC P2P · STUN/TURN · DOCKER</text>
        <text x="38" y="364" fill="#f2efe9" font-family="Instrument Serif, serif" font-size="24">13 Models · 19/19 Vitest</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="640" height="400" fill="#0b0a09"/>
      <g fill="none" stroke="rgba(242,239,233,0.1)">
        <rect x="64" y="76" width="512" height="248" rx="14"/>
        <line x1="64" y1="138" x2="576" y2="138"/>
        <line x1="240" y1="138" x2="240" y2="324"/>
      </g>
      <circle cx="98" cy="107" r="4" fill="#f28452"/>
      <text x="116" y="111" fill="#c8c2b7" font-family="JetBrains Mono, monospace" font-size="11">CIVICCONNECT · HACKINMOTION</text>
      <text x="92" y="198" fill="#f2efe9" font-family="Instrument Serif, serif" font-size="38">OWASP</text>
      <text x="92" y="232" fill="#f28452" font-family="JetBrains Mono, monospace" font-size="11">HARDENED API</text>
      <text x="274" y="192" fill="#c8c2b7" font-family="DM Sans, sans-serif" font-size="15">• Photon Geocoding &amp; GPS Reports</text>
      <text x="274" y="226" fill="#c8c2b7" font-family="DM Sans, sans-serif" font-size="15">• Recursive NoSQL Sanitization</text>
      <text x="274" y="260" fill="#c8c2b7" font-family="DM Sans, sans-serif" font-size="15">• Team Lead · 3-Developer Build</text>
      <text x="274" y="294" fill="#8b857c" font-family="JetBrains Mono, monospace" font-size="11">REACT 19 · EXPRESS V5 · HELMET</text>
    </svg>`;
  }

  /* ---------------- Render Sections ---------------- */
  function renderProof() {
    const el = document.getElementById('proof-grid');
    if (!el) return;
    el.innerHTML = D.proofStrip
      .map(
        (p) => `
      <div class="proof-cell">
        <div class="proof-num">${p.num}<span>${p.sym}</span></div>
        <div class="proof-label">${p.label}</div>
      </div>`
      )
      .join('');
  }

  function renderProjects() {
    const featEl = document.getElementById('work-featured');
    const gridEl = document.getElementById('work-grid');
    const moreEl = document.getElementById('more-work-list');
    const [first, ...rest] = D.projects;

    if (featEl && first) {
      featEl.innerHTML = `
        <div class="work-visual" data-open="${first.id}" role="button" tabindex="0" aria-label="View ${first.title} details">
          ${projectSvg(first.visual)}
          <span class="work-visual-arrow">↗</span>
        </div>
        <div class="work-card">
          <div class="work-top">
            <span class="work-index">${first.index} / FEATURED</span>
            <span class="work-cat">${first.category}</span>
          </div>
          <h3 class="work-title">${first.title}</h3>
          <p class="work-summary">${first.summary}</p>
          <div class="work-meta-line">${first.metrics}</div>
          <div class="work-links">
            <button type="button" class="btn-pill" data-open="${first.id}">Read case study</button>
            ${first.live ? `<a href="${first.live}" target="_blank" rel="noopener noreferrer" class="btn-link">Live demo <span class="arrow">↗</span></a>` : ''}
            <a href="${first.github}" target="_blank" rel="noopener noreferrer" class="btn-link">GitHub <span class="arrow">↗</span></a>
          </div>
        </div>`;
    }

    if (gridEl) {
      gridEl.innerHTML = rest
        .map(
          (p) => `
        <article class="work-card reveal">
          <div class="work-visual" data-open="${p.id}" role="button" tabindex="0" aria-label="View ${p.title} details">
            ${projectSvg(p.visual)}
            <span class="work-visual-arrow">↗</span>
          </div>
          <div class="work-top">
            <span class="work-index">${p.index}</span>
            <span class="work-cat">${p.category}</span>
          </div>
          <h3 class="work-title">${p.title}</h3>
          <p class="work-summary">${p.summary}</p>
          <div class="work-meta-line">${p.metrics}</div>
          <div class="work-links">
            <button type="button" class="btn-link" data-open="${p.id}">Case study <span class="arrow">↗</span></button>
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="btn-link">Live <span class="arrow">↗</span></a>` : ''}
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn-link">GitHub <span class="arrow">↗</span></a>
          </div>
        </article>`
        )
        .join('');
    }

    if (moreEl) {
      moreEl.innerHTML =
        D.moreProjects
          .map(
            (m) => `
        <a href="${m.url}" target="_blank" rel="noopener noreferrer" class="more-work-row">
          <strong>${m.name}</strong>
          <span>${m.meta} <i class="arrow">↗</i></span>
        </a>`
          )
          .join('') +
        `<a href="${D.profile.github}?tab=repositories" target="_blank" rel="noopener noreferrer" class="more-work-row">
          <strong>View all 32 repositories on GitHub</strong>
          <span>github.com/vishaldhakad99 <i class="arrow">↗</i></span>
        </a>`;
    }

    document.querySelectorAll('[data-open]').forEach((el) => {
      const trigger = () => openProjectModal(el.dataset.open);
      el.addEventListener('click', trigger);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  function renderSkillsAccordion() {
    const el = document.getElementById('skills-accordion');
    if (!el) return;

    el.innerHTML = D.skillGroups
      .map(
        (g, idx) => `
      <div class="acc-item ${idx === 0 ? 'open' : ''}">
        <button type="button" class="acc-trigger" aria-expanded="${idx === 0}">
          <span class="acc-trigger-title">${g.title}</span>
          <span class="acc-icon">+</span>
        </button>
        <div class="acc-panel">
          <div class="acc-inner">
            <div class="acc-content">
              <div class="acc-line">${g.summary}</div>
              <p class="acc-note">${g.note}</p>
              ${
                g.certs
                  ? `<div class="cert-links">${g.certs
                      .map((c) => `<a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.label} ↗</a>`)
                      .join('')}</div>`
                  : ''
              }
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');

    el.querySelectorAll('.acc-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.acc-item');
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  function renderTimeline() {
    const el = document.getElementById('timeline');
    if (!el) return;
    el.innerHTML = D.timeline
      .map(
        (t) => `
      <div class="tl-item reveal">
        <div class="tl-when">${t.when}</div>
        <h3>${t.title}</h3>
        <div class="tl-place">${t.place}</div>
        <p>${t.desc}</p>
      </div>`
      )
      .join('');
  }

  /* ---------------- Modals ---------------- */
  function openProjectModal(id) {
    const p = D.projects.find((x) => x.id === id);
    const backdrop = document.getElementById('project-modal');
    const body = document.getElementById('modal-body');
    if (!p || !backdrop || !body) return;

    body.innerHTML = `
      <span class="work-index">${p.index} / ${p.category}</span>
      <h3 class="modal-title">${p.title}</h3>
      <p style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent);margin-bottom:0.9rem">${p.role}</p>
      <p style="color:var(--ink-2);font-size:0.98rem">${p.summary}</p>
      <ul class="modal-list">${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
      <p style="font-family:var(--font-mono);font-size:0.72rem;color:var(--ink-3);margin-bottom:1.5rem">${p.stack}</p>
      <div class="work-links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer" class="btn-pill">Open live demo ↗</a>` : ''}
        <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn-link">View on GitHub <span class="arrow">↗</span></a>
      </div>`;

    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openResumeModal() {
    const modal = document.getElementById('resume-modal');
    const iframe = document.getElementById('resume-modal-iframe');
    if (!modal || !iframe) return;
    if (!iframe.src) {
      iframe.src = 'assets/Vishal_Dhakad_Resume.pdf?v=2#view=FitH';
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.getElementById('project-modal')?.classList.remove('open');
    document.getElementById('resume-modal')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ---------------- Fast Reveal Observer ---------------- */
  function initReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 60px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }

  /* ---------------- Toast & Controls ---------------- */
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function bindControls() {
    document.getElementById('modal-close')?.addEventListener('click', closeAllModals);
    document.getElementById('resume-modal-close')?.addEventListener('click', closeAllModals);

    document.getElementById('project-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'project-modal') closeAllModals();
    });
    document.getElementById('resume-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'resume-modal') closeAllModals();
    });

    document.getElementById('open-resume-btn')?.addEventListener('click', openResumeModal);
    const previewCard = document.getElementById('resume-preview-card');
    previewCard?.addEventListener('click', openResumeModal);
    previewCard?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openResumeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(D.profile.email);
          showToast(`Copied ${D.profile.email}`);
        } catch {
          showToast(D.profile.email);
        }
      });
    });
  }

  /* ---------------- Unstop Certificates Horizontal Carousel ---------------- */
  function renderCertificates(cat = 'all') {
    const track = document.getElementById('cert-track');
    const countEl = document.getElementById('cert-count');
    if (!track || !D.unstop) return;

    const list =
      cat === 'all'
        ? D.unstop.certificates
        : D.unstop.certificates.filter((c) => c.cat === cat);

    track.innerHTML = list
      .map((c) => {
        const isLogo = c.img && (c.img.includes('/150x150/') || c.img.includes('/partners'));
        const abbr = c.org
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0] || '')
          .join('')
          .toUpperCase();

        const media = c.img
          ? `<img src="${c.img}" alt="${c.title}" class="${isLogo ? 'is-logo' : ''}" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove();this.parentElement.insertAdjacentHTML('beforeend','<span class=\\'cert-thumb-fallback\\'>${abbr}</span>')" />`
          : `<span class="cert-thumb-fallback">${abbr}</span>`;

        return `
        <a class="cert-card" href="${c.url}" target="_blank" rel="noopener noreferrer" aria-label="View certificate: ${c.title}">
          <div class="cert-thumb">
            ${media}
            <span class="cert-tag">${c.tag}</span>
          </div>
          <div class="cert-body">
            <span class="cert-org">${c.org}</span>
            <strong class="cert-title">${c.title}</strong>
            <div class="cert-foot">
              <span>${c.date}</span>
              <span>Verify ↗</span>
            </div>
          </div>
        </a>`;
      })
      .join('');

    track.scrollLeft = 0;
    if (countEl) {
      countEl.textContent = `${list.length} verified certificate${list.length === 1 ? '' : 's'} · Swipe sideways or use arrows`;
    }
  }

  function initCertControls() {
    const track = document.getElementById('cert-track');
    document.querySelectorAll('#cert-filters .cert-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#cert-filters .cert-filter').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderCertificates(btn.dataset.cat);
      });
    });

    document.getElementById('cert-prev')?.addEventListener('click', () => {
      track?.scrollBy({ left: -560, behavior: 'smooth' });
    });
    document.getElementById('cert-next')?.addEventListener('click', () => {
      track?.scrollBy({ left: 560, behavior: 'smooth' });
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    renderProof();
    renderProjects();
    renderSkillsAccordion();
    renderTimeline();
    renderCertificates('all');
    initCertControls();
    initReveals();
    initScrollUI();
    initAnchors();
    bindControls();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
