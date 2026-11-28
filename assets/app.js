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
};

const ui = Object.fromEntries([
  'gate', 'app', 'screen', 'navigation', 'sync-status', 'logout', 'toast',
  'login-form', 'access-code', 'show-code', 'login-error', 'login-submit',
].map(id => [id, document.getElementById(id)]));

const nav = [
  { id: 'lijst', label: 'Mijn lijst', icon: 'list' },
  { id: 'must-do', label: 'Must do', icon: 'star', intro: 'Begin hier. Deze activiteiten springen eruit door hun beloning, opzet of kans om ze te missen.' },
  { id: 'sidequests', label: 'Sidequests', icon: 'sidequests', intro: 'Optionele opdrachten die je kunt starten op je huidige punt in het spel.' },
  { id: 'easter-eggs', label: 'Easter eggs', icon: 'sparkles', intro: 'Verborgen vondsten en verwijzingen om onderweg te ontdekken.' },
  { id: 'activiteiten', label: 'Activiteiten', icon: 'compass', intro: 'Korte uitstapjes voor wanneer je gewoon door Leonida wilt rondstruinen.' },
];
const categories = Object.fromEntries(nav.map(item => [item.id, item]));
const openTips = new Set();
const openSources = new Set();
const storageKey = 'leonida-gids/session';
const storage = {
  read() { try { return localStorage.getItem(storageKey); } catch { return null; } },
  write(token) {
    try { token ? localStorage.setItem(storageKey, token) : localStorage.removeItem(storageKey); }
    catch { /* The current session still works without persistent browser storage. */ }
  },
};

let token = storage.read();
let guide;
let entries = new Map();
let list = new Map();
let filter = 'open';
let busy = false;
let checking = false;
let syncing = false;
let listVersion = 0;
let toastTimer;
let lastSection = 'lijst';
let syncState = 'synced';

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

function setLoginError(message = '') {
  ui['login-error'].textContent = message;
  ui['login-error'].hidden = !message;
  ui['access-code'].setAttribute('aria-invalid', String(Boolean(message)));
}

function showGate(message = '', focus = true) {
  ui.gate.hidden = false;
  ui.app.hidden = true;
  ui.screen.replaceChildren();
  ui.toast.hidden = true;
  guide = undefined;
  entries = new Map();
  list = new Map();
  openTips.clear();
  openSources.clear();
  syncState = 'synced';
  setLoginError(message);
  document.title = 'Leonida Gids · GTA VI';
  if (focus) ui['access-code'].focus();
}

function setLoginBusy(pending) {
  ui['login-submit'].disabled = pending;
  ui['login-submit'].textContent = pending ? 'Gids openen…' : 'Open mijn gids';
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
  error: ['warning', 'Synchronisatie verstoord'],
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
  if (ui.navigation.dataset.active === active && ui.navigation.childElementCount) return;
  ui.navigation.dataset.active = active;
  ui.navigation.replaceChildren(...nav.map(item => navItem(item, item.id === active)));
}

function syncList(items) {
  const before = JSON.stringify([...list.values()]);
  list = new Map(items.map(item => [item.id, item]));
  return before !== JSON.stringify(items);
}

async function unlock(credential) {
  const [catalog, checklist] = await Promise.all([
    api('/guide', {}, credential),
    api('/list', {}, credential),
  ]);
  if (token !== credential) return;
  guide = catalog;
  entries = new Map(catalog.entries.map(entry => [entry.id, entry]));
  syncList(checklist.items);
  ui.gate.hidden = true;
  ui.app.hidden = false;
  setSyncState('synced');
  renderPage(true);
}

function signOut(message, { revoke = false } = {}) {
  if (revoke && token) api('/session', { method: 'DELETE' }).catch(() => {});
  token = null;
  storage.write(null);
  ui['login-form'].reset();
  ui['access-code'].type = 'password';
  ui['show-code'].replaceChildren(icon('eye'));
  ui['show-code'].setAttribute('aria-label', 'Toegangscode tonen');
  ui['show-code'].setAttribute('aria-pressed', 'false');
  showGate(message);
}

async function refreshList() {
  if (!token || !guide || busy || checking || syncing || document.hidden) return;
  const current = token;
  const version = listVersion;
  syncing = true;
  try {
    const payload = await api('/list', {}, current);
    if (current !== token || version !== listVersion) return;
    const changed = syncList(payload.items);
    if (syncState !== 'synced') setSyncState('synced');
    if (changed) updateListView();
  } catch (error) {
    if (current !== token || version !== listVersion) return;
    if (error.status === 401) signOut('Je sessie is verlopen. Open de gids opnieuw met je code.');
    else if (syncState !== 'error') setSyncState('error');
  } finally {
    syncing = false;
  }
}

