// J and A Associates — progressive enhancement. Bundled by Astro; pages work without it.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Dock: mobile menu panel ------------------------------------------
  const toggle = document.querySelector('.dock__menu');
  const panel = document.getElementById('dock-panel');
  if (toggle && panel) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      panel.toggleAttribute('data-open', open);
      panel.inert = !open;
      if (open) requestAnimationFrame(() => panel.querySelector('a')?.focus());
    };
    panel.inert = true;
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    panel.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.dock')) setOpen(false);
    });
  }

  // ---- Dock: highlight the section in view (home page anchors) ----------
  const dockLinks = [...document.querySelectorAll('.dock__link[href^="#"]')].filter((a) => a.getAttribute('href').length > 1);
  if (dockLinks.length && 'IntersectionObserver' in window) {
    const map = new Map(dockLinks.map((a) => [document.querySelector(a.getAttribute('href')), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        dockLinks.forEach((a) => a.removeAttribute('aria-current'));
        map.get(e.target)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, s) => s && io.observe(s));
  }

  // ---- Scroll reveals ---------------------------------------------------
  const revealables = document.querySelectorAll('[data-reveal]');
  document.querySelectorAll('[data-reveal-group]').forEach((g) =>
    [...g.querySelectorAll('[data-reveal]')].forEach((el, i) => el.style.setProperty('--reveal-i', i)));
  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });
    revealables.forEach((el) => io.observe(el));
  }

  // ---- Hero panel: practice names light up in turn ----------------------
  const items = [...document.querySelectorAll('.panel__list li')];
  if (items.length && !reduce) {
    let i = 0;
    items[0].classList.add('is-lit');
    setInterval(() => {
      items[i].classList.remove('is-lit');
      i = (i + 1) % items.length;
      items[i].classList.add('is-lit');
    }, 2200);
  }

  // ---- FAQ: smooth height animation on native <details> ----------------
  document.querySelectorAll('.faq details').forEach((d) => {
    const summary = d.querySelector('summary');
    const body = d.querySelector('.faq__body');
    if (!summary || !body || reduce) return;
    summary.addEventListener('click', (e) => {
      e.preventDefault();
      const ease = 'cubic-bezier(.22,1,.36,1)';
      if (d.open) {
        body.animate([{ height: body.scrollHeight + 'px' }, { height: '0px' }], { duration: 320, easing: ease })
          .onfinish = () => { d.open = false; };
      } else {
        d.open = true;
        body.animate([{ height: '0px' }, { height: body.scrollHeight + 'px' }], { duration: 320, easing: ease });
      }
    });
  });

  // ---- On-this-page nav: highlight current section ---------------------
  const localLinks = document.querySelectorAll('.local-nav a[href^="#"]');
  if (localLinks.length) {
    const map = new Map([...localLinks].map((a) => [document.querySelector(a.getAttribute('href')), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        localLinks.forEach((a) => a.removeAttribute('aria-current'));
        map.get(e.target)?.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    map.forEach((_, s) => s && io.observe(s));
  }

  // ---- Bar Council disclaimer gate (once per browser session) ----------
  const gate = document.getElementById('disclaimer-gate');
  const KEY = 'ja-disclaimer-accepted';
  if (gate && typeof gate.showModal === 'function' && !sessionStorage.getItem(KEY) && !(import.meta.env.PUBLIC_REVIEW === 'true' && location.hash.includes('no-gate'))) {
    let accepted = false;
    gate.showModal();
    // Esc must not bypass. Chrome only honours preventDefault on 'cancel' after a
    // user gesture, so also reopen on any close that wasn't an explicit "I agree".
    gate.addEventListener('cancel', (e) => e.preventDefault());
    gate.addEventListener('close', () => { if (!accepted) gate.showModal(); });
    gate.querySelector('[data-gate-accept]')?.addEventListener('click', () => {
      accepted = true;
      sessionStorage.setItem(KEY, '1');
      gate.close();
    });
    gate.querySelector('[data-gate-decline]')?.addEventListener('click', () => {
      gate.querySelector('.gate__body').innerHTML = '<p>You have chosen not to proceed. You may close this window. Information about the firm is available only to visitors who accept the terms above.</p>';
      gate.querySelector('.gate__actions').innerHTML = '<button class="btn btn--white" type="button" onclick="location.reload()">Review the disclaimer again</button>';
    });
  }
})();
