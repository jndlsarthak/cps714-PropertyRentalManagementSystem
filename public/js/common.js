/* =====================================================================
   PRMS - shared JavaScript used by every page
   - api(): talks to the server
   - initPage(): checks login, draws the navbar + role menu
   - icons and small formatting helpers
   ===================================================================== */

const ROLE_LABELS = {
  admin: 'Admin',
  owner: 'Landlord / Owner',
  manager: 'Property Manager',
  tenant: 'Tenant',
  staff: 'Maintenance Staff',
  contractor: 'Contractor',
};

// One line under the dashboard greeting
const ROLE_TAGLINE = {
  admin: 'Users, listings and maintenance across the whole system.',
  owner: 'Your properties, occupancy and maintenance spending.',
  manager: 'Listings, applications and maintenance for the properties you manage.',
  tenant: 'Find a home, track your applications and manage your rental.',
  staff: 'Your assigned work orders.',
  contractor: 'Your assigned jobs, quotes and ratings.',
};

/* ---------- Icons (simple inline SVG line icons) ---------- */
const ICON_PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  userPlus: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M19 8v6M16 11h6"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M1.5 21c0-3.9 3.4-7 7.5-7s7.5 3.1 7.5 7"/><path d="M16 3.5a4 4 0 0 1 0 9"/><path d="M19 14.5c2.4.9 3.5 3.3 3.5 6.5"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="1.5"/><path d="M9 6h1M14 6h1M9 10h1M14 10h1M9 14h1M14 14h1M10 22v-4h4v4"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  plusSquare: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
  plusCircle: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 21 2M16 7l3 3M18.5 4.5l2 2"/>',
  pie: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.3A9 9 0 0 1 20.7 9H15z"/>',
  dollar: '<path d="M12 2v20"/><path d="M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  clipboard: '<rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 2h6v4H9zM9 12h6M9 16h4"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/>',
  receipt: '<path d="M5 2h14v20l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.5"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  pin: '<path d="M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  bed: '<path d="M2 18V6M2 14h20v4M22 18v-6a3 3 0 0 0-3-3h-8v5"/><circle cx="6.5" cy="10.5" r="2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  shield: '<path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z"/>',
  hardhat: '<path d="M2 18h20M4 18v-3a8 8 0 0 1 16 0v3"/><path d="M10 7V4h4v3"/>',
  arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
};
function icon(name, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;
}

// The menu each role sees after logging in
const MANAGER_MENU = [
  { href: 'manager-listings.html', label: 'My Listings', icon: 'tag' },
  { href: 'listing-form.html', label: 'Create Listing', icon: 'plusCircle' },
  { href: 'manager-applications.html', label: 'Applications', icon: 'file' },
  { href: 'manager-maintenance.html', label: 'Maintenance Requests', icon: 'wrench' },
  { href: 'messages.html', label: 'Messages', icon: 'message', unread: true },
];

const MENUS = {
  admin: [
    { href: 'dashboard.html', label: 'Dashboard', icon: 'grid' },
    { href: 'admin-create-user.html', label: 'Create User', icon: 'userPlus' },
    { href: 'admin-users.html', label: 'Users', icon: 'users' },
    { href: 'admin-listings.html', label: 'All Listings', icon: 'building' },
    { href: 'admin-maintenance.html', label: 'All Maintenance Requests', icon: 'wrench' },
  ],
  owner: [
    { href: 'dashboard.html', label: 'Dashboard', icon: 'grid' },
    { href: 'owner-add-property.html', label: 'Add Property', icon: 'plusSquare' },
    { href: 'owner-properties.html', label: 'My Properties', icon: 'key' },
    { href: 'owner-occupancy.html', label: 'Occupancy & Leases', icon: 'pie' },
    { href: 'owner-spending.html', label: 'Maintenance Spending', icon: 'dollar' },
    // shown only when the owner manages at least one property themselves
    { section: 'Self-managed properties', selfManaged: true },
    ...MANAGER_MENU.map((m) => ({ ...m, selfManaged: true })),
  ],
  manager: [{ href: 'dashboard.html', label: 'Dashboard', icon: 'grid' }, ...MANAGER_MENU],
  tenant: [
    { href: 'dashboard.html', label: 'Dashboard', icon: 'grid' },
    { href: 'listings.html', label: 'Browse Listings', icon: 'search' },
    { href: 'my-applications.html', label: 'My Applications', icon: 'file' },
    { href: 'maintenance-new.html', label: 'New Maintenance Request', icon: 'alert' },
    { href: 'my-requests.html', label: 'My Requests', icon: 'clipboard' },
    { href: 'pay.html', label: 'Pay Rent / Deposit', icon: 'card' },
    { href: 'payments.html', label: 'Payment History', icon: 'receipt' },
    { href: 'messages.html', label: 'Messages', icon: 'message', unread: true },
  ],
  staff: [
    { href: 'dashboard.html', label: 'Dashboard', icon: 'grid' },
    { href: 'workorders.html', label: 'My Work Orders', icon: 'clipboard' },
  ],
  contractor: [
    { href: 'dashboard.html', label: 'Dashboard', icon: 'grid' },
    { href: 'workorders.html', label: 'My Work Orders', icon: 'clipboard' },
  ],
};

// Pages that are not in the menu highlight their "parent" menu item
const MENU_PARENT = { 'listing.html': 'listings.html' };