async function changeList(id, action, completed = false) {
  if (busy) return;
  const current = token;
  const focusedAction = document.activeElement?.dataset.listAction;
  listVersion++;
  busy = true;
  setSyncState('pending');
  setMutationControls(true);
  let notification;
  try {
    const { items } = await api('/list/' + id, {
      method: 'PUT', body: { action, completed },
    }, current);
    if (current !== token) return;
    syncList(items);
    setSyncState('synced');
    if (action === 'add') notification = 'Toegevoegd aan je lijst';
    if (action === 'remove') notification = 'Van je lijst verwijderd';
  } catch (error) {
    if (current !== token) return;
    if (error.status === 401) signOut('Je sessie is verlopen. Open de gids opnieuw met je code.');
    else {
      setSyncState('error');
      notification = error.status === 409
        ? 'Je lijst is op een ander apparaat gewijzigd.'
        : 'Wijziging niet opgeslagen. Probeer het opnieuw.';
    }
  } finally {
    busy = false;
    if (current === token && guide) {
      updateListView(focusedAction);
      if (notification) toast(notification);
      if (syncState === 'error') refreshList();
    }
  }
}

function setMutationControls(disabled) {
  for (const control of ui.screen.querySelectorAll('[data-list-action]')) control.disabled = disabled;
}

function typeIcon(entry) {
  return el('span', 'type-icon ' + entry.category, icon(categories[entry.category].icon));
}

function metaLine(symbol, text) {
  return el('span', 'row-meta', icon(symbol), document.createTextNode(text));
}

function addButton(entry, compact = false) {
  const saved = list.has(entry.id);
  const normalLabel = saved ? 'Van mijn lijst verwijderen' : 'Zet op mijn lijst';
  const accessibleLabel = (saved ? 'Verwijder ' : 'Bewaar ') + entry.title;
  const node = compact
    ? iconButton(saved ? 'check' : 'plus', accessibleLabel)
    : button('button button-secondary' + (saved ? ' button-saved' : ''), icon(saved ? 'check' : 'plus'), saved ? 'Op mijn lijst' : normalLabel);
  node.dataset.listAction = entry.id + ':add';
  node.disabled = busy;
  node.setAttribute('aria-pressed', String(saved));
  if (!compact) node.setAttribute('aria-label', normalLabel);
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

function checklistRow(item) {
  const entry = entries.get(item.id);
  const title = entry?.title || 'Activiteit uit een eerdere editie';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = item.completed;
  checkbox.disabled = busy;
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
  remove.disabled = busy;
  remove.addEventListener('click', () => changeList(item.id, 'remove'));
  return el('li', 'check-row', el('label', 'check-control', checkbox), info, remove);
}

function checklist() {
  const completed = [...list.values()].filter(item => item.completed);
  const outstanding = [...list.values()].filter(item => !item.completed);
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
          : list.size ? 'Je hebt alles op je lijst afgevinkt.' : 'Bewaar een activiteit uit de gids met het plusteken.'),
        filter === 'open' ? link('#must-do', 'button button-secondary button-small', 'Bekijk Must do') : '',
      );
  return el('div', '', filters, el('div', 'list-area', rows));
}

