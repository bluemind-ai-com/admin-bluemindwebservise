import { languages } from './workspace-languages.mjs';

const menu = {
  Products: {
    'BlueMind Workspace': ['About Workspace', 'Website Management', 'Products & Orders', 'Business Planning', 'Team Management', 'Team Communication', 'Analytics', 'Advertising'],
    'BlueMind AI': ['About BlueMind AI', 'AI Assistant', 'AI for Business'],
    'BlueMind Pay': ['About BlueMind Pay', 'Online Payments', 'Invoices', 'Subscriptions'],
  },
  Solutions: {
    'Business Solutions': ['Restaurants', 'E-commerce & Retail', 'Business & Enterprise'],
    Developers: ['API Reference', 'Developer Documentation', 'Integrations & Webhooks'],
  },
  Resources: {
    Support: ['Help Center', 'FAQ'],
    Security: ['Security', 'Data Protection'],
    'Company & Plans': ['About BlueMind'],
  },
};
const slug = value => value.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const previousSections = { 'API Reference': 'Developers', 'Developer Documentation': 'Developers', 'Integrations & Webhooks': 'Developers', 'Pricing & Plans': 'Pricing' };
const pathFor = (section, label) => `/explore/${slug(previousSections[label] || section)}/${slug(label)}`;
const allPages = Object.entries(menu).flatMap(([section, groups]) => Object.values(groups).flat().map(label => ({ label, path: pathFor(section, label) })));
allPages.push({ label: 'Pricing & Plans', path: pathFor('Pricing', 'Pricing & Plans') });
['Connect', 'Vault', 'Marketing', 'Studio', 'Agent', 'Drive', 'Calendar', 'Meet'].forEach(name => allPages.push({ label: `BlueMind ${name}`, path: `/explore/products/bluemind-${name.toLowerCase()}` }));
const globe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.5 4 5.7 4 9s-1 6.5-4 9c-3-2.5-4-5.7-4-9s1-6.5 4-9Z"/></svg>';
const chevron = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></svg>';
const menuIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M4 8h16M4 16h16"/></svg>';
const closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="m6 6 12 12M18 6 6 18"/></svg>';

class WorkspaceHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<div class="site-shell"><div class="site-bar"><a class="site-brand" href="/" aria-label="BlueMind Workspace home"><img src="/images/brand/bluemind-geometric-logo.png" alt=""><span>BlueMind <small>Workspace</small></span></a><nav class="site-nav" aria-label="Main navigation">${Object.keys(menu).map(name => `<button class="top-button" type="button" data-section="${name}" aria-expanded="false" aria-controls="workspace-menu">${name}${chevron}</button>`).join('')}<a class="top-button pricing-link" href="${pathFor('Pricing', 'Pricing & Plans')}">Pricing</a></nav><div class="site-actions"><a class="sign-in" href="/login?lang=en">Sign in</a><button type="button" class="icon-button" aria-label="Language" aria-expanded="false" aria-controls="workspace-languages">${globe}<span class="language-label">English</span></button><button type="button" class="mobile-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="workspace-menu">${menuIcon}</button></div></div><div class="language-menu" id="workspace-languages" hidden></div><div class="site-panel" id="workspace-menu" aria-hidden="true"><div class="panel-content"></div></div></div>`;
    this.shell = this.querySelector('.site-shell');
    this.panel = this.querySelector('.site-panel');
    this.content = this.querySelector('.panel-content');
    this.toggle = this.querySelector('.mobile-toggle');
    this.langButton = this.querySelector('.icon-button');
    this.languages = this.querySelector('.language-menu');
    this.languages.innerHTML = `<div class="language-heading"><h2>Select your language</h2><div class="language-search-control"><div class="language-search-wrap" id="workspace-language-search" aria-hidden="true"><input type="search" placeholder="Search" aria-label="Search languages" autocomplete="off" disabled></div><button class="language-search-toggle" type="button" aria-label="Open language search" aria-expanded="false" aria-controls="workspace-language-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m16 16 4 4"/></svg></button></div></div><div class="language-list" role="listbox" aria-label="Language preference; site translations are not yet available"></div><p class="language-empty" hidden>No languages found.</p>`;
    this.languageList = this.querySelector('.language-list');
    this.languageSearch = this.querySelector('.language-search-wrap input');
    this.searchControl = this.querySelector('.language-search-control');
    this.searchToggle = this.querySelector('.language-search-toggle');
    this.searchWrap = this.querySelector('.language-search-wrap');
    this.backdrop = document.createElement('div'); this.backdrop.className = 'site-backdrop'; this.backdrop.setAttribute('aria-hidden', 'true'); this.after(this.backdrop);
    this.media = matchMedia('(max-width: 1023px)');
    this.buttons = [...this.querySelectorAll('button.top-button')];
    this.buttons.forEach(button => {
      button.addEventListener('mouseenter', () => { if (!this.media.matches) this.open(button.dataset.section); });
      button.addEventListener('click', event => { if (this.active === button.dataset.section) { if (event.detail === 0) this.close(); } else this.open(button.dataset.section); });
      button.addEventListener('keydown', event => { if (event.key === 'ArrowDown') { event.preventDefault(); this.open(button.dataset.section); setTimeout(() => { if (this.active === button.dataset.section) this.content.querySelector('a')?.focus(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220); } });
    });
    this.toggle.addEventListener('click', () => this.active ? this.close() : this.open('mobile'));
    this.onPointerMove = event => {
      if (this.media.matches || event.pointerType !== 'mouse') return;
      const nav = this.querySelector('.site-nav').getBoundingClientRect();
      const panel = this.panel.getBoundingClientRect();
      const inNav = this.buttons.some(button => { const r = button.getBoundingClientRect(); return event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom; });
      const inPanel = event.clientX >= panel.left && event.clientX <= panel.right && event.clientY >= panel.top && event.clientY <= panel.bottom;
      const lastButton = this.buttons[this.buttons.length - 1].getBoundingClientRect();
      const inCorridor = event.clientX >= nav.left && event.clientX <= lastButton.right && event.clientY > nav.bottom && event.clientY < panel.top;
      if (this.active && !inNav && !inPanel && !inCorridor) this.close();
      if (this.languageOpen) {
        const trigger = this.langButton.getBoundingClientRect(), language = this.languages.getBoundingClientRect();
        const inTrigger = event.clientX >= trigger.left && event.clientX <= trigger.right && event.clientY >= trigger.top && event.clientY <= trigger.bottom;
        const inLanguage = event.clientX >= language.left && event.clientX <= language.right && event.clientY >= language.top && event.clientY <= language.bottom;
        const inGap = event.clientX >= trigger.left && event.clientX <= trigger.right && event.clientY > trigger.bottom && event.clientY < language.top;
        if (!inTrigger && !inLanguage && !inGap) this.closeLanguages();
      }
    };
    document.addEventListener('pointermove', this.onPointerMove);
    this.backdrop.addEventListener('click', () => this.close());
    this.onKey = event => { if (event.key === 'Escape') { if (!this.languages.hidden && !this.languageSearch.disabled) { this.setSearchOpen(false); this.searchToggle.focus(); } else if (!this.languages.hidden) { this.closeLanguages(); this.langButton.focus(); } else if (this.active) { const focus = this.media.matches ? this.toggle : this.buttons.find(button => button.dataset.section === this.active); this.close(); focus?.focus(); } } };
    document.addEventListener('keydown', this.onKey);
    this.selectedLanguage = languages.find(item => item.code === localStorage.getItem('workspace-language'))?.code || 'en';
    this.updateLanguage(); this.renderLanguages();
    this.langButton.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) this.openLanguages(); });
    this.langButton.addEventListener('click', () => { if (!this.languageOpen) this.openLanguages(true); else if (matchMedia('(hover: hover)').matches) this.searchToggle.focus({ preventScroll: true }); else this.closeLanguages(); });
    this.searchToggle.addEventListener('click', () => this.setSearchOpen(this.languageSearch.disabled));
    this.languageSearch.addEventListener('input', () => this.renderLanguages());
    this.languageSearch.addEventListener('keydown', event => { if (event.key === 'ArrowDown') { event.preventDefault(); this.languageList.querySelector('[role=option]')?.focus(); } });
    this.languageList.addEventListener('keydown', event => { if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return; const buttons = [...this.languageList.querySelectorAll('[role=option]')]; const index = buttons.indexOf(document.activeElement); if (index < 0) return; event.preventDefault(); buttons[(index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length]?.focus(); });
    this.languageList.addEventListener('click', event => { const button = event.target.closest('[data-lang]'); if (!button) return; this.selectedLanguage = button.dataset.lang; localStorage.setItem('workspace-language', this.selectedLanguage); this.updateLanguage(); this.renderLanguages(); this.closeLanguages(); this.langButton.focus(); });
    this.onOutside = event => { if (!this.contains(event.target)) { this.close(); this.closeLanguages(); } };
    document.addEventListener('pointerdown', this.onOutside);
    this.onResize = () => { this.close(); this.closeLanguages(); }; this.media.addEventListener('change', this.onResize);
  }
  updateLanguage() { const selected = languages.find(item => item.code === this.selectedLanguage); this.querySelector('.language-label').textContent = selected.name; this.querySelector('.sign-in').href = `/login?lang=${['en', 'sv', 'ar'].includes(selected.code) ? selected.code : 'en'}`; }
  renderLanguages() { const query = this.languageSearch.value.trim().toLocaleLowerCase(); const results = languages.filter(item => `${item.name} ${item.code}`.toLocaleLowerCase().includes(query)); this.languageList.replaceChildren(...results.map(item => { const button = document.createElement('button'); button.type = 'button'; button.dataset.lang = item.code; button.lang = item.code; button.setAttribute('role', 'option'); button.setAttribute('aria-selected', String(item.code === this.selectedLanguage)); const label = document.createElement('span'); label.dir = item.direction; label.textContent = item.name; button.append(label); if (item.code === this.selectedLanguage) { const mark = document.createElement('span'); mark.textContent = '✓'; mark.setAttribute('aria-hidden', 'true'); button.append(mark); } return button; })); this.querySelector('.language-empty').hidden = results.length > 0; }
  setSearchOpen(open) { this.searchControl.classList.toggle('open', open); this.searchWrap.setAttribute('aria-hidden', String(!open)); this.searchToggle.setAttribute('aria-expanded', String(open)); this.searchToggle.setAttribute('aria-label', open ? 'Close language search' : 'Open language search'); this.searchToggle.innerHTML = open ? closeIcon : '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m16 16 4 4"/></svg>'; this.languageSearch.disabled = !open; if (open) this.languageSearch.focus({ preventScroll: true }); else { this.languageSearch.value = ''; this.renderLanguages(); } }
  openLanguages(focus = false) { this.close(); clearTimeout(this.languageTimer); clearTimeout(this.settleTimer); this.languageOpen = true; this.languages.hidden = false; this.languages.inert = false; this.shell.classList.add('is-open'); this.langButton.setAttribute('aria-expanded', 'true'); requestAnimationFrame(() => { if (this.languageOpen) this.languages.classList.add('open'); }); if (focus) this.searchToggle.focus({ preventScroll: true }); }
  closeLanguages() { if (!this.languageOpen) return; this.languageOpen = false; this.languages.inert = true; this.languages.classList.remove('open'); this.langButton.setAttribute('aria-expanded', 'false'); clearTimeout(this.languageTimer); const finish = () => { if (this.languageOpen) return; this.languages.hidden = true; if (!this.languageSearch.disabled) this.setSearchOpen(false); if (!this.active) this.shell.classList.remove('is-open'); }; if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish(); else this.languageTimer = setTimeout(finish, 200); }
  groups(section) { return Object.entries(menu[section]).map(([heading, labels]) => `<div class="panel-group"><h2>${heading}</h2><div class="panel-links">${labels.map(label => `<a href="${pathFor(section, label)}"><span class="menu-label">${label}</span></a>`).join('')}</div></div>`).join(''); }
  open(section) {
    const previousSection = this.active;
    clearTimeout(this.settleTimer);
    this.active = section;
    this.content.dataset.columns = section === 'Solutions' ? '2' : '3';
    this.closeLanguages();
    this.content.innerHTML = section === 'mobile' ? Object.keys(menu).map(name => `<div class="mobile-section"><button type="button" aria-expanded="false"><span class="menu-label">${name}</span><span aria-hidden="true">+</span></button><div class="mobile-groups" hidden>${this.groups(name)}</div></div>`).join('') + `<a class="mobile-pricing" href="${pathFor('Pricing', 'Pricing & Plans')}"><span class="menu-label">Pricing</span></a>` : this.groups(section);
    if (section !== 'mobile' && previousSection && previousSection !== section && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const direction = Object.keys(menu).indexOf(section) > Object.keys(menu).indexOf(previousSection) ? 1 : -1;
      this.content.getAnimations().forEach(animation => animation.cancel());
      this.content.animate([{ opacity: 0, transform: `translateX(${direction * 20}px)` }, { opacity: 1, transform: 'translateX(0)' }], { duration: 200, easing: 'ease-out' });
    }
    this.content.querySelectorAll('.mobile-section > button').forEach(button => button.addEventListener('click', () => { const groups = button.nextElementSibling; const open = groups.hidden; this.content.querySelectorAll('.mobile-groups').forEach(item => { item.hidden = true; item.previousElementSibling.setAttribute('aria-expanded', 'false'); }); groups.hidden = !open; button.setAttribute('aria-expanded', String(open)); }));
    this.buttons.forEach(button => button.setAttribute('aria-expanded', String(button.dataset.section === section)));
    this.panel.setAttribute('aria-hidden', 'false'); this.shell.classList.add('is-open'); this.backdrop.classList.add('open');
    this.panel.classList.add('open');
    this.toggle.setAttribute('aria-expanded', String(section === 'mobile')); this.toggle.setAttribute('aria-label', section === 'mobile' ? 'Close menu' : 'Open menu'); this.toggle.innerHTML = section === 'mobile' ? closeIcon : menuIcon;
  }
  close() { clearTimeout(this.settleTimer); const wasOpen = Boolean(this.active); this.active = null; this.panel.classList.remove('open'); this.panel.style.height = ''; this.panel.setAttribute('aria-hidden', 'true'); this.backdrop.classList.remove('open'); this.buttons.forEach(button => button.setAttribute('aria-expanded', 'false')); this.toggle.setAttribute('aria-expanded', 'false'); this.toggle.setAttribute('aria-label', 'Open menu'); this.toggle.innerHTML = menuIcon; const finish = () => { if (!this.active && !this.languageOpen && this.languages.hidden) this.shell.classList.remove('is-open'); }; if (wasOpen && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.settleTimer = setTimeout(finish, 200); else finish(); }
  disconnectedCallback() { clearTimeout(this.settleTimer); clearTimeout(this.languageTimer); document.removeEventListener('keydown', this.onKey); document.removeEventListener('pointerdown', this.onOutside); document.removeEventListener('pointermove', this.onPointerMove); this.media.removeEventListener('change', this.onResize); this.backdrop.remove(); }
}
customElements.define('workspace-header', WorkspaceHeader);
const title = document.querySelector('#page-title');
if (title) { const page = allPages.find(item => item.path === location.pathname.replace(/\/$/, '')); title.textContent = page?.label || 'Page not found'; document.title = `${title.textContent} | BlueMind Workspace`; }
