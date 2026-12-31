/* ==========================================================================
   app.js — Interactive behaviour for Rishit Madireddy's Portfolio
   Robust modal, clipboard, and image fallback handler
   ========================================================================== */

(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ── 2. Project Modal ───────────────────────────────────────── */
  let lastFocused = null;

  window.openModalById = function(projectId) {
    if (!window.DATA || !DATA.projects) return;
    const project = DATA.projects.find(p => p.id === projectId);
    if (!project) return;

    const overlay = $('#project-modal-overlay');

    $('#modal-project-category').textContent = project.category;
    $('#modal-project-title').textContent = project.title;
    
    const subtitleEl = $('#modal-project-subtitle');
    if (project.subtitle) {
      subtitleEl.textContent = project.subtitle;
      subtitleEl.style.display = 'block';
    } else {
      subtitleEl.style.display = 'none';
    }

    $('#modal-project-dates').textContent = project.dates || '';
    $('#modal-project-desc').textContent = project.shortDesc;

    const bulletsList = $('#modal-project-bullets');
    bulletsList.innerHTML = project.bullets
      .map(b => `<li class="exp-bullet">${b}</li>`)
      .join('');

    const skillsContainer = $('#modal-project-skills');
    skillsContainer.innerHTML = project.skills
      .map(s => `<span class="pill-chip pill-chip--blue">${s}</span>`)
      .join('');

    const ghLink = $('#modal-project-github-link');
    if (ghLink) {
      $('#modal-project-links').style.display = project.githubUrl ? '' : 'none';
      if (project.githubUrl) ghLink.href = project.githubUrl;
    }

    $('#modal-project-reports').innerHTML = (project.reports || [])
      .map(r => `<a href="${r.url}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-lines"></i> ${r.title} <span>PDF, ${r.pages}</span></a>`)
      .join('');

    $('#modal-project-media').innerHTML = (project.media || [])
      .map(m => `<figure>${m.video
        ? `<video src="${m.video}" poster="${m.poster}" controls muted playsinline preload="none"></video>`
        : `<a href="${m.src}" target="_blank" rel="noopener"><img src="${m.src}" alt="${m.caption}" loading="lazy"></a>`
      }<figcaption>${m.caption}</figcaption></figure>`)
      .join('');

    lastFocused = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    void overlay.offsetWidth;
    overlay.classList.add('open');
    $('#project-modal').scrollTop = 0;
    $('#modal-close-btn').focus({ preventScroll: true });
  };

  function closeModal() {
    const overlay = $('#project-modal-overlay');
    overlay.querySelectorAll('video').forEach(v => v.pause());
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus({ preventScroll: true });
    setTimeout(() => {
      overlay.hidden = true;
    }, 200);
  }

  function initModal() {
    const closeBtn = $('#modal-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    const overlay = $('#project-modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!overlay || !overlay.classList.contains('open')) return;
      if (e.key === 'Escape') closeModal();

      // Keep Tab inside the open pop-up
      if (e.key === 'Tab') {
        const items = $$('button, a[href], video[controls]', overlay).filter(el => el.offsetParent !== null);
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !overlay.contains(document.activeElement))) {
          e.preventDefault(); first.focus();
        }
      }
    });
  }

  /* ── Card video: plays while on screen, with a pause button ──── */
  function initCardVideo() {
    const video = $('.card-video');
    const btn = $('.card-video-btn');
    if (!video || !btn) return;
    let stopped = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const show = playing => {
      btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
      btn.innerHTML = `<i class="fa-solid fa-${playing ? 'pause' : 'play'}"></i>`;
    };
    video.addEventListener('play', () => show(true));
    video.addEventListener('pause', () => show(false));
    show(false);

    btn.addEventListener('click', e => {
      e.stopPropagation();
      stopped = !video.paused;
      if (stopped) video.pause(); else video.play().catch(() => {});
    });
    new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting && !stopped) video.play().catch(() => {});
      else video.pause();
    }), { threshold: 0.3 }).observe(video);
  }

  /* ── 3. Active Nav Observer ─────────────────────────────────── */
  function initNavObserver() {
    const sections = $$('section[id]');
    const navLinks = $$('.jump-pill');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.nav || entry.target.id;
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(s => observer.observe(s));
  }

  /* ── 4. Copy Email ──────────────────────────────────────────── */
  function initCopyEmail() {
    const btn = $('#copy-email-btn');
    const toast = $('#copy-toast');
    if (!btn || !toast) return;

    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = window.DATA ? DATA.profile.email : 'rmadireddy05@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2400);
    });
  }

  /* ── Bootstrapping ──────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initModal();
    initNavObserver();
    initCardVideo();
    initCopyEmail();

    const yearEl = $('#footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });

})();
