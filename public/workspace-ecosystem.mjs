const icons = {
  ai: '<path d="M12 3 14 9l6 3-6 2-2 7-2-7-6-2 6-3zM20 3v3M21.5 4.5h-3"/>',
  pay: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 14h2"/>',
  connect: '<path d="M16 10a2 2 0 0 1-2 2H7l-4 3V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2zM19 8h1a2 2 0 0 1 2 2v10l-4-3h-7a2 2 0 0 1-2-2"/>',
  meet: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
  vault: '<path d="M12 22c5-2 8-5 8-9V6c-3 0-6-2-8-3-2 1-5 3-8 3v7c0 4 3 7 8 9zM9 12l2 2 4-4"/>',
  marketing: '<path d="M11 6c4 0 7-1 10-3v14c-3-2-6-3-10-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 14l2 7h3l-1-7"/>',
  studio: '<path d="M12 22a10 10 0 1 1 10-10 4 4 0 0 1-4 4h-3a2 2 0 0 0-1.6 3.2l.2.3A1.5 1.5 0 0 1 12 22zM7 12h.01M9 7h.01M14 6h.01M18 10h.01"/>',
  agent: '<path d="M12 8V4H8M2 14h2M20 14h2M9 13v2M15 13v2"/><rect x="4" y="8" width="16" height="12" rx="2"/>',
  drive: '<path d="M3 5a2 2 0 0 1 2-2h4l3 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01"/>',
};

const products = [
  ['Connect', 'Bring your employees and business conversations together in one connected communication platform.', ['Private conversations', 'Team messaging', 'Group conversations', 'Voice and video meetings', 'File sharing'], '/explore/products/bluemind-connect', 'left', 1],
  ['AI', 'Your intelligent business assistant, designed to help you understand your business, develop ideas and make informed decisions.', ['Intelligent conversations', 'Business analysis', 'Content creation', 'Business planning', 'Decision support'], '/explore/products/about-bluemind-ai', 'right', 1],
  ['Meet', 'Connect with your team through intelligent meetings, video calls and real-time collaboration powered by BlueMind AI.', ['Video & voice calls', 'Team meetings', 'Screen sharing', 'AI meeting assistant', 'Live translation', 'Meeting summaries', 'Meeting scheduling'], '/explore/products/bluemind-meet', 'left', 2],
  ['Agent', 'A digital assistant designed to carry out business tasks on your behalf and help manage your daily operations.', ['Task execution', 'Automated workflows', 'Report preparation', 'Business reminders', 'Voice interaction'], '/explore/products/bluemind-agent', 'right', 2],
  ['Calendar', 'Organise your company’s schedules, meetings and daily activities in one shared calendar.', ['Meeting scheduling', 'Employee schedules', 'Business appointments', 'Event management', 'Reminders'], '/explore/products/bluemind-calendar', 'left', 3],
  ['Pay', 'Manage your online payments, invoices and recurring subscriptions from one connected platform.', ['Online payments', 'Invoice management', 'Recurring subscriptions', 'Transaction history', 'Revenue tracking'], '/explore/products/about-bluemind-pay', 'right', 3],
  ['Drive', 'A central space to organise, store and share your company’s files and documents.', ['File storage', 'Document management', 'Folder organisation', 'Team file sharing', 'Access permissions'], '/explore/products/bluemind-drive', 'left', 4],
  ['Marketing', 'Plan your marketing activities, organise campaigns and develop your company’s digital presence.', ['Marketing plans', 'Campaign management', 'Social media planning', 'Advertising budgets', 'Marketing analytics'], '/explore/products/bluemind-marketing', 'right', 4],
  ['Vault', 'A private digital vault designed to protect and organise your company’s sensitive information.', ['Password management', 'Account credentials', 'API keys', 'Confidential information', 'Controlled team access'], '/explore/products/bluemind-vault', 'left', 5],
  ['Studio', 'Create and edit visual content for your business within a dedicated creative workspace.', ['Image design', 'Video editing', 'Advertising content', 'Creative templates', 'AI-powered content creation'], '/explore/products/bluemind-studio', 'right', 5],
];

