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

  // ---- Dock auto-hide (practice pages) ---------------------------------
  // Slides away while reading (scrolling down) and returns on any scroll up,
  // near the top or bottom of the page, while its menu is open, or when a
  // keyboard user tabs into it.
  const dockEl = document.querySelector('.dock[data-autohide]');
  if (dockEl) {
    let lastY = window.scrollY;
    let focusInside = false;
    const menuOpen = () => dockEl.querySelector('.dock__menu')?.getAttribute('aria-expanded') === 'true';
    const setHidden = (hide) => dockEl.classList.toggle('is-hidden', hide && !focusInside && !menuOpen());
    const onScroll = () => {
      const y = window.scrollY;
      const nearTop = y < 160;
      const nearBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
      if (nearTop || nearBottom) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    dockEl.addEventListener('focusin', () => { focusInside = true; setHidden(false); });
    dockEl.addEventListener('focusout', () => { focusInside = false; });
  }

  // ---- Dock: the link for the section in view glows (homepage) ----------
  // Each dock link names its homepage section in data-section. Whichever
  // section crosses the middle of the viewport lights its link; the hero and
  // footer light nothing. The glow itself is a CSS transition on .is-lit.
  const litLinks = [...document.querySelectorAll('.dock [data-section]')];
  const spySections = [...new Set(litLinks.map((a) => a.dataset.section))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (spySections.length) {
    let current = null;
    const update = () => {
      const mid = window.innerHeight * 0.5;
      const hit = spySections.find((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; });
      const id = hit ? hit.id : null;
      if (id === current) return;
      current = id;
      litLinks.forEach((a) => a.classList.toggle('is-lit', a.dataset.section === id));
    };
    // Throttled scroll handler (≤ 1 update / 50 ms, plus a trailing update when
    // scrolling stops). Not tied to animation frames, which browsers pause or
    // slow down for background tabs.
    let last = 0;
    let trailing = 0;
    const queue = () => {
      const now = performance.now();
      clearTimeout(trailing);
      if (now - last > 50) { last = now; update(); }
      trailing = setTimeout(update, 60);
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    update();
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

  // One switch pauses every auto-updating hero animation (WCAG 2.2.2).
  let motionPaused = false;

  // ---- Hero panel: practice names light up in turn ----------------------
  const items = [...document.querySelectorAll('.panel__list li')];
  if (items.length && !reduce) {
    let i = 0;
    items[0].classList.add('is-lit');
    setInterval(() => {
      if (motionPaused || document.hidden) return;
      items[i].classList.remove('is-lit');
      i = (i + 1) % items.length;
      items[i].classList.add('is-lit');
    }, 2200);
  }

  // ---- Hero reel: practice areas roll through --------------------------
  const reel = document.querySelector('[data-reel]');
  if (reel) {
    const words = [...reel.querySelectorAll('.reel__word')];
    let i = 0;
    let inView = true;
    const fit = (el) => { reel.style.width = Math.ceil(el.getBoundingClientRect().width) + 'px'; };

    if (!reduce && words.length > 1) {
      fit(words[0]);
      reel.classList.add('is-ready');
      document.fonts?.ready.then(() => fit(words[i]));   // re-measure once the web font is in
      setTimeout(() => reel.classList.add('is-landed'), 1500);
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; }).observe(reel);

      // Hold still while someone is reading the hero (pointer over it or focus inside).
      const hero = reel.closest('.hero');
      if (hero) {
        hero.addEventListener('pointerenter', () => { motionPaused = true; });
        hero.addEventListener('pointerleave', () => { motionPaused = false; });
        hero.addEventListener('focusin', () => { motionPaused = true; });
        hero.addEventListener('focusout', () => { motionPaused = false; });
      }

      setInterval(() => {
        if (motionPaused || !inView || document.hidden) return;
        const cur = words[i];
        i = (i + 1) % words.length;
        const next = words[i];
        reel.classList.remove('is-landed');
        cur.classList.replace('is-active', 'is-leaving');
        next.classList.remove('is-leaving');
        next.classList.add('is-active');
        fit(next);
        setTimeout(() => cur.classList.remove('is-leaving'), 800);
        setTimeout(() => reel.classList.add('is-landed'), 760);
      }, 3000);
    }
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

  // ---- Online meeting request (contact page) ---------------------------
  const meetForm = document.querySelector('[data-meeting-form]');
  if (meetForm) {
    const status = meetForm.querySelector('[data-meeting-status]');
    const submit = meetForm.querySelector('[data-meeting-submit]');
    const dateInput = meetForm.querySelector('[data-meeting-date]');
    const showStatus = (kind, html) => { status.hidden = false; status.className = 'form__status form__status--' + kind; status.innerHTML = html; };
    const clearErrors = () => meetForm.querySelectorAll('[data-error-for]').forEach((el) => { el.textContent = ''; });
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

    // Limit the date picker to today … +30 days (IST); the server re-checks everything.
    if (dateInput) {
      const ist = (d) => new Date(d.getTime() + (330 + d.getTimezoneOffset()) * 60000);
      const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      const today = ist(new Date());
      dateInput.min = iso(today);
      dateInput.max = iso(new Date(today.getTime() + 30 * 86400000));
    }

    // Result of a no-JavaScript submission (the server redirects back here)
    const params = new URLSearchParams(location.search);
    if (params.get('meeting') === 'sent') showStatus('ok', 'Your request has been sent. Check your email for the Google Meet invitation.');
    else if (params.get('meeting') === 'error') showStatus('error', esc(params.get('reason') || 'The request could not be sent.'));

    meetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();
      status.hidden = true;
      submit.disabled = true;
      const label = submit.textContent;
      submit.textContent = 'Sending…';
      try {
        const res = await fetch(meetForm.action, { method: 'POST', body: new FormData(meetForm), headers: { Accept: 'application/json' } });
        const body = await res.json().catch(() => ({ ok: false, errors: { form: 'The request could not be sent.' } }));
        if (body.ok) {
          meetForm.reset();
          showStatus('ok', '<strong>Meeting requested for ' + esc(body.when) + '.</strong> A Google Meet invitation has been sent to your email.' + (body.dryRun ? ' <em>(Test mode: no invitation or email was actually sent.)</em>' : ''));
          status.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
        } else {
          const errors = body.errors || {};
          let first = null;
          for (const [k, msg] of Object.entries(errors)) {
            const el = meetForm.querySelector('[data-error-for="' + k + '"]');
            if (el) { el.textContent = msg; first = first || el; }
          }
          if (!first) showStatus('error', esc(Object.values(errors)[0] || 'The request could not be sent.'));
          (first?.closest('label')?.querySelector('input,select,textarea') || first)?.focus?.();
        }
      } catch {
        showStatus('error', 'The request could not be sent. Please check your connection, or call the office.');
      } finally {
        submit.disabled = false;
        submit.textContent = label;
      }
    });
  }
})();
