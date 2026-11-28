import { apiOrigin } from './config.js';

const NS = 'http://www.w3.org/2000/svg';
const icons = {
  check: 'M5 12l4 4L19 6', list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  star: 'm12 3 2.7 5.7 6.3.8-4.6 4.5 1 6.3-5.4-3-5.4 3 1-6.3L3 9.5l6.3-.8L12 3Z',
  sidequests: 'M6 21V4m0 0c5-4 8 4 14 0v11c-6 4-9-4-14 0',
  sparkles: 'M12 2.8 14.2 9l6.3 2.5-6.3 2.4L12 20l-2.5-6.1L3 11.5 9.5 9 12 2.8ZM20 2v5m-2.5-2.5h5M5 17v5m-2.5-2.5h5',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2.3 5.7L8 16l2.3-5.7L16 8Z',
  pin: 'M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  bookmark: 'M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4V5Z',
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
  'screen', 'navigation', 'sync-status', 'sync-link', 'toast',
].map(id => [id, document.getElementById(id)]));

const nav = [
  { id: 'lijst', label: 'Mijn lijst', icon: 'list' },
  { id: 'must-do', label: 'Must do', icon: 'star', intro: 'Optionele activiteiten die er op jouw punt in het spel uitspringen.' },
  { id: 'sidequests', label: 'Sidequests', icon: 'sidequests', intro: 'Optionele opdrachten die je al kunt starten.' },
  { id: 'easter-eggs', label: 'Easter eggs', icon: 'sparkles', intro: 'Verborgen vondsten en verwijzingen om onderweg te ontdekken.' },
  { id: 'activiteiten', label: 'Activiteiten', icon: 'compass', intro: 'Korte uitstapjes voor vrije verkenning in Leonida.' },
  { id: 'tips', label: 'Tips & tricks', icon: 'book', intro: 'Snelle vondsten, slimme routes en handige boosts. Pin wat je wilt terugvinden op de homepage.' },
  { id: 'wapens', label: 'Wapens', icon: 'target', intro: 'Geselecteerde in-game wapens met vindplaats en aanbevolen uitrusting.' },
  { id: 'kleding', label: 'Kleding', icon: 'shirt', intro: 'Outfits voor Jason en Lucia, met screenshots en de winkels waar je de stukken vindt.' },
];
const categories = Object.fromEntries(nav.map(item => [item.id, item]));
const pinnable = new Set(['tips', 'wapens', 'kleding']);
const openTips = new Set();
const openSources = new Set();
const storageKey = 'gta-guide/profile';
const validProfile = /^[a-f0-9]{64}$/;
const storage = {
  read(key) { try { return localStorage.getItem(key); } catch { return null; } },
  write(key, value) { try { localStorage.setItem(key, value); } catch { /* Storage can be disabled. */ } },
};
const incoming = /^#sync=([a-f0-9]{64})$/.exec(location.hash)?.[1];
if (incoming) history.replaceState(null, '', location.pathname + location.search + '#lijst');
const stored = storage.read(storageKey);
const token = incoming || (validProfile.test(stored ?? '') ? stored :
  Array.from(crypto.getRandomValues(new Uint8Array(32)), byte => byte.toString(16).padStart(2, '0')).join(''));
storage.write(storageKey, token);
const listKey = 'gta-guide/list/' + token;
const queueKey = 'gta-guide/queue/' + token;

