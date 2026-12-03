/**
 * Carenidaan.ai / CareOS — progressive enhancement script.
 * Zero external dependencies. Respects prefers-reduced-motion, keyboard nav,
 * WCAG AA announcements, and privacy-first consent for Plausible Analytics.
 */
(() => {
  'use strict';

  const dataEl = document.getElementById('care-data');
  let DATA = { lang: 'en', submitUrl: '', calLink: '', calOrigin: 'https://app.cal.com', plausibleDomain: '', plausibleSrc: '', email: '', i18n: {} };
  if (dataEl) {
    try { DATA = Object.assign(DATA, JSON.parse(dataEl.textContent)); } catch (_) { }
  }
  const I18N = DATA.i18n || {};
  const fmt = (str, vars = {}) => String(str || '').replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  const safeStore = {
    get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (_) { } },
  };

  /* --------------------------------------------------------- 1. Theme toggle */
  const root = document.documentElement;
  const themeBtns = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const currentTheme = () => {
    const attr = root.getAttribute('data-theme');
    if (attr === 'dark' || attr === 'light') return attr;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  const syncThemeButtons = () => {
    const isDark = currentTheme() === 'dark';
    themeBtns.forEach((btn) => {
      const label = isDark ? btn.dataset.labelLight : btn.dataset.labelDark;
      if (label) btn.setAttribute('aria-label', label);
      btn.setAttribute('aria-pressed', String(isDark));
    });
  };
  syncThemeButtons();
  themeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      safeStore.set('care-theme', next);
      syncThemeButtons();
    });
  });

  /* --------------------------------------------------------- 2. Language menu */
  document.querySelectorAll('[data-set-lang]').forEach((link) => {
    link.addEventListener('click', () => {
      if (link.dataset.setLang) safeStore.set('care-lang', link.dataset.setLang);
    });
  });

  const langDetails = Array.from(document.querySelectorAll('details.lang'));
  document.addEventListener('click', (e) => {
    langDetails.forEach((d) => { if (d.open && !d.contains(e.target)) d.open = false; });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') langDetails.forEach((d) => { d.open = false; });
  });

  /* --------------------------------------------------------- 3. Mobile menu */
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    const setMenu = (open) => {
      mobileNav.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      const label = open ? menuBtn.dataset.labelClose : menuBtn.dataset.labelOpen;
      if (label) menuBtn.setAttribute('aria-label', label);
    };
    menuBtn.addEventListener('click', () => setMenu(mobileNav.hidden));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  /* --------------------------------------------------------- 4. How CareOS works */
  document.querySelectorAll('[data-how]').forEach((how) => {
    const tabs = Array.from(how.querySelectorAll('[data-how-tab]'));
    const panels = Array.from(how.querySelectorAll('[data-how-panel]'));
    const screens = Array.from(how.querySelectorAll('[data-how-screen]'));
    const progs = Array.from(how.querySelectorAll('[data-how-prog]'));
    const prevBtn = how.querySelector('[data-how-prev]');
    const nextBtn = how.querySelector('[data-how-next]');
    const countEl = how.querySelector('[data-how-count]');
    const total = tabs.length;
    let active = 0;

    const show = (index, focusTab = false) => {
      active = Math.max(0, Math.min(total - 1, index));
      tabs.forEach((t, i) => {
        const on = i === active;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focusTab) t.focus();
      });
      panels.forEach((p, i) => { p.hidden = i !== active; });
      screens.forEach((s, i) => { s.hidden = i !== active; });
      progs.forEach((g, i) => { g.classList.toggle('on', i <= active); });
      if (prevBtn) prevBtn.disabled = active === 0;
      if (nextBtn) nextBtn.disabled = active === total - 1;
      if (countEl) countEl.textContent = fmt(I18N.howCount || 'Step {n} of {total}', { n: active + 1, total });
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => show(i));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); show((i + 1) % total, true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); show((i - 1 + total) % total, true); }
        else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
        else if (e.key === 'End') { e.preventDefault(); show(total - 1, true); }
      });
    });
    if (prevBtn) prevBtn.addEventListener('click', () => show(active - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(active + 1));
  });

  /* --------------------------------------------------------- 5. FAQ search */
  const faqInput = document.getElementById('faq-search');
  if (faqInput) {
    const groups = Array.from(document.querySelectorAll('[data-faq-group]'));
    const countEl = document.getElementById('faq-count');
    const noneEl = document.getElementById('faq-none');
    const items = Array.from(document.querySelectorAll('[data-faq-item]'));

    const filterFaq = () => {
      const q = faqInput.value.trim().toLowerCase();
      let matches = 0;

      groups.forEach((g) => {
        const gItems = Array.from(g.querySelectorAll('[data-faq-item]'));
        let gMatches = 0;
        gItems.forEach((d) => {
          const hit = !q || d.textContent.toLowerCase().includes(q);
          d.hidden = !hit;
          if (q && hit) d.open = true;
          if (!q) d.open = false;
          if (hit) { gMatches++; matches++; }
        });
        g.hidden = gMatches === 0;
      });

      if (countEl) {
        if (!q) countEl.textContent = '';
        else countEl.textContent = matches === 1
          ? (I18N.faqResultsOne || '1 question matches')
          : fmt(I18N.faqResults || '{n} questions match', { n: matches });
      }
      if (noneEl) {
        noneEl.hidden = matches > 0 || !q;
        if (!noneEl.hidden) {
          const p = noneEl.querySelector('p');
          if (p) p.textContent = fmt(I18N.faqNone || 'No questions match "{q}".', { q: faqInput.value.trim() });
        }
      }
    };

    faqInput.addEventListener('input', filterFaq);
    // Keep track of original item count cleanly if needed
    void items;
  }

  /* --------------------------------------------------------- 6. Careers filter & Add Role */
  const filterBtns = Array.from(document.querySelectorAll('[data-team-filter]'));
  const roleListEl = document.getElementById('role-list');
  const addRoleForm = document.getElementById('add-role-form');
  const addRolePanel = document.getElementById('add-role-panel');
  const customDetailEl = document.getElementById('custom-role-detail');
  let activeTeam = 'all';

  const escHtml = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const applyTeam = (team) => {
    activeTeam = team;
    filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.teamFilter === team)));
    const roles = Array.from(document.querySelectorAll('[data-role-team]'));
    const countEl = document.getElementById('roles-count');
    const emptyEl = document.getElementById('roles-empty');
    let shown = 0;
    roles.forEach((li) => {
      const hit = team === 'all' || li.dataset.roleTeam === team;
      li.hidden = !hit;
      if (hit) shown++;
    });
    if (countEl) {
      countEl.textContent = shown === 1
        ? (I18N.rolesCountOne || '1 role shown')
        : fmt(I18N.rolesCount || '{n} roles shown', { n: shown });
    }
    if (emptyEl) emptyEl.hidden = shown > 0;
  };

  if (filterBtns.length) {
    filterBtns.forEach((b) => b.addEventListener('click', () => applyTeam(b.dataset.teamFilter)));
    const initTeam = new URLSearchParams(window.location.search).get('team');
    if (initTeam && filterBtns.some((b) => b.dataset.teamFilter === initTeam)) {
      applyTeam(initTeam);
    }
  }

  const addRoleBtn = document.querySelector('[data-open-add-role]');
  const adminToggle = document.querySelector('[data-admin-toggle]');
  const adminLockBtn = document.querySelector('[data-admin-lock]');
  const adminGate = document.getElementById('admin-gate');
  const isAdmin = () => {
    try { return sessionStorage.getItem('care-admin') === '1'; } catch (_) { return false; }
  };
  const syncAdminUI = () => {
    const on = isAdmin();
    if (addRoleBtn) addRoleBtn.hidden = !on;
    if (addRolePanel) addRolePanel.hidden = !on;
    if (adminLockBtn) adminLockBtn.hidden = !on;
    if (adminToggle) adminToggle.hidden = on;
    if (on && adminGate) adminGate.hidden = true;
    document.querySelectorAll('.custom-role-actions').forEach((el) => { el.hidden = !on; });
  };
  syncAdminUI();

  if (adminToggle && adminGate) {
    adminToggle.addEventListener('click', () => {
      const opening = adminGate.hidden;
      adminGate.hidden = !opening;
      adminToggle.setAttribute('aria-expanded', String(opening));
      if (opening) {
        const inp = adminGate.querySelector('input');
        if (inp) inp.focus();
      }
    });
  }
  if (adminLockBtn) {
    adminLockBtn.addEventListener('click', () => {
      try { sessionStorage.removeItem('care-admin'); } catch (_) { }
      if (addRolePanel) addRolePanel.open = false;
      syncAdminUI();
    });
  }
  if (adminGate) {
    adminGate.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInp = document.getElementById('admin-email');
      const emailErr = document.getElementById('admin-email-error');
      const inp = document.getElementById('admin-pass');
      const err = document.getElementById('admin-pass-error');
      const emailVal = emailInp ? emailInp.value.trim().toLowerCase() : '';
      const val = inp ? inp.value.trim() : '';
      const expectedEmail = String(DATA.adminEmail || '').toLowerCase();
      if (emailErr) emailErr.textContent = '';
      if (err) err.textContent = '';
      if (emailInp) emailInp.removeAttribute('aria-invalid');
      if (inp) inp.removeAttribute('aria-invalid');

      if (!emailVal) {
        if (emailErr) emailErr.textContent = I18N.errRequired || 'Please fill in this field.';
        if (emailInp) { emailInp.setAttribute('aria-invalid', 'true'); emailInp.focus(); }
        return;
      }
      if (expectedEmail && DATA.adminPasscode && emailVal === expectedEmail && val === DATA.adminPasscode) {
        try { sessionStorage.setItem('care-admin', '1'); } catch (_) { }
        if (emailInp) emailInp.value = '';
        if (inp) inp.value = '';
        syncAdminUI();
        if (addRolePanel) addRolePanel.open = true;
      } else {
        if (err) err.textContent = adminGate.dataset.errorMsg || 'Incorrect admin email or passcode.';
        if (emailInp && emailVal !== expectedEmail) emailInp.setAttribute('aria-invalid', 'true');
        if (inp) { inp.setAttribute('aria-invalid', 'true'); (emailVal !== expectedEmail && emailInp ? emailInp : inp).focus(); }
      }
    });
  }

  document.querySelectorAll('[data-open-add-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (addRolePanel && isAdmin()) {
        addRolePanel.open = true;
        const first = addRolePanel.querySelector('input');
        if (first) setTimeout(() => first.focus(), 20);
      }
    });
  });

  if (addRoleForm && roleListEl) {
    const STORE_KEY = 'care-custom-roles';
    let teamLabels = {};
    try { teamLabels = JSON.parse(addRoleForm.dataset.teamLabels || '{}'); } catch (_) { }
    const loadCustom = () => {
      try { const a = JSON.parse(safeStore.get(STORE_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (_) { return []; }
    };
    const saveCustom = (arr) => safeStore.set(STORE_KEY, JSON.stringify(arr));

    const openCustomDetail = (role) => {
      if (!customDetailEl) return;
      const d = addRoleForm.dataset;
      const teamLabel = teamLabels[role.team] || role.team;
      const exportObj = {
        [role.slug]: {
          team: role.team,
          title: role.title,
          location: role.location,
          type: role.type,
          summary: role.summary,
          about: role.summary,
          do: role.do,
          need: role.need,
          nice: [],
        },
      };
      customDetailEl.innerHTML = `
        <div class="card-top">
          <div>
            <span class="role-team-pill role-team-pill--custom">${escHtml(d.badgeLabel || 'Added locally')}</span>
            <h3 class="mt-4">${escHtml(role.title)}</h3>
            <p class="muted mb-0">${escHtml(teamLabel)} · ${escHtml(role.location)} · ${escHtml(role.type)}</p>
          </div>
          <div class="custom-role-actions">
            <button type="button" class="btn btn-secondary btn-small" data-copy-role>${escHtml(d.copyJson || 'Copy JSON')}</button>
            <button type="button" class="btn btn-secondary btn-small" data-remove-role="${escHtml(role.slug)}">${escHtml(d.remove || 'Remove')}</button>
          </div>
        </div>
        <p class="mt-4">${escHtml(role.summary)}</p>
        ${role.do.length ? `<h4>${escHtml(d.doHeading || 'What you will do')}</h4><ul>${role.do.map((x) => `<li>${escHtml(x)}</li>`).join('')}</ul>` : ''}
        ${role.need.length ? `<h4>${escHtml(d.needHeading || 'What you bring')}</h4><ul>${role.need.map((x) => `<li>${escHtml(x)}</li>`).join('')}</ul>` : ''}
        <hr>
        <h4>${escHtml(d.applyLabel || 'Apply for this role')}</h4>
        <form class="form mt-4" data-form="application" novalidate data-success-title="${escHtml(d.successTitle || '')}" data-success-body="${escHtml(d.successBody || '')}">
          <input type="hidden" name="role_slug" value="${escHtml(role.slug)}">
          <input type="hidden" name="role" value="${escHtml(role.title)}">
          <div class="form-row form-row--2">
            <div class="field"><label for="cr-name">${escHtml(d.nameLabel || 'Full name')}</label><input id="cr-name" name="name" type="text" required aria-describedby="cr-name-error"><p class="field-error" id="cr-name-error" aria-live="polite"></p></div>
            <div class="field"><label for="cr-email">${escHtml(d.emailLabel || 'Email')}</label><input id="cr-email" name="email" type="email" required aria-describedby="cr-email-error"><p class="field-error" id="cr-email-error" aria-live="polite"></p></div>
          </div>
          <div class="field"><label for="cr-note">${escHtml(d.noteLabel || 'Why this role?')}</label><textarea id="cr-note" name="note" required minlength="10" aria-describedby="cr-note-error"></textarea><p class="field-error" id="cr-note-error" aria-live="polite"></p></div>
          <div class="hp" aria-hidden="true"><label>Website <input type="text" name="company_website" tabindex="-1" autocomplete="off"></label></div>
          <div class="error-summary" tabindex="-1" hidden><h2>${escHtml(I18N.errorTitle || 'Please fix the following:')}</h2><ul></ul></div>
          <div class="form-live" role="status" aria-live="polite"></div>
          <div><button class="btn btn-primary" type="submit">${escHtml(d.submitLabel || 'Send application')}</button></div>
        </form>
      `;
      customDetailEl.hidden = false;
      syncAdminUI();
      const inlineForm = customDetailEl.querySelector('form[data-form]');
      if (inlineForm) wireForm(inlineForm);

      const copyBtn = customDetailEl.querySelector('[data-copy-role]');
      if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(JSON.stringify(exportObj, null, 2));
            copyBtn.textContent = d.copiedLabel || 'Copied!';
            setTimeout(() => { copyBtn.textContent = d.copyJson || 'Copy JSON'; }, 1800);
          } catch (_) { }
        });
      }
      const rmBtn = customDetailEl.querySelector('[data-remove-role]');
      if (rmBtn) {
        rmBtn.addEventListener('click', () => {
          const next = loadCustom().filter((r) => r.slug !== role.slug);
          saveCustom(next);
          const li = roleListEl.querySelector(`[data-custom-slug="${role.slug}"]`);
          if (li) li.remove();
          customDetailEl.hidden = true;
          customDetailEl.innerHTML = '';
          applyTeam(activeTeam);
        });
      }
      customDetailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    const appendRoleCard = (role) => {
      const li = document.createElement('li');
      li.dataset.roleTeam = role.team;
      li.dataset.customSlug = role.slug;
      const teamLabel = teamLabels[role.team] || role.team;
      li.innerHTML = `
        <a class="card card--link role-card" href="#custom-role-detail">
          <div>
            <div class="role-head">
              <h3>${escHtml(role.title)}</h3>
              <span class="role-team-pill">${escHtml(teamLabel)}</span>
              <span class="role-team-pill role-team-pill--custom">${escHtml(addRoleForm.dataset.badgeLabel || 'Added locally')}</span>
            </div>
            <p class="mt-4">${escHtml(role.summary)}</p>
            <ul class="role-meta mt-4">
              <li><span>${escHtml(role.location)}</span></li>
              <li><span>${escHtml(role.type)}</span></li>
            </ul>
          </div>
          <span class="more">${escHtml(addRoleForm.dataset.viewLabel || 'View role')} →</span>
        </a>
      `;
      li.querySelector('a').addEventListener('click', (e) => {
        e.preventDefault();
        openCustomDetail(role);
      });
      roleListEl.prepend(li);
    };

    loadCustom().forEach(appendRoleCard);
    applyTeam(activeTeam);

    addRoleForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(addRoleForm);
      const title = String(fd.get('title') || '').trim();
      const team = String(fd.get('team') || 'engineering').trim();
      const location = String(fd.get('location') || '').trim();
      const typeKey = String(fd.get('type') || 'full').trim();
      const typeSelect = addRoleForm.querySelector('#nr-type');
      const typeLabel = typeSelect && typeSelect.selectedIndex >= 0 ? typeSelect.options[typeSelect.selectedIndex].text : typeKey;
      const summary = String(fd.get('summary') || '').trim();
      const doLines = String(fd.get('doList') || '').split('\n').map((s) => s.trim()).filter(Boolean);
      const needLines = String(fd.get('needList') || '').split('\n').map((s) => s.trim()).filter(Boolean);

      if (!title || !location || !summary) return;
      const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString(36).slice(-4)}`;
      const role = { slug, title, team, location, type: typeLabel, summary, do: doLines, need: needLines };

      const all = loadCustom();
      all.push(role);
      saveCustom(all);
      appendRoleCard(role);
      applyTeam(activeTeam);
      addRoleForm.reset();
      if (addRolePanel) addRolePanel.open = false;
      openCustomDetail(role);
    });
  }

  /* --------------------------------------------------------- 6b. Articles category filter */
  const artFilters = Array.from(document.querySelectorAll('[data-article-filter]'));
  if (artFilters.length) {
    const cards = Array.from(document.querySelectorAll('#articles-grid [data-article-cat]'));
    const countEl = document.getElementById('articles-count');
    artFilters.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.articleFilter;
        artFilters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        let shown = 0;
        cards.forEach((card) => {
          const hit = cat === 'all' || card.dataset.articleCat === cat;
          card.hidden = !hit;
          if (hit) shown++;
        });
        if (countEl) {
          countEl.textContent = shown === 1
            ? (I18N.articlesCountOne || '1 article shown')
            : fmt(I18N.articlesCount || '{n} articles shown', { n: shown });
        }
      });
    });
  }

  /* --------------------------------------------------------- 7. Cal.com loader */
  const calBtn = document.querySelector('[data-cal-load]');
  const calBox = document.querySelector('[data-cal-box]');
  const calMount = document.getElementById('cal-inline');
  if (calBtn && calBox && calMount && DATA.calLink) {
    calBtn.addEventListener('click', () => {
      calBtn.disabled = true;
      const status = document.createElement('p');
      status.className = 'muted';
      status.textContent = I18N.calLoading || 'Loading…';
      calBox.appendChild(status);

      const fail = () => {
        status.textContent = I18N.calFail || 'Could not load calendar.';
        calBtn.disabled = false;
      };

      const bootCal = () => {
        if (typeof window.Cal !== 'function') { fail(); return; }
        status.remove();
        calBtn.hidden = true;
        const note = calBox.querySelector('.fine');
        if (note) note.hidden = true;
        calBox.classList.add('is-loaded');
        calMount.hidden = false;
        window.Cal('init', { origin: DATA.calOrigin || 'https://app.cal.com' });
        window.Cal('inline', {
          elementOrSelector: '#cal-inline',
          calLink: DATA.calLink,
          layout: 'month_view',
          config: { layout: 'month_view', theme: currentTheme() },
        });
      };

      if (typeof window.Cal === 'function') { bootCal(); return; }
      const s = document.createElement('script');
      s.src = `${DATA.calOrigin || 'https://app.cal.com'}/embed/embed.js`;
      s.async = true;
      s.onload = bootCal;
      s.onerror = fail;
      document.head.appendChild(s);
    });
  }

  /* --------------------------------------------------------- 8. Forms */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE_RE = /^(?:\+?91[\s-]?)?0?([6-9]\d{9})$/;
  const ALLOWED_EXT = /\.(pdf|doc|docx)$/i;
  const MAX_BYTES = 5 * 1024 * 1024;

  const setFieldError = (form, el, msg) => {
    const id = el.id || '';
    const errEl = id ? document.getElementById(`${id}-error`) : null;
    if (errEl) errEl.textContent = msg;
    if (msg) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  };

  const validateForm = (form) => {
    const errors = [];
    const checkedGroups = new Set();
    const fields = Array.from(form.querySelectorAll('input, select, textarea'));

    fields.forEach((el) => {
      if (el.type === 'hidden' || el.closest('.hp') || el.disabled) return;
      if (el.type === 'radio') {
        if (checkedGroups.has(el.name)) return;
        checkedGroups.add(el.name);
        const group = form.querySelectorAll(`input[type="radio"][name="${el.name}"]`);
        const fieldset = el.closest('fieldset');
        const errId = fieldset ? fieldset.getAttribute('aria-describedby') : '';
        const errEl = errId ? document.getElementById(errId) : null;
        const anyChecked = Array.from(group).some((r) => r.checked);
        if (el.required && !anyChecked) {
          const msg = I18N.errChoice || 'Please choose an option.';
          if (errEl) errEl.textContent = msg;
          errors.push({ id: el.id || '', label: fieldset?.querySelector('legend')?.textContent || el.name, msg });
        } else if (errEl) {
          errEl.textContent = '';
        }
        return;
      }

      const labelEl = form.querySelector(`label[for="${el.id}"]`);
      const label = labelEl ? labelEl.textContent.replace(/\s*\([^)]*\)\s*$/, '').trim() : el.name;
      let msg = '';

      if (el.type === 'checkbox') {
        if (el.required && !el.checked) msg = I18N.errConsent || 'Please tick this box.';
      } else if (el.type === 'file') {
        const f = el.files && el.files[0];
        if (el.required && !f) msg = I18N.errRequired || 'Please fill in this field.';
        else if (f) {
          if (!ALLOWED_EXT.test(f.name)) msg = I18N.errFileType || 'Please upload a PDF, DOC or DOCX file.';
          else if (f.size > MAX_BYTES) msg = I18N.errFileSize || 'File is larger than 5 MB.';
        }
      } else {
        const v = el.value.trim();
        if (el.required && !v) {
          msg = I18N.errRequired || 'Please fill in this field.';
        } else if (v) {
          if (el.type === 'email' && !EMAIL_RE.test(v)) msg = I18N.errEmail || 'Invalid email.';
          else if (el.dataset.validate === 'phone' && !PHONE_RE.test(v.replace(/[\s-]/g, ''))) msg = I18N.errPhone || 'Invalid phone.';
          else if ((el.type === 'url' || el.dataset.validate === 'url') && !/^https:\/\/.+/i.test(v)) msg = I18N.errUrl || 'Must start with https://';
          else if (el.minLength > 0 && v.length < el.minLength) msg = fmt(I18N.errMin || 'At least {n} characters.', { n: el.minLength });
        }
      }

      setFieldError(form, el, msg);
      if (msg) errors.push({ id: el.id, label, msg });
    });

    return errors;
  };

  function wireForm(form) {
    const summary = form.querySelector('.error-summary');
    const summaryList = summary ? summary.querySelector('ul') : null;
    const live = form.querySelector('.form-live');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('input', (e) => {
      const el = e.target;
      if (el && el.getAttribute && el.getAttribute('aria-invalid') === 'true') {
        validateForm(form);
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (live) { live.textContent = ''; live.className = 'form-live'; }

      // Honeypot check: silently fake success for bots
      const hp = form.querySelector('.hp input');
      if (hp && hp.value.trim() !== '') return;

      const errors = validateForm(form);
      if (errors.length) {
        if (summary && summaryList) {
          summaryList.innerHTML = '';
          errors.forEach((err) => {
            const li = document.createElement('li');
            if (err.id) {
              const a = document.createElement('a');
              a.href = `#${err.id}`;
              a.textContent = `${err.label}: ${err.msg}`;
              a.addEventListener('click', (ev) => {
                ev.preventDefault();
                const target = document.getElementById(err.id);
                if (target) target.focus();
              });
              li.appendChild(a);
            } else {
              li.textContent = `${err.label}: ${err.msg}`;
            }
            summaryList.appendChild(li);
          });
          summary.hidden = false;
          summary.focus();
        }
        return;
      }

      if (summary) summary.hidden = true;
      const origText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute('aria-disabled', 'true');
        submitBtn.textContent = I18N.sending || 'Sending…';
      }

      const kind = form.dataset.form;
      const fd = new FormData(form);
      fd.set('form_type', kind);
      fd.set('lang', DATA.lang);

      const vals = {};
      fd.forEach((v, k) => { if (typeof v === 'string') vals[k] = v.trim(); });

      const hasFile = Array.from(form.querySelectorAll('input[type="file"]')).some((i) => i.files && i.files.length > 0);
      let ok = true;
      let isDemo = !DATA.submitUrl;

      if (!isDemo) {
        try {
          const res = await fetch(DATA.submitUrl, {
            method: 'POST',
            headers: hasFile ? undefined : { 'Content-Type': 'application/json' },
            body: hasFile ? fd : JSON.stringify(vals),
          });
          if (!res.ok) ok = false;
        } catch (_) {
          ok = false;
        }
      }

      if (!ok) {
        if (live) {
          live.className = 'form-live form-status form-status--error';
          live.textContent = fmt(I18N.errGeneric || 'Something went wrong. Email {email}.', { email: DATA.email });
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute('aria-disabled');
          submitBtn.textContent = origText;
        }
        return;
      }

      // Render accessible success state
      if (typeof window.plausible === 'function') {
        try { window.plausible('form_submit', { props: { form: kind, demo: String(isDemo) } }); } catch (_) { }
      }

      const box = document.createElement('div');
      box.className = 'form-success stack';
      box.tabIndex = -1;

      if (form.dataset.successText) {
        const p = document.createElement('p');
        p.className = 'mb-0';
        p.innerHTML = `<span aria-hidden="true">✓ </span>`;
        p.appendChild(document.createTextNode(form.dataset.successText));
        box.appendChild(p);
      } else {
        const h = document.createElement('h3');
        h.innerHTML = `<span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>`;
        h.appendChild(document.createTextNode(fmt(form.dataset.successTitle || '', vals)));
        box.appendChild(h);

        const p = document.createElement('p');
        p.textContent = fmt(form.dataset.successBody || '', vals);
        box.appendChild(p);

        if (form.dataset.successNext && form.dataset.successNextHref) {
          const nextP = document.createElement('p');
          const a = document.createElement('a');
          a.href = form.dataset.successNextHref;
          a.textContent = form.dataset.successNext;
          nextP.appendChild(a);
          box.appendChild(nextP);
        }
      }

      if (isDemo) {
        const note = document.createElement('p');
        note.className = 'demo-note mb-0';
        note.textContent = I18N.demo || 'Demo mode: nothing was sent or saved.';
        box.appendChild(note);
      }

      form.replaceWith(box);
      box.focus();
    });
  }
  document.querySelectorAll('form[data-form]').forEach(wireForm);

  /* --------------------------------------------------------- 9. Privacy-friendly analytics */
  const cookieEl = document.getElementById('cookie');
  const loadPlausible = () => {
    if (!DATA.plausibleDomain || !DATA.plausibleSrc) return;
    if (document.querySelector('script[data-care-plausible]')) return;
    const s = document.createElement('script');
    s.defer = true;
    s.dataset.domain = DATA.plausibleDomain;
    s.dataset.carePlausible = '1';
    s.src = DATA.plausibleSrc;
    document.head.appendChild(s);
  };

  const consent = safeStore.get('care-analytics');
  if (consent === 'yes') {
    loadPlausible();
  } else if (consent !== 'no' && cookieEl) {
    cookieEl.hidden = false;
  }

  if (cookieEl) {
    cookieEl.querySelectorAll('[data-consent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const choice = btn.dataset.consent === 'yes' ? 'yes' : 'no';
        safeStore.set('care-analytics', choice);
        cookieEl.hidden = true;
        if (choice === 'yes') loadPlausible();
      });
    });
  }

  document.querySelectorAll('[data-cookie-open]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!cookieEl) return;
      cookieEl.hidden = false;
      const firstBtn = cookieEl.querySelector('button');
      if (firstBtn) firstBtn.focus();
    });
  });

  /* --------------------------------------------------------- 10. Launching-soon promo popup */
  const promoEl = document.getElementById('care-promo-modal');
  if (promoEl) {
    let dismissed = false;
    try { dismissed = sessionStorage.getItem('care-promo-dismissed') === '1'; } catch (_) {}
    const closePromo = () => {
      promoEl.hidden = true;
      try { sessionStorage.setItem('care-promo-dismissed', '1'); } catch (_) {}
    };
    if (!dismissed) {
      setTimeout(() => {
        promoEl.hidden = false;
        const closeBtn = promoEl.querySelector('[data-promo-close]');
        if (closeBtn) closeBtn.focus();
      }, 2000);
    }
    promoEl.querySelectorAll('[data-promo-close], [data-promo-cta]').forEach((el) => {
      el.addEventListener('click', () => {
        try { sessionStorage.setItem('care-promo-dismissed', '1'); } catch (_) {}
        if (!el.hasAttribute('data-promo-cta')) promoEl.hidden = true;
      });
    });
    promoEl.addEventListener('click', (e) => { if (e.target === promoEl) closePromo(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !promoEl.hidden) closePromo(); });
  }
})();
