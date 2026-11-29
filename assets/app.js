import { apiOrigin } from './config.js';

const NS = 'http://www.w3.org/2000/svg';
const icons = {
  check: 'M5 12l4 4L19 6', list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  star: 'm12 3 2.7 5.7 6.3.8-4.6 4.5 1 6.3-5.4-3-5.4 3 1-6.3L3 9.5l6.3-.8L12 3Z',
  sidequests: 'M6 21V4m0 0c5-4 8 4 14 0v11c-6 4-9-4-14 0',
  sparkles: 'M12 2.8 14.2 9l6.3 2.5-6.3 2.4L12 20l-2.5-6.1L3 11.5 9.5 9 12 2.8ZM20 2v5m-2.5-2.5h5M5 17v5m-2.5-2.5h5',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2.3 5.7L8 16l2.3-5.7L16 8Z',
  pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  plus: 'M12 5v14M5 12h14',
  eye: 'M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  eyeOff: 'M3 3l18 18M10 6a11 11 0 0 1 2-.5c6.5 0 10 6.5 10 6.5a16 16 0 0 1-3 3.5m-3 2.1a10 10 0 0 1-4 1C5.5 18.6 2 12 2 12a15 15 0 0 1 4-4.5',
  signOut: 'M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m0-8h11m-4-4 4 4-4 4',
  sync: 'M20 7v5h-5M4 17v-5h5m-4.3 0a7 7 0 0 1 11.8-5.1L20 10m-16 4 3.6 3.1A7 7 0 0 0 19.3 12',
  warning: 'M12 9v4m0 4h.01M10.2 4.8 2.7 18A2 2 0 0 0 4.5 21h15a2 2 0 0 0 1.8-3l-7.5-13.2a2 2 0 0 0-3.6 0Z',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-16v6l3 2',
  chevron: 'm7 10 5 5 5-5', back: 'm14 6-6 6 6 6',
  book: 'M4 5h6a2 2 0 0 1 2 2v14a3 3 0 0 0-3-3H4V5Zm16 0h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 3-3h5V5Z',
  key: 'M15 13a5 5 0 1 0-4-2l-7 7v3h3v-3h3v-3l2-2c1 .4 2 .4 3 0Z',
  close: 'm6 6 12 12M18 6 6 18',
  more: 'M5 12h.01m7-.01h.01m7 0h.01',
  link: 'M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
  shirt: 'm8 4-5 3 2 5 3-1v9h8v-9l3 1 2-5-5-3c-1 3-7 3-8 0Z',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-5a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5h.01',
};

const ui = Object.fromEntries([
  'screen', 'navigation', 'menu', 'menu-toggle', 'toast',
].map(id => [id, document.getElementById(id)]));

const nav = [
  { id: 'lijst', label: 'Todo', icon: 'list' },
  { id: 'must-do', label: 'Must do', icon: 'star', intro: 'Optionele activiteiten die er op jouw punt in het spel uitspringen.' },
  { id: 'sidequests', label: 'Sidequests', icon: 'sidequests', intro: 'Optionele opdrachten die je al kunt starten.' },
  { id: 'easter-eggs', label: 'Easter eggs', icon: 'sparkles', intro: 'Verborgen vondsten en verwijzingen om onderweg te ontdekken.' },
  { id: 'activiteiten', label: 'Activiteiten', icon: 'compass', intro: 'Korte uitstapjes voor vrije verkenning in Leonida.' },
  { id: 'tips', label: 'Tips & tricks', icon: 'book', intro: 'Snelle vondsten, slimme routes en handige boosts. Pin wat je wilt terugvinden op de homepage.' },
  { id: 'wapens', label: 'Wapens', icon: 'target', intro: 'Mijn keuzes voor hoofdstuk 3, met aanbevolen upgrades voor winkelwapens en de vaste uitrusting van unieke vondsten.' },
  { id: 'kleding', label: 'Kleding', icon: 'shirt', intro: 'Outfits voor Jason en Lucia, met screenshots en de winkels waar je de stukken vindt.' },
  { id: 'websites', label: 'Handige websites', icon: 'link' },
];