function updateProgress() {
  const progress = document.getElementById('progress');
  if (!progress) return;
  const complete = [...list.values()].filter(item => item.completed).length;
  progress.max = Math.max(1, list.size);
  progress.value = complete;
  const label = complete + ' van ' + list.size + ' afgevinkt';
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
  return el('div', 'home', hero, el('div', 'home-grid',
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
  const mount = el('div', '', activityList(items, true));
  mount.id = 'catalog-mount';
  return el('section', 'catalog', el('div', 'catalog-heading', el('h1', '', label), el('p', '', intro)), mount);
}

function infoLine(symbol, label, text) {
  return el('div', 'info-line', icon(symbol), el('div', '', el('dt', '', label), el('dd', '', text)));
}

function disclosure(label, symbol, set, id, body, preview) {
  const text = el('span', '', label);
  const chevron = icon('chevron');
  chevron.classList.add('disclosure-chevron');
  const node = el('details', 'disclosure',
    el('summary', '', icon(symbol), text, chevron),
    el('div', 'disclosure-body', ...body));
  if (preview) {
    const blur = el('div', 'obscured-preview', el('span'), el('span'));
    blur.setAttribute('aria-hidden', 'true');
    const group = el('div', '', node, blur);
    group.className = 'tip-disclosure';
    node.open = set.has(id);
    text.textContent = node.open ? 'Verberg tips' : 'Toon tips';
    const reflect = () => {
      if (node.open) set.add(id); else set.delete(id);
      text.textContent = node.open ? 'Verberg tips' : 'Toon tips';
      blur.hidden = node.open;
    };
    reflect();
    node.addEventListener('toggle', reflect);
    return group;
  }
  node.open = set.has(id);
  node.addEventListener('toggle', () => {
    if (node.open) set.add(id); else set.delete(id);
  });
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
  const locationInfo = [infoLine('pin', 'Startplek', entry.where), infoLine('key', 'Vereisten', entry.requires)];
  if (entry.priority) locationInfo.push(infoLine('clock', 'Goed om te weten', entry.priority));
  const actions = el('div', 'detail-actions', addButton(entry));
  actions.id = 'detail-actions';
  return el('article', 'detail',
    link('#' + previous.id, 'back-link', icon('back'), previous.label),
    el('div', 'detail-head', el('h1', 'detail-title', entry.title),
      el('p', 'detail-intro', entry.summary), actions),
    el('dl', 'detail-info', ...locationInfo),
    el('section', 'detail-body', el('h2', '', 'Zo begin je'),
      el('ol', 'steps', ...entry.steps.map(step => el('li', '', step)))),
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
  document.title = (entry?.title || categories[route.section]?.label || 'Gids') + ' · Leonida Gids';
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
    document.getElementById('recommendations-mount')?.replaceChildren(activityList(featuredEntries().slice(0, 4)));
    updateProgress();
  } else if (route.detail) {
    const entry = entries.get(route.detail);
    if (entry) document.getElementById('detail-actions')?.replaceChildren(addButton(entry));
  } else {
    const items = route.section === 'must-do' ? featuredEntries()
      : guide.entries.filter(entry => entry.category === route.section);
    document.getElementById('catalog-mount')?.replaceChildren(activityList(items, true));
  }
  const filterToFocus = nextFilter || focusFilter;
  if (filterToFocus) ui.screen.querySelector('[data-filter="' + filterToFocus + '"]')?.focus({ preventScroll: true });
  else if (focusAction) {
    const control = ui.screen.querySelector('[data-list-action="' + CSS.escape(focusAction) + '"]')
      || ui.screen.querySelector('[data-filter][aria-pressed="true"]');
    control?.focus({ preventScroll: true });
  }
}

ui['show-code'].append(icon('eye'));
ui['show-code'].setAttribute('aria-pressed', 'false');
ui.logout.append(icon('signOut'));
ui.logout.addEventListener('click', () => signOut('', { revoke: true }));
ui['show-code'].addEventListener('click', () => {
  const reveal = ui['access-code'].type === 'password';
  ui['access-code'].type = reveal ? 'text' : 'password';
  ui['show-code'].replaceChildren(icon(reveal ? 'eyeOff' : 'eye'));
  ui['show-code'].setAttribute('aria-label', reveal ? 'Toegangscode verbergen' : 'Toegangscode tonen');
  ui['show-code'].setAttribute('aria-pressed', String(reveal));
});
ui['access-code'].addEventListener('input', () => setLoginError());

ui['login-form'].addEventListener('submit', async event => {
  event.preventDefault();
  if (checking) return;
  checking = true;
  setLoginBusy(true);
  setLoginError();
  try {
    const { token: credential } = await api('/session', { method: 'POST', body: { code: ui['access-code'].value } }, null);
    token = credential;
    await unlock(token);
    storage.write(token);
    ui['login-form'].reset();
  } catch (error) {
    token = null;
    storage.write(null);
    setLoginError(error.status === 401
      ? 'Deze toegangscode klopt niet. Controleer de code en probeer het opnieuw.'
      : 'De gids is tijdelijk niet bereikbaar. Probeer het zo opnieuw.');
  } finally {
    setLoginBusy(false);
    checking = false;
  }
});

window.addEventListener('hashchange', () => renderPage(true));
window.addEventListener('focus', refreshList);
document.addEventListener('visibilitychange', refreshList);
window.addEventListener('online', refreshList);
window.addEventListener('storage', event => {
  if (event.key === storageKey && !event.newValue && token) signOut();
});
document.querySelector('.skip-link').addEventListener('click', event => {
  if (!guide) return;
  event.preventDefault();
  ui.screen.focus();
});
setInterval(refreshList, 15000);

if (token) {
  checking = true;
  setLoginBusy(true);
  unlock(token).catch(error => {
    if (error.status === 401) signOut('Je sessie is verlopen. Open de gids opnieuw met je code.');
    else showGate('De gids is tijdelijk niet bereikbaar. Probeer het zo opnieuw.', false);
  }).finally(() => {
    checking = false;
    setLoginBusy(false);
  });
}
