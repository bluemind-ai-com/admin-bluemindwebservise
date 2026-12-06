const shell = document.querySelector('.shell');
const navigation = document.querySelector('#navigation');
const content = document.querySelector('#content');
const menu = document.querySelector('#menu-toggle');

const views = {
  websites: { title: 'My websites', description: 'Your websites and their project details.', empty: 'No websites to show yet.' },
  content: { title: 'Content', description: 'Website content and updates.', empty: 'No content to show yet.' },
  files: { title: 'Files', description: 'Files associated with your websites.', empty: 'No files to show yet.' },
  messages: { title: 'Messages', description: 'Conversations about your projects.', empty: 'No messages to show yet.' },
  settings: { title: 'Settings', description: 'Your workspace preferences.', empty: 'No settings are available yet.' }
};

function render(view) {
  const active = view === 'overview' || views[view] ? view : 'overview';
  for (const button of navigation.querySelectorAll('button')) {
    if (button.dataset.view === active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
  if (active === 'overview') {
    content.innerHTML = `<p class="eyebrow">YOUR WORKSPACE</p><h1>Overview</h1><p class="subtitle">A place for your websites and projects.</p>
      <div class="summary"><article class="metric"><span>Websites</span><strong>—</strong></article><article class="metric"><span>Updates</span><strong>—</strong></article><article class="metric"><span>Messages</span><strong>—</strong></article></div>
      <section class="section"><div class="section-heading"><h2>My websites</h2><button class="text-button" type="button" data-open-view="websites">View all →</button></div><div class="empty"><strong>No websites to show yet</strong>Your websites will appear here.</div></section>
      <section class="section"><div class="section-heading"><h2>Recent activity</h2></div><div class="empty">No activity to show yet.</div></section><p class="notice">Preview · No account data is connected.</p>`;
  } else {
    const item = views[active];
    content.innerHTML = `<p class="eyebrow">CLIENT WORKSPACE</p><h1>${item.title}</h1><p class="subtitle">${item.description}</p><div class="view-panel"><div class="empty"><strong>${item.empty}</strong></div></div><p class="notice">Preview · No account data is connected.</p>`;
  }
  shell.dataset.open = 'false'; menu.setAttribute('aria-expanded', 'false');
}
navigation.addEventListener('click', event => { const button = event.target.closest('button[data-view]'); if (button) { history.replaceState(null, '', `#${button.dataset.view}`); render(button.dataset.view); } });
content.addEventListener('click', event => { const button = event.target.closest('button[data-open-view]'); if (button) { history.replaceState(null, '', `#${button.dataset.openView}`); render(button.dataset.openView); } });
menu.addEventListener('click', () => { const open = shell.dataset.open !== 'true'; shell.dataset.open = String(open); menu.setAttribute('aria-expanded', String(open)); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && shell.dataset.open === 'true') { shell.dataset.open = 'false'; menu.setAttribute('aria-expanded', 'false'); menu.focus(); } });
window.addEventListener('hashchange', () => render(location.hash.slice(1)));
render(location.hash.slice(1));