const categories = Object.fromEntries(nav.map(item => [item.id, item]));
const pinnable = new Set(['tips', 'wapens', 'kleding']);
const openTips = new Set();
const openSources = new Set();
const sessionKey = 'gta-guide/session';
const migrationKey = 'gta-guide/import';
const profileKey = 'gta-guide/profile';
const validToken = /^[a-f0-9]{64}$/;
const listKey = 'gta-guide/shared-list';
const queueKey = 'gta-guide/shared-queue';
const secure = location.protocol === 'https:' || !apiOrigin;
const storage = {
  read(key) { try { return localStorage.getItem(key); } catch { return null; } },
  write(key, value) { try { localStorage.setItem(key, value); } catch { /* Storage can be disabled. */ } },
  remove(key) { try { localStorage.removeItem(key); } catch { /* Storage can be disabled. */ } },
};
let token = storage.read(sessionKey);

function readArray(key) {
  try {
    const value = JSON.parse(storage.read(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function legacyList(profile) {
  if (!validToken.test(profile ?? '')) return null;
  const items = readArray('gta-guide/list/' + profile).filter(item =>
    /^[a-z0-9-]{1,72}$/.test(item?.id ?? '') && typeof item.completed === 'boolean');
  return { profile, items: items.slice(0, 100) };
}

function findMigration() {
  const hash = location.hash;
  if (!secure) return legacyList(/^#sync=([a-f0-9]{64})$/.exec(hash)?.[1] ?? storage.read(profileKey));
  const code = /^#import=([a-zA-Z0-9+/=]{1,16000})$/.exec(hash)?.[1];
  const oldProfile = /^#sync=([a-f0-9]{64})$/.exec(hash)?.[1];
  let migration = legacyList(oldProfile);
  if (code) {
    try { migration = JSON.parse(atob(code)); } catch { /* Invalid transfer link. */ }
  }
  if (hash.startsWith('#import=') || hash.startsWith('#sync=')) {
    history.replaceState(null, '', location.pathname + location.search + '#lijst');
  }
  if (migration?.items && Array.isArray(migration.items)) {
    storage.write(migrationKey, JSON.stringify(migration));
    return migration;
  }
  try {
    return JSON.parse(storage.read(migrationKey)) ?? legacyList(storage.read(profileKey));
  } catch {
    return legacyList(storage.read(profileKey));
  }
}

let migration = findMigration();
let guide;
let entries = new Map();
let list = new Map(readArray(listKey).map(item => [item.id, item]));
let queue = readArray(queueKey);
let filter = 'open';
let syncing = false;
let toastTimer;
let lastSection = 'lijst';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function icon(name) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', icons[name]);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1.75');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

function link(href, className, ...children) {
  const node = el('a', className, ...children);
  node.href = href;
  return node;
}

function button(className, ...children) {
  const node = el('button', className, ...children);
  node.type = 'button';
  return node;
}

function iconButton(name, label, className = '') {
  const node = button('icon-button ' + className, icon(name));
  node.setAttribute('aria-label', label);
  node.title = label;
  return node;
}

class ApiError extends Error {
  constructor(status) {
    super('API-status ' + status);
    this.status = status;
  }
}

async function api(path, options = {}, credential = token) {
  const headers = { Accept: 'application/json' };
  if (credential) headers.Authorization = 'Bearer ' + credential;
  if (options.body) headers['Content-Type'] = 'application/json';
  const response = await fetch(apiOrigin + '/api' + path, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: 'no-store',
    credentials: 'omit',
  });
  if (!response.ok) throw new ApiError(response.status);
  return response.json();
}

function toast(message) {
  clearTimeout(toastTimer);
  ui.toast.hidden = false;
  ui.toast.textContent = message;
  toastTimer = setTimeout(() => { ui.toast.hidden = true; }, 3100);
}

function readRoute() {
  const hash = location.hash.slice(1);
  if (hash.startsWith('gids/')) return { detail: hash.slice(5) };
  return { section: Object.hasOwn(categories, hash) ? hash : 'lijst' };
}

function entryHref(entry) { return '#gids/' + entry.id; }

function navItem(item, active) {
  const node = link('#' + item.id, 'nav-link', icon(item.icon), el('span', '', item.label));
  if (active) node.setAttribute('aria-current', 'page');
  return node;
}

function renderNav(active) {
  ui.menu.open = false;
  if (ui.navigation.dataset.active === active) return;
  ui.navigation.dataset.active = active;
  ui.navigation.replaceChildren(...nav.map(item => navItem(item, item.id === active)));
}

function lockGuide() {
  token = null;
  storage.remove(sessionKey);
  guide = undefined;
  entries.clear();
  ui.menu.open = false;
  ui.menu.hidden = true;
  document.title = 'Grand Theft Auto VI gids';
  loginView('Log opnieuw in om verder te gaan.');
}

function connectionView() {
  const url = new URL('https://gta.a7x.nl/');
  if (migration) url.hash = 'import=' + btoa(JSON.stringify(migration));
  ui.screen.replaceChildren(el('section', 'access-panel',
    el('h1', '', 'Open de beveiligde gids'),
    link(url.href, 'button button-primary', migration ? 'Neem taken en pins mee' : 'Open de gids')));
}

function loginView(message = '') {
  const password = el('input', 'access-password');
  password.id = 'guide-password';
  password.name = 'password';
  password.type = 'password';
  password.autocomplete = 'current-password';
  password.required = true;
  password.maxLength = 128;
  const label = el('label', '', 'Wachtwoord');
  label.htmlFor = password.id;
  const status = el('p', 'access-status', message);
  status.setAttribute('role', 'status');
  const submit = button('button button-primary', 'Inloggen');
  submit.type = 'submit';
  const form = el('form', 'access-form', label, password, submit, status);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = '';
    try {
      const session = await api('/session', { method: 'POST', body: { password: password.value } }, null);
      password.value = '';
      token = session.token;
      storage.write(sessionKey, token);
      await unlockGuide();
    } catch (error) {
      status.textContent = error.status === 401 ? 'Dit wachtwoord klopt niet.'
        : error.status === 429 ? 'Te veel pogingen. Probeer het over een kwartier opnieuw.'
          : 'Inloggen lukt nu niet. Probeer het straks opnieuw.';
    } finally {
      submit.disabled = false;
    }
  });
  ui.screen.replaceChildren(el('section', 'access-panel', el('h1', '', 'Inloggen'), form));
}

async function unlockGuide() {
  guide = await api('/guide');
  entries = new Map(guide.entries.map(entry => [entry.id, entry]));
  ui.menu.hidden = false;
  renderPage();
  refreshList();
}

function storeList() {
  storage.write(listKey, JSON.stringify([...list.values()]));
}

function syncList(items) {
  const changed = JSON.stringify([...list.values()]) !== JSON.stringify(items);
  if (changed) {
    list = new Map(items.map(item => [item.id, item]));
    storeList();
  }
  return changed;
}

async function refreshList() {
  if (syncing || !guide || !token || document.hidden) return;
  syncing = true;
  let synced = false;
  try {
    let result;
    if (migration) {
      await api('/list/import', { method: 'POST', body: migration });
      migration = null;
      storage.remove(migrationKey);
      storage.remove(profileKey);
      toast('Bestaande taken en pins meegenomen');
    }
    while (queue.length) {
      const { id, action, completed } = queue[0];
      try {
        result = await api('/list/' + id, { method: 'PUT', body: { action, completed } });
      } catch (error) {
        if (error.status !== 409 && error.status !== 404) throw error;
        result = undefined;
      }
      queue.shift();
      storage.write(queueKey, JSON.stringify(queue));
    }
    result ??= await api('/list');
    if (!queue.length && syncList(result.items)) updateListView();
    synced = true;
  } catch (error) {
    if (error.status === 401) lockGuide();
    // Leave local changes queued for the next connection.
  } finally {
    syncing = false;
    if (queue.length && synced) refreshList();
  }
}

function changeList(id, action, completed = false) {
  const entry = entries.get(id);
  const current = list.get(id);
  const item = { id, saved: isSaved(current), completed: current?.completed ?? false };
  if (action === 'add') item.saved = true;
  if (action === 'remove') item.saved = false;
  if (action === 'complete') item.completed = completed;
  if (item.saved || item.completed) list.set(id, item);
  else list.delete(id);
  storeList();
  queue.push({ id, action, completed });
  storage.write(queueKey, JSON.stringify(queue));
  updateListView(document.activeElement?.dataset.listAction);
  const pin = pinnable.has(entry?.category);
  if (action === 'add') toast(pin ? 'Vastgepind op de homepage' : 'Toegevoegd aan je lijst');
  if (action === 'remove') toast(pin ? 'Pin verwijderd' : 'Van je lijst verwijderd');
  if (action === 'complete') toast(completed ? 'Gemarkeerd als gedaan' : 'Markering ongedaan gemaakt');
  refreshList();
}

function isSaved(item) {
  return Boolean(item && item.saved !== false);
}

function typeIcon(entry) {
  return el('span', 'type-icon ' + entry.category, icon(categories[entry.category].icon));
}

function metaLine(symbol, text) {
  return el('span', 'row-meta', icon(symbol), document.createTextNode(text));
}

function addButton(entry, compact = false) {
  const saved = isSaved(list.get(entry.id));
  const pin = pinnable.has(entry.category);
  const verb = saved ? (pin ? 'Pin verwijderen' : 'Van mijn lijst verwijderen')
    : (pin ? 'Pin op de homepage' : 'Zet op mijn lijst');
  const symbol = saved ? 'check' : 'plus';
  const node = compact ? iconButton(symbol, verb + ' · ' + entry.title)
    : button('button button-secondary' + (saved ? ' button-saved' : ''), icon(symbol),
      saved ? (pin ? 'Vastgepind' : 'Op mijn lijst') : verb);
  node.dataset.listAction = entry.id + ':add';
  node.setAttribute('aria-label', compact ? verb + ' · ' + entry.title : verb);
  node.setAttribute('aria-pressed', String(saved));
  node.addEventListener('click', () => changeList(entry.id, saved ? 'remove' : 'add'));
  return node;
}

function doneLabel(entry) {
  return list.get(entry.id)?.completed ? el('span', 'row-meta done-status', icon('check'), 'Gedaan') : '';
}

function activityRow(entry, extended = false) {
  const summary = link(entryHref(entry), 'row-main', el('span', 'row-title', entry.title));
  if (entry.weaponType) summary.append(metaLine('target', entry.weaponType));
  summary.append(metaLine('pin', entry.place));
  if (entry.priority) summary.append(el('span', 'row-meta priority', entry.priority));
  if (extended) summary.append(el('span', 'activity-summary', entry.reward || entry.summary));
  summary.append(doneLabel(entry));
  return el('li', 'activity-row', typeIcon(entry), summary, addButton(entry, true));
}

function activityList(activities, extended = false) {
  return el('ul', 'row-list', ...activities.map(entry => activityRow(entry, extended)));
}

function outfitImage(entry) {
  const image = el('img', 'outfit-image');
  image.src = entry.image;
  image.alt = entry.imageAlt;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  return image;
}

function categoryGroups(items, category) {
  if (!['tips', 'wapens', 'kleding', 'sidequests'].includes(category)) return activityList(items, true);
  const groups = category === 'sidequests'
    ? [['Begin hier', items.filter(item => !item.prerequisites?.length)],
      ['Vervolgopdrachten', items.filter(item => item.prerequisites?.length)]]
    : Map.groupBy(items, item => item.group);
  const result = el('div', 'category-groups');
  for (const [name, group] of groups) {
    if (!group.length) continue;
    const list = category === 'kleding'
      ? el('ul', 'outfit-grid', ...group.map(entry => el('li', 'outfit-card',
          link(entryHref(entry), 'outfit-photo-link', outfitImage(entry)),
          el('div', 'outfit-card-caption',
            link(entryHref(entry), 'row-main', el('span', 'row-title', entry.title), metaLine('pin', entry.place), doneLabel(entry)),
            addButton(entry, true)))))
      : activityList(group, true);
    result.append(el('section', 'category-group', el('h2', '', name), list));
  }
  return result;
}

function pinnedView() {
  if (filter === 'completed') return '';
  const pinned = [...list.values()].filter(item => isSaved(item) && pinnable.has(entries.get(item.id)?.category));
  return pinned.length ? el('section', 'recommendations',
    el('div', 'section-header', el('h2', '', 'Vastgepind')),
    el('ul', 'row-list', ...pinned.map(checklistRow))) : '';
}

function doneControl(id, title, labeled = false) {
  const completed = list.get(id)?.completed ?? false;
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;
  checkbox.dataset.listAction = id + ':check';
  checkbox.setAttribute('aria-label', (completed ? 'Maak ongedaan' : 'Markeer als gedaan') + ' · ' + title);
  checkbox.addEventListener('change', () => changeList(id, 'complete', checkbox.checked));
  return labeled ? el('label', 'button button-secondary detail-done check-control', checkbox,
    completed ? 'Gedaan' : 'Markeer als gedaan') : el('label', 'check-control', checkbox);
}

function checklistRow(item) {
  const entry = entries.get(item.id);
  const title = entry?.title || 'Activiteit uit een eerdere editie';
  const rowClass = 'row-main' + (item.completed ? ' is-completed' : '');
  const titleElement = el('span', 'row-title', title);
  const info = entry
    ? link(entryHref(entry), rowClass, titleElement, metaLine('pin', entry.place))
    : el('div', rowClass, titleElement);
  let remove = '';
  if (isSaved(item)) {
    const label = pinnable.has(entry?.category) ? 'Pin verwijderen' : 'Van mijn lijst verwijderen';
    remove = iconButton('close', label + ' · ' + title, 'remove-button');
    remove.dataset.listAction = item.id + ':remove';
    remove.addEventListener('click', () => changeList(item.id, 'remove'));
  }
  return el('li', 'check-row', doneControl(item.id, title), info, remove);
}

function checklist() {
  const completed = [...list.values()].filter(item => item.completed);
  const outstanding = [...list.values()].filter(item =>
    isSaved(item) && !item.completed && !pinnable.has(entries.get(item.id)?.category));
  const filters = el('div', 'filters');
  filters.setAttribute('role', 'group');
  filters.setAttribute('aria-label', 'Toon taken');
  for (const [id, label, count] of [
    ['open', 'Te doen', outstanding.length],
    ['completed', 'Gedaan', completed.length],
  ]) {
    const toggle = button('filter', label, el('span', 'filter-count', String(count)));
    toggle.setAttribute('aria-pressed', String(id === filter));
    toggle.dataset.filter = id;
    toggle.addEventListener('click', () => {
      if (filter === id) return;
      filter = id;
      updateListView(null, id);
    });
    filters.append(toggle);
  }
  const items = filter === 'completed' ? completed : outstanding;
  const rows = items.length
    ? el('ul', 'row-list', ...items.map(checklistRow))
    : el('div', 'empty-state',
        el('span', 'empty-icon', icon(filter === 'completed' ? 'check' : 'list')),
        el('h3', '', filter === 'completed' ? 'Nog niets gedaan' : 'Wat wil je als eerste doen?'),
        el('p', '', filter === 'completed'
          ? 'Markeer een item als gedaan om het hier terug te zien.'
          : completed.length ? 'Er staan geen open taken op je Todo.' : 'Bewaar een activiteit uit de gids met het plusteken.'),
        filter === 'open' ? link('#sidequests', 'button button-secondary button-small', 'Bekijk sidequests') : '',
      );
  return el('div', '', filters, el('div', 'list-area', rows));
}

function homeView() {
  const listMount = Object.assign(el('div', 'checklist-mount', checklist()), { id: 'checklist-mount' });
  const pins = Object.assign(el('div', 'pins-mount', pinnedView()), { id: 'pins-mount' });
  return el('div', 'home',
    el('section', 'checklist-panel', el('div', 'section-header', el('h1', '', 'Todo')), listMount),
    pins);
}

function websitesView() {
  return el('section', 'catalog website-catalog',
    el('div', 'catalog-heading', el('h1', '', 'Handige websites'),
      el('p', '', 'Externe websites kunnen verhaalspoilers bevatten.')),
    el('div', 'category-groups', ...guide.usefulSites.map(group =>
      el('section', 'category-group', el('h2', '', group.title),
        el('ul', 'row-list', ...group.sites.map(site => {
          const destination = link(site.url, 'website-link',
            el('span', 'row-title', site.name), el('span', 'activity-summary', site.description));
          destination.target = '_blank';
          destination.rel = 'noopener noreferrer nofollow';
          return el('li', '', destination);
        }))))));
}

function featuredEntries() {
  return guide.featured.map(id => entries.get(id)).filter(Boolean);
}

function catalogView(category) {
  const { id, label, intro } = categories[category];
  const items = id === 'must-do' ? featuredEntries() : guide.entries.filter(entry => entry.category === id);
  const mount = el('div', '', categoryGroups(items, id));
  mount.id = 'catalog-mount';
  return el('section', 'catalog', el('div', 'catalog-heading', el('h1', '', label), el('p', '', intro)), mount);
}

function infoLine(symbol, label, ...content) {
  return el('div', 'info-line', icon(symbol), el('div', '', el('dt', '', label), el('dd', '', ...content)));
}

function disclosure(label, symbol, set, id, body, preview) {
  const text = el('span', '', label);
  const labels = preview
    ? [el('span', 'tips-closed', label), el('span', 'tips-open', 'Verberg tips')]
    : [text];
  const chevron = icon('chevron');
  chevron.classList.add('disclosure-chevron');
  const node = el('details', 'disclosure',
    el('summary', '', icon(symbol), ...labels, chevron),
    el('div', 'disclosure-body', ...body));
  node.open = set.has(id);
  node.addEventListener('toggle', () => {
    if (node.open) set.add(id); else set.delete(id);
  });
  if (preview) {
    const blur = el('div', 'obscured-preview', el('span'), el('span'));
    blur.setAttribute('aria-hidden', 'true');
    return el('div', 'tip-disclosure', node, blur);
  }
  return node;
}

function externalSource(source) {
  const url = new URL(source.url);
  if (url.protocol !== 'https:') return el('li', '', source.name);
  const node = link(url.href, '', source.name);
  node.target = '_blank';
  node.rel = 'noopener noreferrer';
  return el('li', '', node);
}

function mapLink(label, href) {
  const node = link(href, 'map-link', label);
  node.target = '_blank';
  node.rel = 'noopener noreferrer';
  return node;
}

function detailActions(entry) {
  return [addButton(entry), doneControl(entry.id, entry.title, true)];
}

function detailView(entry) {
  const previous = categories[lastSection] || categories[entry.category];
  const locationInfo = [];
  if (entry.weaponType) locationInfo.push(infoLine('target', 'Wapentype', entry.weaponType));
  if (entry.category === 'sidequests') {
    locationInfo.push(infoLine('key', 'Voordat je begint', entry.requires));
    if (entry.ready) locationInfo.push(infoLine('check', 'Zo herken je je voortgang', entry.ready));
    if (entry.prerequisites?.length) {
      locationInfo.push(infoLine('list', 'Eerdere delen', el('ul', 'location-links',
        ...entry.prerequisites.map(id => el('li', '', link('#gids/' + id, 'map-link', entries.get(id).title))))));
    }
  }
  if (entry.reward) locationInfo.push(infoLine('star', 'Wat levert het op?', entry.reward));
  if (entry.reason) locationInfo.push(infoLine('compass', 'Waarom doen?', entry.reason));
  locationInfo.push(infoLine('pin', entry.category === 'kleding' ? 'Waar te krijgen' : 'Exacte startplek', entry.where));
  if (entry.mapLinks?.length) {
    locationInfo.push(infoLine('compass', 'Interactieve kaart', el('ul', 'location-links',
      ...entry.mapLinks.map(([label, href]) => el('li', '', mapLink(label, href))))));
  }
  if (entry.mapCue) locationInfo.push(infoLine('compass', 'Zo vind je de plek', entry.mapCue));
  if (entry.category !== 'sidequests') locationInfo.push(infoLine('key', 'Vereisten', entry.requires));
  if (entry.priority) locationInfo.push(infoLine('clock', 'Goed om te weten', entry.priority));
  const actions = el('div', 'detail-actions', ...detailActions(entry));
  actions.id = 'detail-actions';
  return el('article', 'detail',
    link('#' + previous.id, 'back-link', icon('back'), previous.label),
    el('div', 'detail-head', el('h1', 'detail-title', entry.title),
      el('p', 'detail-intro', entry.summary), actions),
    entry.image ? el('figure', 'outfit-detail', outfitImage(entry),
      el('figcaption', '', 'In-game screenshot · GamesRadar+ / Rockstar Games')) : '',
    el('dl', 'detail-info', ...locationInfo),
    el('section', 'detail-body', el('h2', '', entry.category === 'kleding' ? 'Combineer deze stukken' : 'Zo begin je'),
      el('ol', 'steps', ...entry.steps.map(step => el('li', '', step)))),
    entry.setup ? el('section', 'detail-body', el('h2', '', entry.setupTitle || 'Setup en attachments'),
      el('ul', 'steps', ...entry.setup.map(step => el('li', '', step)))) : '',
    entry.route ? el('section', 'detail-body', el('h2', '', entry.routeTitle || 'Alle locaties'),
      el('dl', 'route-list', ...entry.route.map(([name, where, href, mapLabel = 'Bekijk op de kaart']) =>
        el('div', '', el('dt', '', name), el('dd', '', where,
          href ? mapLink(mapLabel, href) : ''))))) : '',
    el('div', 'disclosures',
      disclosure('Toon tips', 'eye', openTips, entry.id, entry.tips.map(tip => el('p', '', tip)), true),
      disclosure('Bronnen bekijken', 'book', openSources, entry.id, [
        el('p', '', 'Externe gidsen kunnen verhaalspoilers bevatten.'),
        el('ul', '', ...entry.sources.map(externalSource)),
      ])));
}

function missingView() {
  return el('section', 'catalog', el('div', 'catalog-heading',
    el('h1', '', 'Activiteit niet gevonden'), el('p', '', 'Bekijk de activiteiten in je huidige editie.')),
    link('#must-do', 'button button-secondary', 'Naar Must do'));
}

function renderPage(focus = false) {
  if (!guide) return;
  const route = readRoute();
  const entry = route.detail && entries.get(route.detail);
  const active = route.section || (lastSection === 'lijst' ? 'lijst' : (entry?.category || 'must-do'));
  renderNav(route.detail ? lastSection : active);
  if (route.section) lastSection = route.section;
  const content = route.detail ? (entry ? detailView(entry) : missingView())
    : route.section === 'lijst' ? homeView()
      : route.section === 'websites' ? websitesView() : catalogView(route.section);
  ui.screen.replaceChildren(content);
  document.title = (entry?.title || categories[route.section]?.label || 'Gids') + ' · Grand Theft Auto VI gids';
  if (focus) {
    window.scrollTo(0, 0);
    ui.screen.focus({ preventScroll: true });
  }
}

function updateListView(previousAction, nextFilter) {
  const active = document.activeElement;
  const focusAction = previousAction || active?.dataset.listAction;
  const focusFilter = active?.dataset.filter;
  const route = readRoute();
  if (route.section === 'lijst') {
    document.getElementById('checklist-mount')?.replaceChildren(checklist());
    document.getElementById('pins-mount')?.replaceChildren(pinnedView());
  } else if (route.detail) {
    const entry = entries.get(route.detail);
    if (entry) document.getElementById('detail-actions')?.replaceChildren(...detailActions(entry));
  } else if (route.section !== 'websites') {
    const items = route.section === 'must-do' ? featuredEntries()
      : guide.entries.filter(entry => entry.category === route.section);
    document.getElementById('catalog-mount')?.replaceChildren(categoryGroups(items, route.section));
  }
  const filterToFocus = nextFilter || focusFilter;
  if (filterToFocus) ui.screen.querySelector('[data-filter="' + filterToFocus + '"]')?.focus({ preventScroll: true });
  else if (focusAction) {
    const control = ui.screen.querySelector('[data-list-action="' + CSS.escape(focusAction) + '"]')
      || ui.screen.querySelector('[data-filter][aria-pressed="true"]');
    control?.focus({ preventScroll: true });
  }
}

ui.navigation.addEventListener('click', event => {
  if (event.target.closest('a')) ui.menu.open = false;
});
document.addEventListener('click', event => {
  if (ui.menu.open && !ui.menu.contains(event.target)) ui.menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && ui.menu.open) {
    ui.menu.open = false;
    ui['menu-toggle'].focus();
  }
});

window.addEventListener('hashchange', () => renderPage(true));
window.addEventListener('focus', refreshList);
document.addEventListener('visibilitychange', refreshList);
window.addEventListener('online', refreshList);
window.addEventListener('storage', event => {
  if (event.key === listKey && guide) {
    list = new Map(readArray(listKey).map(item => [item.id, item]));
    updateListView();
  }
});
setInterval(refreshList, 15000);

if (!secure) {
  connectionView();
} else if (!validToken.test(token ?? '')) {
  loginView();
} else {
  ui.screen.append(el('p', 'loading-message', 'Gids laden…'));
  unlockGuide().catch(error => {
    if (error.status === 401) {
      lockGuide();
      return;
    }
    const retry = button('button button-secondary', 'Opnieuw laden');
    retry.addEventListener('click', () => location.reload());
    ui.screen.replaceChildren(el('section', 'empty-state', el('h1', '', 'De gids laadt niet'), retry));
  });
}