const map = document.querySelector('#ecosystem-map');
if (map) {
  const lines = map.querySelector('.ecosystem-lines');
  const center = map.querySelector('.ecosystem-center');
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = '<linearGradient id="ecosystem-energy-tail" x1="0%" x2="100%"><stop offset="0%" stop-color="#0e4082" stop-opacity="0"/><stop offset="100%" stop-color="#0e4082" stop-opacity="1"/></linearGradient>';
  lines.append(defs);
  const slots = products.map(([name, description, features, href, side, row], index) => {
    const slot = document.createElement('div');
    slot.className = `ecosystem-slot ${side}`;
    slot.style.setProperty('--offset', '0px');
    slot.dataset.desktopRow = String(row);
    slot.dataset.mobileRow = String(row <= 2 ? row : row + 1);
    slot.innerHTML = `<article class="ecosystem-card"><button class="ecosystem-trigger" type="button" aria-expanded="false" aria-controls="ecosystem-details-${index}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[name.toLowerCase()]}</svg><span>BlueMind ${name}</span></button><div class="ecosystem-details" id="ecosystem-details-${index}" inert><div><div class="ecosystem-copy"><p>${description}</p><span class="ecosystem-planned">Planned features</span><ul>${features.map(feature => `<li>${feature}</li>`).join('')}</ul></div><a href="${href}">Learn more <span aria-hidden="true">&#8599;</span></a></div></div></article>`;
    map.append(slot);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    pulse.classList.add('energy-pulse');
    pulse.innerHTML = '<path class="energy-tail" d="M -19 -1 L 0 -3 L 0 3 L -19 1 Z"/><circle cx="0" cy="0" r="3"/>';
    const motion = document.createElementNS('http://www.w3.org/2000/svg', 'animateMotion');
    motion.setAttribute('repeatCount', 'indefinite'); motion.setAttribute('rotate', 'auto');
    motion.setAttribute('calcMode', 'linear');
    pulse.append(motion);
    lines.append(line, pulse);
    return { slot, line, motion, card: slot.querySelector('.ecosystem-card'), trigger: slot.querySelector('button'), details: slot.querySelector('.ecosystem-details') };
  });
  let active = null;
  let pointerType = '';
  let suppressFocus = false;
  const activate = item => {
    active = item;
    slots.forEach(entry => {
      const selected = entry === item;
      entry.card.classList.toggle('active', selected);
      entry.line.classList.toggle('active', selected);
      entry.trigger.setAttribute('aria-expanded', String(selected));
      entry.details.inert = !selected;
    });
  };
  slots.forEach(item => {
    item.slot.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') activate(item); });
    item.slot.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse' && !item.slot.contains(document.activeElement)) activate(null); });
    item.trigger.addEventListener('pointerdown', event => { pointerType = event.pointerType; });
    item.trigger.addEventListener('click', event => activate(event.detail && pointerType === 'mouse' ? item : active === item ? null : item));
    item.trigger.addEventListener('focus', () => { if (!suppressFocus && document.documentElement.dataset.inputModality !== 'pointer' && item.trigger.matches(':focus-visible')) activate(item); });
    item.slot.addEventListener('focusout', event => { if (!item.slot.contains(event.relatedTarget) && !item.slot.matches(':hover')) activate(null); });
  });
  document.addEventListener('pointerdown', event => { if (!map.contains(event.target)) activate(null); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && active) { const trigger = active.trigger; activate(null); suppressFocus = true; trigger.focus(); suppressFocus = false; } });
  const layout = () => {
    const mobile = matchMedia('(max-width: 900px)').matches;
    slots.forEach(item => { item.slot.style.gridRow = mobile ? item.slot.dataset.mobileRow : item.slot.dataset.desktopRow; });
    const base = map.getBoundingClientRect(), hub = center.getBoundingClientRect();
    lines.setAttribute('viewBox', `0 0 ${base.width} ${base.height}`);
    const setPath = (item, path) => {
      if (item.line.getAttribute('d') === path) return;
      item.line.setAttribute('d', path);
      item.motion.setAttribute('path', path);
      item.motion.setAttribute('dur', `${Math.max(item.line.getTotalLength() / 100, 0.1)}s`);
    };
    slots.forEach(item => {
      const rect = item.slot.getBoundingClientRect(), trigger = item.trigger.getBoundingClientRect();
      const hx = hub.left + hub.width / 2 - base.left, hy = hub.top + hub.height / 2 - base.top;
      const side = item.slot.classList.contains('left') ? -1 : 1;
      if (mobile) {
        const direction = trigger.top < hub.top ? -1 : 1;
        const row = Number(item.slot.dataset.mobileRow);
        const spread = row === 1 || row === 6 ? 0.31 : row === 2 || row === 5 ? 0.22 : 0.12;
        const startX = hx + side * hub.width * spread;
        const startY = hy + direction * hub.height * Math.sqrt(0.25 - spread * spread);
        const endX = rect.left + rect.width / 2 - base.left;
        const endY = (direction < 0 ? trigger.bottom : trigger.top) - base.top;
        const bend = (endY - startY) * 0.45;
        const path = `M ${startX} ${startY} C ${startX} ${startY + bend}, ${endX} ${endY - bend}, ${endX} ${endY}`;
        setPath(item, path);
        return;
      }
      const vertical = (Number(item.slot.dataset.desktopRow) - 3) * 0.18;
      const startX = hx + side * hub.width * Math.sqrt(0.25 - vertical * vertical);
      const startY = hy + hub.height * vertical;
      const endX = (side < 0 ? rect.right : rect.left) - base.left;
      const endY = trigger.top + trigger.height / 2 - base.top;
      const bend = (endX - startX) * 0.45;
      const path = `M ${startX} ${startY} C ${startX + bend} ${startY}, ${endX - bend} ${endY}, ${endX} ${endY}`;
      setPath(item, path);
    });
  };
  new ResizeObserver(layout).observe(map);
  window.addEventListener('resize', layout);
  layout();
  map.classList.add('energy-running');
}