/* ---------- API helper ---------- */
async function api(method, url, body) {
  const options = { method, headers: {}, credentials: 'same-origin' };
  if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  const res = await fetch(url, options);
  let data = {};
  try { data = await res.json(); } catch (e) { /* empty body */ }
  if (res.status === 401 && url !== '/api/login') {
    location.href = '/index.html';
    throw new Error('Please log in.');
  }
  if (!res.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

/* ---------- Layout ---------- */
function visibleMenu(user) {
  return (MENUS[user.role] || []).filter((item) => !item.selfManaged || user.selfManaged > 0);
}

async function initPage() {
  const { user } = await api('GET', '/api/me');
  window.ME = user;
  renderLayout(user);
  return user;
}

function renderLayout(user) {
  let current = location.pathname.split('/').pop() || 'dashboard.html';
  if (current === 'listing-form.html' && param('id')) current = 'manager-listings.html';
  current = MENU_PARENT[current] || current;

  const topbar = document.getElementById('topbar');
  topbar.className = 'topbar';
  topbar.innerHTML = `
    <div class="topbar-left">
      <button class="menu-toggle" id="menuToggle" aria-label="Open menu">${icon('menu')}</button>
      <a class="brand" href="dashboard.html">PRMS <small>Property Rental Management</small></a>
    </div>
    <div class="topbar-right">
      <div class="user-chip">${esc(user.name)}<span>${esc(ROLE_LABELS[user.role])}</span></div>
      <button class="btn secondary sm" id="logoutBtn">Log out</button>
    </div>`;

  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = visibleMenu(user).map((item) => {
    if (item.section) return `<div class="section">${esc(item.section)}</div>`;
    const count = item.unread && user.unread ? `<span class="count">${user.unread}</span>` : '';
    return `<a href="${item.href}" class="${item.href === current ? 'active' : ''}">${icon(item.icon)}<span class="label">${esc(item.label)}</span>${count}</a>`;
  }).join('');

  // <span data-icon="name"></span> in page HTML becomes an icon
  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon); });

  document.getElementById('logoutBtn').onclick = logout;
  document.getElementById('menuToggle').onclick = () => document.body.classList.toggle('menu-open');
}

async function logout() {
  try { await api('POST', '/api/logout'); } finally { location.href = '/index.html'; }
}

/* ---------- Formatting helpers ---------- */
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function money(n) {
  return '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// SQLite dates are "YYYY-MM-DD" (local) or "YYYY-MM-DD HH:MM:SS" (UTC)
function toDate(s) {
  if (!s) return null;
  return s.length === 10 ? new Date(s + 'T00:00:00') : new Date(s.replace(' ', 'T') + 'Z');
}
function fmtDate(s) {
  const d = toDate(s);
  return d ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—';
}
function fmtDateTime(s) {
  const d = toDate(s);
  return d ? d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—';
}
function daysUntil(s) {
  const d = toDate(s);
  return d ? Math.ceil((d - new Date()) / 86400000) : null;
}

const BADGE_COLORS = {
  Active: 'green', Approved: 'green', Completed: 'green', Paid: 'green',
  Pending: 'yellow', Submitted: 'yellow', Medium: 'yellow', 'Ending soon': 'yellow',
  Assigned: 'blue', Occupied: 'blue', Rent: 'blue',
  Declined: 'red', Suspended: 'red', High: 'red', Expired: 'red',
  Leased: 'purple', Deposit: 'purple',
  Inactive: 'gray', Vacant: 'gray', Low: 'gray',
};
function badge(text) {
  return `<span class="badge ${BADGE_COLORS[text] || 'gray'}">${esc(text)}</span>`;
}

function stars(rating) {
  return `<span class="rating">${Number(rating).toFixed(1)} / 5</span>`;
}

function photo(url, alt) {
  const fallback = `<div class="photo photo-fallback">${icon('home')}</div>`;
  if (!url) return fallback;
  return `<img class="photo" src="${esc(url)}" alt="${esc(alt || 'Listing photo')}" loading="lazy"
           onerror="this.outerHTML='${fallback.replace(/"/g, '&quot;')}'">`;
}

/* ---------- Form + message helpers ---------- */
function showAlert(target, message, type = 'error') {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  el.innerHTML = message ? `<div class="alert ${type}">${esc(message)}</div>` : '';
  if (message) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function formData(form) {
  const data = {};
  for (const [key, value] of new FormData(form).entries()) data[key] = typeof value === 'string' ? value.trim() : value;
  return data;
}

// errors = { fieldName: 'message' }. Returns true when there are no errors.
function setErrors(form, errors) {
  form.querySelectorAll('.field.invalid').forEach((f) => f.classList.remove('invalid'));
  for (const [name, message] of Object.entries(errors)) {
    const input = form.elements[name];
    const field = input && input.closest ? input.closest('.field') : null;
    if (!field) continue;
    let el = field.querySelector('.field-error');
    if (!el) {
      el = document.createElement('div');
      el.className = 'field-error';
      field.appendChild(el);
    }
    el.textContent = message;
    field.classList.add('invalid');
  }
  const first = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
  if (first) first.focus();
  return Object.keys(errors).length === 0;
}

function param(name) {
  return new URLSearchParams(location.search).get(name);
}

function emptyRow(cols, message) {
  return `<tr><td colspan="${cols}" class="empty">${esc(message)}</td></tr>`;
}

function emptyCard(message) {
  return `<div class="card empty">${esc(message)}</div>`;
}

// Disables a button while an async action runs
async function withBusy(button, fn) {
  const html = button.innerHTML;
  button.disabled = true;
  button.textContent = 'Please wait…';
  try { return await fn(); } finally { button.disabled = false; button.innerHTML = html; }
}

// One-time message carried to the next page (e.g. "Listing saved")
function flash(message, type = 'success') {
  try { sessionStorage.setItem('flash', JSON.stringify({ message, type })); } catch (e) { /* ignore */ }
}
function showFlash(target) {
  try {
    const f = JSON.parse(sessionStorage.getItem('flash') || 'null');
    sessionStorage.removeItem('flash');
    if (f) showAlert(target, f.message, f.type);
  } catch (e) { /* ignore */ }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
