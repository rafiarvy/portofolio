'use strict';

(function () {
  const root = document.documentElement;
  const body = document.body;
  const themeBtn = document.getElementById('themeToggle');
  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');

  const THEME_KEY = 'theme'; // 'dark' | 'light'

  function setTheme(mode) {
    root.classList.remove('force-dark', 'force-light');
    if (mode === 'dark') root.classList.add('force-dark');
    if (mode === 'light') root.classList.add('force-light');
    localStorage.setItem(THEME_KEY, mode);
    updateThemeToggle(mode);
  }

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemDark ? 'dark' : 'light';
  }

  function updateThemeToggle(mode) {
    if (!themeBtn) return;
    // show opposite icon to indicate action
    if (mode === 'dark') {
      themeBtn.textContent = '☀️';
      themeBtn.setAttribute('aria-label', 'Switch to light mode');
      themeBtn.title = 'Light mode';
    } else {
      themeBtn.textContent = '🌙';
      themeBtn.setAttribute('aria-label', 'Switch to dark mode');
      themeBtn.title = 'Dark mode';
    }
  }

  // Initialize theme
  const initial = getPreferredTheme();
  setTheme(initial);

  // Theme toggle
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = localStorage.getItem(THEME_KEY) || initial;
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile menu toggle
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Close menu when a nav link is clicked (mobile)
  if (navLinks) {
    navLinks.addEventListener('click', (e) => {
      const target = e.target;
      if (target && target.tagName === 'A') {
        body.classList.remove('menu-open');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      body.classList.remove('menu-open');
      if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Copy-to-clipboard helper for any [data-copy]
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const selector = btn.getAttribute('data-copy');
    if (!selector) return;
    const el = document.querySelector(selector);
    if (!el) return;

    const text = (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') ? (el.value || '') : (el.textContent || '');
    if (!text) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text.trim());
      } else {
        // fallback
        const ta = document.createElement('textarea');
        ta.value = text.trim();
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      const original = btn.textContent;
      btn.textContent = 'Copied!';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = original;
        btn.disabled = false;
      }, 1200);
    } catch (err) {
      console.error('Copy failed', err);
    }
  });

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}  // Swap to PNG logo if available
  (function swapLogo() {
    const logo = document.querySelector('.brand .logo');
    if (!logo) return;
    const png = logo.getAttribute('data-png');
    if (!png) return;
    const img = new Image();
    img.onload = () => { logo.src = png; };
    img.onerror = () => { /* keep SVG fallback */ };
    img.src = png;
  })();
})();