function readArray(key) {
  try {
    const value = JSON.parse(storage.read(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

let guide;
let entries = new Map();
let list = new Map(readArray(listKey).map(item => [item.id, item]));
let queue = readArray(queueKey);
let filter = 'open';
let syncing = false;
let toastTimer;
let lastSection = 'lijst';
let syncState = 'local';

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

const syncLabels = {
  synced: ['check', 'Gesynchroniseerd'],
  pending: ['sync', 'Opslaan…'],
  local: ['clock', 'Lokaal bewaard'],
};
function setSyncState(state) {
  syncState = state;
  const [symbol, label] = syncLabels[state];
  ui['sync-status'].className = 'sync-status sync-' + state;
  ui['sync-status'].replaceChildren(icon(symbol), el('span', 'sync-label', label));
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
  if (ui.navigation.dataset.active === active && ui.navigation.childElementCount) {
    const mobile = ui.navigation.querySelector('details');
    if (mobile) mobile.open = false;
    return;
  }
  ui.navigation.dataset.active = active;
  const links = nav.map(item => navItem(item, item.id === active));
  const overflow = nav.slice(3);
  const summary = el('summary', 'nav-link', icon('more'), el('span', '', 'Meer'));
  if (overflow.some(item => item.id === active)) summary.classList.add('nav-active');
  const menu = el('details', 'mobile-menu', summary, el('div', 'mobile-nav-links',
    ...overflow.map(item => navItem(item, item.id === active))));
  links.slice(3).forEach(node => node.classList.add('wide-only'));
  ui.navigation.replaceChildren(...links, menu);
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
  if (syncing || !guide || document.hidden) return;
  syncing = true;
  if (queue.length) setSyncState('pending');
  try {
    let result;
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
    setSyncState(queue.length ? 'pending' : 'synced');
  } catch {
    setSyncState('local');
  } finally {
    syncing = false;
    if (queue.length && syncState === 'pending') refreshList();
  }
}

function changeList(id, action, completed = false) {
  const entry = entries.get(id);
  if (action === 'add') list.set(id, list.get(id) ?? { id, completed: false });
  if (action === 'remove') list.delete(id);
  if (action === 'complete') list.set(id, { id, completed });
  storeList();
  queue.push({ id, action, completed });
  storage.write(queueKey, JSON.stringify(queue));
  updateListView(document.activeElement?.dataset.listAction);
  const pin = pinnable.has(entry?.category);
  if (action === 'add') toast(pin ? 'Vastgepind op de homepage' : 'Toegevoegd aan je lijst');
  if (action === 'remove') toast(pin ? 'Pin verwijderd' : 'Van je lijst verwijderd');
  refreshList();
}

function typeIcon(entry) {
  return el('span', 'type-icon ' + entry.category, icon(categories[entry.category].icon));
}

function metaLine(symbol, text) {
  return el('span', 'row-meta', icon(symbol), document.createTextNode(text));
}

function addButton(entry, compact = false) {
  const saved = list.has(entry.id);
  const pin = pinnable.has(entry.category);
  const verb = saved ? (pin ? 'Pin verwijderen' : 'Van mijn lijst verwijderen')
    : (pin ? 'Pin op de homepage' : 'Zet op mijn lijst');
  const symbol = saved ? 'check' : pin ? 'bookmark' : 'plus';
  const node = compact ? iconButton(symbol, verb + ' · ' + entry.title)
    : button('button button-secondary' + (saved ? ' button-saved' : ''), icon(symbol),
      saved ? (pin ? 'Vastgepind' : 'Op mijn lijst') : verb);
  node.dataset.listAction = entry.id + ':add';
  node.setAttribute('aria-label', compact ? verb + ' · ' + entry.title : verb);
  node.setAttribute('aria-pressed', String(saved));
  node.addEventListener('click', () => changeList(entry.id, saved ? 'remove' : 'add'));
  return node;
}

function activityRow(entry, extended = false) {
  const summary = link(entryHref(entry), 'row-main',
    el('span', 'row-title', entry.title), metaLine('pin', entry.place));
  if (entry.priority) summary.append(el('span', 'row-meta priority', entry.priority));
  if (extended) summary.append(el('span', 'activity-summary', entry.summary));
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
  if (!['tips', 'wapens', 'kleding'].includes(category)) return activityList(items, true);
  const groups = Map.groupBy(items, item => item.group);
  const result = el('div', 'category-groups');
  for (const [name, group] of groups) {
    const list = category === 'kleding'
      ? el('ul', 'outfit-grid', ...group.map(entry => el('li', 'outfit-card',
          link(entryHref(entry), 'outfit-photo-link', outfitImage(entry)),
          el('div', 'outfit-card-caption',
            link(entryHref(entry), 'row-main', el('span', 'row-title', entry.title), metaLine('pin', entry.place)),
            addButton(entry, true)))))
      : activityList(group, true);
    result.append(el('section', 'category-group', el('h2', '', name), list));
  }
  return result;
}

function taskItems() {
  return [...list.values()].filter(item => !pinnable.has(entries.get(item.id)?.category));
}

function pinnedView() {
  const pinned = [...list.keys()].map(id => entries.get(id)).filter(entry => pinnable.has(entry?.category));
  return pinned.length ? el('section', 'recommendations',
    el('div', 'section-header', el('h2', '', 'Vastgepind')), activityList(pinned)) : '';
}

function checklistRow(item) {
  const entry = entries.get(item.id);
  const title = entry?.title || 'Activiteit uit een eerdere editie';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = item.completed;
  checkbox.dataset.listAction = item.id + ':check';
  checkbox.setAttribute('aria-label', title + ' afvinken');
  checkbox.addEventListener('change', () => changeList(item.id, 'complete', checkbox.checked));
  const rowClass = 'row-main' + (item.completed ? ' is-completed' : '');
  const titleElement = el('span', 'row-title', title);
  const info = entry
    ? link(entryHref(entry), rowClass, titleElement, metaLine('pin', entry.place))
    : el('div', rowClass, titleElement);
  const remove = iconButton('close', 'Verwijder ' + title, 'remove-button');
  remove.dataset.listAction = item.id + ':remove';
  remove.addEventListener('click', () => changeList(item.id, 'remove'));
  return el('li', 'check-row', el('label', 'check-control', checkbox), info, remove);
}

function checklist() {
  const completed = taskItems().filter(item => item.completed);
  const outstanding = taskItems().filter(item => !item.completed);
  const filters = el('div', 'filters');
  filters.setAttribute('role', 'group');
  filters.setAttribute('aria-label', 'Toon taken');
  for (const [id, label, count] of [
    ['open', 'Te doen', outstanding.length],
    ['completed', 'Afgevinkt', completed.length],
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
        el('span', 'empty-icon', icon(filter === 'completed' ? 'check' : 'bookmark')),
        el('h3', '', filter === 'completed' ? 'Nog niets afgevinkt' : 'Wat wil je als eerste doen?'),
        el('p', '', filter === 'completed'
          ? 'Afgeronde activiteiten verschijnen hier zodra je ze afvinkt.'
          : taskItems().length ? 'Je hebt alles op je lijst afgevinkt.' : 'Bewaar een activiteit uit de gids met het plusteken.'),
        filter === 'open' ? link('#must-do', 'button button-secondary button-small', 'Bekijk Must do') : '',
      );
  return el('div', '', filters, el('div', 'list-area', rows));
}

function updateProgress() {
  const progress = document.getElementById('progress');
  if (!progress) return;
  const tasks = taskItems();
  const complete = tasks.filter(item => item.completed).length;
  progress.max = Math.max(1, tasks.length);
  progress.value = complete;
  const label = complete + ' van ' + tasks.length + ' afgevinkt';
  progress.setAttribute('aria-label', label);
  document.getElementById('progress-value').textContent = label;
}

function homeView() {
  const hero = el('section', 'hero',
    el('div', 'hero-copy', el('h1', '', 'Mijn speellijst'),
      el('p', '', guide.progress),
      el('div', 'hero-progress', el('div', 'progress-meta', el('span', '', 'Voortgang'),
        Object.assign(el('span', 'progress-value'), { id: 'progress-value' })),
      Object.assign(el('progress'), { id: 'progress' }))));
  const listMount = el('div', 'checklist-mount', checklist());
  listMount.id = 'checklist-mount';
  const recMount = el('div', '', activityList(featuredEntries().slice(0, 4)));
  recMount.id = 'recommendations-mount';
  const pins = Object.assign(el('div', 'pins-mount', pinnedView()), { id: 'pins-mount' });
  return el('div', 'home', hero, pins, el('div', 'home-grid',
    el('section', 'checklist-panel', el('div', 'section-header', el('h2', '', 'Afvinklijst')), listMount),
    el('section', 'recommendations', el('div', 'section-header', el('h2', '', 'Must do'),
      link('#must-do', '', 'Alles bekijken')), recMount)));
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

function infoLine(symbol, label, text) {
  return el('div', 'info-line', icon(symbol), el('div', '', el('dt', '', label), el('dd', '', text)));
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

function detailView(entry) {
  const previous = categories[lastSection] || categories[entry.category];
  const locationInfo = [infoLine('pin', entry.category === 'kleding' ? 'Waar te krijgen' : 'Exacte startplek', entry.where)];
  if (entry.mapCue) locationInfo.push(infoLine('compass', 'Zo vind je de plek', entry.mapCue));
  locationInfo.push(infoLine('key', 'Vereisten', entry.requires));
  if (entry.priority) locationInfo.push(infoLine('clock', 'Goed om te weten', entry.priority));
  const actions = el('div', 'detail-actions', addButton(entry));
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
      el('dl', 'route-list', ...entry.route.map(([name, where]) =>
        el('div', '', el('dt', '', name), el('dd', '', where))))) : '',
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
    : route.section === 'lijst' ? homeView() : catalogView(route.section);
  ui.screen.replaceChildren(content);
  updateProgress();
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
    document.getElementById('recommendations-mount')?.replaceChildren(activityList(featuredEntries().slice(0, 4)));
    updateProgress();
  } else if (route.detail) {
    const entry = entries.get(route.detail);
    if (entry) document.getElementById('detail-actions')?.replaceChildren(addButton(entry));
  } else {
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

ui['sync-link'].append(icon('link'));
ui['sync-link'].addEventListener('click', async () => {
  const url = new URL(location.href);
  url.hash = 'sync=' + token;
  try {
    await navigator.clipboard.writeText(url.href);
    toast('Privélink gekopieerd. Open deze op je andere apparaat.');
  } catch {
    window.prompt('Kopieer deze privélink voor je andere apparaat.', url.href);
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

setSyncState('local');
ui.screen.append(el('p', 'loading-message', 'Gids laden…'));
fetch(new URL('./catalog.json?v=3', import.meta.url))
  .then(response => {
    if (!response.ok) throw new Error('Catalogus niet bereikbaar');
    return response.json();
  })
  .then(catalog => {
    guide = catalog;
    entries = new Map(catalog.entries.map(entry => [entry.id, entry]));
    renderPage();
    if (incoming) toast('Privélijst gekoppeld');
    refreshList();
  })
  .catch(() => {
    const retry = button('button button-secondary', 'Opnieuw laden');
    retry.addEventListener('click', () => location.reload());
    ui.screen.replaceChildren(el('section', 'empty-state', el('h1', '', 'De gids laadt niet'), retry));
  });
