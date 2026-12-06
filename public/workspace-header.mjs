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
    'Company & Plans': ['About BlueMind', 'Pricing & Plans'],
  },
};
const slug = value => value.toLowerCase().replaceAll('&', 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const previousSections = { 'API Reference': 'Developers', 'Developer Documentation': 'Developers', 'Integrations & Webhooks': 'Developers', 'Pricing & Plans': 'Pricing' };
const pathFor = (section, label) => `/explore/${slug(previousSections[label] || section)}/${slug(label)}`;
const allPages = Object.entries(menu).flatMap(([section, groups]) => Object.values(groups).flat().map(label => ({ label, path: pathFor(section, label) })));
const globe = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.5 4 5.7 4 9s-1 6.5-4 9c-3-2.5-4-5.7-4-9s1-6.5 4-9Z"/></svg>';
const chevron = '<svg class="chevron" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></svg>';
const menuIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M4 8h16M4 16h16"/></svg>';
const closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="m6 6 12 12M18 6 6 18"/></svg>';

class WorkspaceHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<div class="site-shell"><div class="site-bar"><a class="site-brand" href="/" aria-label="BlueMind Workspace home"><img src="/images/brand/bluemind-geometric-logo.png" alt=""><span>BlueMind <small>Workspace</small></span></a><nav class="site-nav" aria-label="Main navigation">${Object.keys(menu).map(name => `<button class="top-button" type="button" data-section="${name}" aria-expanded="false" aria-controls="workspace-menu">${name}${chevron}</button>`).join('')}</nav><div class="site-actions"><a class="sign-in" href="/login?lang=en">Sign in</a><button type="button" class="icon-button" aria-label="Language" aria-expanded="false" aria-controls="workspace-languages">${globe}<span class="language-label">English</span></button><button type="button" class="mobile-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="workspace-menu">${menuIcon}</button></div></div><div class="language-menu" id="workspace-languages" hidden><button type="button" data-lang="en">English</button><button type="button" data-lang="sv">Svenska</button><button type="button" data-lang="ar">العربية</button></div><div class="site-panel" id="workspace-menu" aria-hidden="true"><div class="panel-content"></div></div></div>`;
    this.shell = this.querySelector('.site-shell');
    this.panel = this.querySelector('.site-panel');
    this.content = this.querySelector('.panel-content');
    this.toggle = this.querySelector('.mobile-toggle');
    this.langButton = this.querySelector('.icon-button');
    this.languages = this.querySelector('.language-menu');
    this.backdrop = document.createElement('div'); this.backdrop.className = 'site-backdrop'; this.backdrop.setAttribute('aria-hidden', 'true'); this.after(this.backdrop);
    this.media = matchMedia('(max-width: 1023px)');
    this.buttons = [...this.querySelectorAll('.top-button')];
    this.buttons.forEach(button => {
      button.addEventListener('mouseenter', () => { if (!this.media.matches) this.open(button.dataset.section); });
      button.addEventListener('click', () => this.active === button.dataset.section ? this.close() : this.open(button.dataset.section));
      button.addEventListener('keydown', event => { if (event.key === 'ArrowDown') { event.preventDefault(); this.open(button.dataset.section); this.content.querySelector('a')?.focus(); } });
    });
    this.toggle.addEventListener('click', () => this.active ? this.close() : this.open('mobile'));
    this.shell.addEventListener('mouseleave', () => { if (!this.media.matches) this.close(); });
    this.backdrop.addEventListener('click', () => this.close());
    this.onKey = event => { if (event.key === 'Escape') { if (!this.languages.hidden) { this.languages.hidden = true; this.langButton.setAttribute('aria-expanded', 'false'); this.langButton.focus(); } else if (this.active) { const focus = this.media.matches ? this.toggle : this.buttons.find(button => button.dataset.section === this.active); this.close(); focus?.focus(); } } };
    document.addEventListener('keydown', this.onKey);
    this.langButton.addEventListener('click', () => { const opened = this.languages.hidden; this.close(); this.languages.hidden = !opened; this.langButton.setAttribute('aria-expanded', String(opened)); });
    const updateLanguage = language => { this.querySelector('.sign-in').href = `/login?lang=${language}`; this.querySelector('.language-label').textContent = ({ en: 'English', sv: 'Svenska', ar: 'العربية' })[language] || 'English'; };
    this.languages.addEventListener('click', event => { const button = event.target.closest('[data-lang]'); if (!button) return; localStorage.setItem('workspace-language', button.dataset.lang); updateLanguage(button.dataset.lang); this.languages.hidden = true; this.langButton.setAttribute('aria-expanded', 'false'); this.langButton.focus(); });
    updateLanguage(localStorage.getItem('workspace-language') || 'en');
    this.onOutside = event => { if (!this.contains(event.target)) { this.close(); this.languages.hidden = true; this.langButton.setAttribute('aria-expanded', 'false'); } };
    document.addEventListener('pointerdown', this.onOutside);
    this.onResize = () => this.close(); this.media.addEventListener('change', this.onResize);
  }
  groups(section) { return Object.entries(menu[section]).map(([heading, labels]) => `<div class="panel-group"><h2>${heading}</h2><div class="panel-links">${labels.map(label => `<a href="${pathFor(section, label)}">${label}</a>`).join('')}</div></div>`).join(''); }
  open(section) {
    const previousSection = this.active;
    this.active = section;
    this.content.dataset.columns = section === 'Solutions' ? '2' : '3';
    this.languages.hidden = true; this.langButton.setAttribute('aria-expanded', 'false');
    this.content.innerHTML = section === 'mobile' ? Object.keys(menu).map(name => `<div class="mobile-section"><button type="button" aria-expanded="false">${name}<span aria-hidden="true">+</span></button><div class="mobile-groups" hidden>${this.groups(name)}</div></div>`).join('') : this.groups(section);
    if (section !== 'mobile' && previousSection && previousSection !== section && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const direction = Object.keys(menu).indexOf(section) > Object.keys(menu).indexOf(previousSection) ? 1 : -1;
      this.content.getAnimations().forEach(animation => animation.cancel());
      this.content.animate([{ opacity: 0, transform: `translateX(${direction * 20}px)` }, { opacity: 1, transform: 'translateX(0)' }], { duration: 200, easing: 'ease-out' });
    }
    this.content.querySelectorAll('.mobile-section > button').forEach(button => button.addEventListener('click', () => { const groups = button.nextElementSibling; const open = groups.hidden; this.content.querySelectorAll('.mobile-groups').forEach(item => { item.hidden = true; item.previousElementSibling.setAttribute('aria-expanded', 'false'); }); groups.hidden = !open; button.setAttribute('aria-expanded', String(open)); }));
    this.buttons.forEach(button => button.setAttribute('aria-expanded', String(button.dataset.section === section)));
    this.panel.classList.add('open'); this.panel.setAttribute('aria-hidden', 'false'); this.shell.classList.add('is-open'); this.backdrop.classList.add('open');
    this.toggle.setAttribute('aria-expanded', String(section === 'mobile')); this.toggle.setAttribute('aria-label', section === 'mobile' ? 'Close menu' : 'Open menu'); this.toggle.innerHTML = section === 'mobile' ? closeIcon : menuIcon;
  }
  close() { this.active = null; this.panel.classList.remove('open'); this.panel.style.height = ''; this.panel.setAttribute('aria-hidden', 'true'); this.shell.classList.remove('is-open'); this.backdrop.classList.remove('open'); this.buttons.forEach(button => button.setAttribute('aria-expanded', 'false')); this.toggle.setAttribute('aria-expanded', 'false'); this.toggle.setAttribute('aria-label', 'Open menu'); this.toggle.innerHTML = menuIcon; }
  disconnectedCallback() { document.removeEventListener('keydown', this.onKey); document.removeEventListener('pointerdown', this.onOutside); this.media.removeEventListener('change', this.onResize); this.backdrop.remove(); }
}
customElements.define('workspace-header', WorkspaceHeader);
const title = document.querySelector('#page-title');
if (title) { const page = allPages.find(item => item.path === location.pathname.replace(/\/$/, '')); title.textContent = page?.label || 'Page not found'; document.title = `${title.textContent} | BlueMind Workspace`; }
