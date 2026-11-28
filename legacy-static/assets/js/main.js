/* ============================================================
   DELUX CAR GARAGE — interações leves (sem dependências)
   ============================================================ */
(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Ano no rodapé ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Fallback caso a logo oficial ainda não exista ---------- */
  const fallbackLogo = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">' +
    '<rect width="128" height="128" rx="26" fill="#121318"/>' +
    '<rect x="4" y="4" width="120" height="120" rx="24" fill="none" stroke="#facc15" stroke-width="4"/>' +
    '<path d="M64 16 108 32 103 84 64 112 25 84 20 32Z" fill="#1b1d24" stroke="#ef4444" stroke-width="3"/>' +
    '<text x="64" y="78" text-anchor="middle" font-family="Arial" font-size="48" font-weight="bold" fill="#facc15">DC</text>' +
    '</svg>'
  );
  document.querySelectorAll('.js-logo').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.src !== fallbackLogo) img.src = fallbackLogo;
    }, { once: true });
  });

  /* ---------- Menu móvel ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const panel = document.getElementById('navPanel');
  if (toggle && panel) {
    const setMenu = (open) => {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    toggle.addEventListener('click', () => setMenu(panel.hidden));
    panel.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (!panel.hidden && !e.target.closest('.site-header')) setMenu(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && !panel.hidden) setMenu(false);
    });
  }

  /* ---------- Partículas de faísca/tinta no palco 3D ---------- */
  const sparks = document.getElementById('sparks');
  if (sparks && !reducedMotion) {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 14; i += 1) {
      const spark = document.createElement('span');
      const angle = Math.random() * Math.PI * 2;
      const distance = 22 + Math.random() * 70;
      spark.style.setProperty('--x', (12 + Math.random() * 76).toFixed(1) + '%');
      spark.style.setProperty('--y', (16 + Math.random() * 68).toFixed(1) + '%');
      spark.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
      spark.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
      spark.style.setProperty('--dur', (2.6 + Math.random() * 3.2).toFixed(2) + 's');
      spark.style.setProperty('--delay', (-Math.random() * 4).toFixed(2) + 's');
      fragment.appendChild(spark);
    }
    sparks.appendChild(fragment);
  }

  /* ---------- Emblema 3D com rastreamento de mouse/toque ---------- */
  const stage = document.getElementById('heroStage');
  const heroTilt = document.getElementById('heroTilt');
  if (stage && heroTilt && !reducedMotion) {
    let frame = 0;
    let next = null;

    const apply = () => {
      frame = 0;
      if (!next) return;
      heroTilt.style.setProperty('--rx', next.rx + 'deg');
      heroTilt.style.setProperty('--ry', next.ry + 'deg');
      heroTilt.style.setProperty('--tz', next.tz + 'px');
      heroTilt.style.setProperty('--mx', next.mx + '%');
      heroTilt.style.setProperty('--my', next.my + '%');
    };
    const queue = (x, y) => {
      const rect = stage.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (x - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (y - rect.top) / rect.height));
      next = {
        rx: ((0.5 - py) * 13).toFixed(2),
        ry: ((px - 0.5) * 16).toFixed(2),
        tz: 18,
        mx: (px * 100).toFixed(1),
        my: (py * 100).toFixed(1)
      };
      if (!frame) frame = requestAnimationFrame(apply);
    };

    stage.addEventListener('pointermove', (e) => queue(e.clientX, e.clientY));
    stage.addEventListener('pointerdown', (e) => queue(e.clientX, e.clientY));
    stage.addEventListener('pointerleave', () => {
      next = { rx: 0, ry: 0, tz: 0, mx: 50, my: 50 };
      if (!frame) frame = requestAnimationFrame(apply);
    });
  }

  /* ---------- Cards de serviços com tilt + brilho especular ---------- */
  if (canHover && !reducedMotion) {
    document.querySelectorAll('.service-card').forEach((card) => {
      let frame = 0;
      let next = null;

      const apply = () => {
        frame = 0;
        if (!next) return;
        card.style.setProperty('--rx', next.rx + 'deg');
        card.style.setProperty('--ry', next.ry + 'deg');
        card.style.setProperty('--gx', next.gx + '%');
        card.style.setProperty('--gy', next.gy + '%');
      };

      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
        next = {
          rx: ((0.5 - py) * 9).toFixed(2),
          ry: ((px - 0.5) * 11).toFixed(2),
          gx: (px * 100).toFixed(1),
          gy: (py * 100).toFixed(1)
        };
        if (!frame) frame = requestAnimationFrame(apply);
      });

      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--gx', '50%');
        card.style.setProperty('--gy', '50%');
      });
    });
  }

  /* ---------- Comparador arrastável antes e depois ---------- */
  const compare = document.getElementById('compare');
  const handle = document.getElementById('compareHandle');
  if (compare && handle) {
    let dragging = false;
    let value = 50;

    const render = () => {
      compare.style.setProperty('--pos', value + '%');
      handle.setAttribute('aria-valuenow', String(value));
      handle.setAttribute('aria-valuetext', value + '% da imagem original visível');
    };
    const updateFromPointer = (clientX) => {
      const rect = compare.getBoundingClientRect();
      value = Math.round(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
      render();
    };

    compare.addEventListener('pointerdown', (e) => {
      dragging = true;
      compare.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX);
      e.preventDefault();
    });
    compare.addEventListener('pointermove', (e) => {
      if (dragging) updateFromPointer(e.clientX);
    });
    const stop = (e) => {
      if (!dragging) return;
      dragging = false;
      if (compare.hasPointerCapture(e.pointerId)) compare.releasePointerCapture(e.pointerId);
    };
    compare.addEventListener('pointerup', stop);
    compare.addEventListener('pointercancel', stop);

    handle.addEventListener('keydown', (e) => {
      const keys = {
        ArrowLeft: -2, ArrowDown: -2,
        ArrowRight: 2, ArrowUp: 2,
        PageDown: -10, PageUp: 10
      };
      if (e.key === 'Home') value = 0;
      else if (e.key === 'End') value = 100;
      else if (e.key in keys) value = Math.min(100, Math.max(0, value + keys[e.key]));
      else return;
      e.preventDefault();
      render();
    });

    render();
  }
})();
