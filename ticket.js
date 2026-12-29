// Бүртгэл, тасалбар, удирдлага, хаалганы хуудсуудын нийтлэг хэсэг
const $ = (id) => document.getElementById(id);
// Хэл: монгол бичвэр өөрөө түлхүүр болно. ticket-ko.js ачаалсан хуудсанд л солигдоно
const LANG = (() => {
  if (!window.TICKET_KO) return 'mn';
  const q = new URLSearchParams(location.search).get('lang');
  try { if (q === 'ko' || q === 'mn') localStorage.setItem('ny27_lang', q); return localStorage.getItem('ny27_lang') === 'ko' ? 'ko' : 'mn'; } catch { return q === 'ko' ? 'ko' : 'mn'; }
})();
const T = (s, v = {}) => ((LANG === 'ko' && Object.hasOwn(window.TICKET_KO, s) && window.TICKET_KO[s]) || s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); if (typeof props.textContent === 'string') n.textContent = T(props.textContent); n.append(...kids.filter((k) => k != null)); return n; };
const DAYS = { Даваа: '월요일', Мягмар: '화요일', Лхагва: '수요일', Пүрэв: '목요일', Баасан: '금요일', Бямба: '토요일', Ням: '일요일' };
const when = (s) => (LANG === 'ko' ? s.replace(/Даваа|Мягмар|Лхагва|Пүрэв|Баасан|Бямба|Ням/g, (d) => DAYS[d]) : s);
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
async function api(action, body = {}) {
  const r = await fetch(LOCAL ? '/nyticket' : 'https://asia-northeast3-k-bridge-684ca.cloudfunctions.net/nyticket', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, action }), signal: AbortSignal.timeout(15000),
  });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error(j.error), { code: j.error });
  return j;
}
const won = (n) => (n ? T('{n} вон', { n: n.toLocaleString('en-US') }) : T('Үнэгүй'));
const num = (n) => `№${String(n).padStart(3, '0')}`;
const NET = T('Холбогдож чадсангүй. Интернэтээ шалгаад дахин оролдоорой.');
const ticketUrl = (token) => `${LOCAL ? location.origin : 'https://k-bridge.app'}/ticket.html#${token}`;
// Энэ утсаар бүртгүүлсэн тасалбарууд. Хуучин хувилбар зөвхөн нэгийг санадаг байсан
const MINE = {
  list() {
    try {
      const a = JSON.parse(localStorage.getItem('ny27_tickets') || '[]'), old = localStorage.getItem('ny27_ticket');
      if (old && !a.some((t) => t.token === old)) a.push({ token: old, name: '' });
      return a.filter((t) => t && /^[a-f0-9]{32}$/.test(t.token));
    } catch { return []; }
  },
  add(token, name) { try { localStorage.setItem('ny27_tickets', JSON.stringify([...this.list().filter((t) => t.token !== token), { token, name }])); } catch { /* хувийн горим */ } },
};
async function copy(text, button) {
  const old = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = T('Хуулсан'); } catch { prompt(T('Хуулж аваарай'), text); }
  setTimeout(() => { button.textContent = old; }, 1600);
}
function qr(text) {
  const { size, data } = QRMake(text, { errorCorrectionLevel: 'M' }).modules, NS = 'http://www.w3.org/2000/svg', q = 3;
  let d = '';
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[y * size + x]) d += `M${x + q} ${y + q}h1v1h-1z`;
  const svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  svg.setAttribute('viewBox', `0 0 ${size + q * 2} ${size + q * 2}`); svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', T('Орох QR код'));
  path.setAttribute('d', d); path.setAttribute('fill', '#14090B'); svg.append(path);
  return svg;
}
const icon = (d) => { const NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ic'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p); return s; };
const ICONS = { time: 'M7 3v4M17 3v4M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z', place: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z' };
ICONS.metro = 'M8 3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM5 11h14M8.500 14h.01M15.500 14h.01M8 17l-2 4M16 17l2 4';
const mapUrl = (t) => `https://map.naver.com/p/search/${encodeURIComponent(t.place)}`;
// Үдэшлэгийн огноо, хаяг, метро
const LINES = { 1: '#0052A4', 2: '#00A84D', 3: '#EF7C1C', 4: '#00A5DE', 5: '#996CAC', 6: '#CD7C2F', 7: '#747F00', 8: '#E6186C', 9: '#BDB092' };
function facts(t) {
  const tools = el('div', { className: 'tools' });
  const [addr] = (t.address || '').split('\n'); // эхний мөр нь солонгос хаяг, таксинд болон газрын зурагт хуулж тавихад зориулав
  if (addr) { const b = el('button', { type: 'button', textContent: 'Хаяг хуулах' }); b.onclick = () => copy(addr, b); tools.append(b); }
  tools.append(el('a', { href: mapUrl(t), target: '_blank', rel: 'noopener', textContent: 'Газрын зураг' }));
  const lines = (t.subway || '').split(/[\s,]+/).filter(Boolean);
  return [t.time && el('li', {}, icon(ICONS.time), el('div', {}, el('b', { textContent: when(t.time) }))),
    t.place && el('li', {}, icon(ICONS.place), el('div', {}, el('b', { textContent: t.place }), t.address ? el('span', { textContent: t.address }) : null, tools)),
    t.station && el('li', {}, icon(ICONS.metro), el('div', {}, el('b', { textContent: t.station }),
      el('div', { className: 'metro' }, ...lines.map((n) => { const i = el('i', { textContent: n }); i.style.background = LINES[n] || '#55484A'; return i; }),
        lines.length ? el('span', { textContent: '-р шугам' }) : null, t.exit ? el('em', { textContent: T('{n}-р гарц', { n: t.exit }) }) : null),
      t.walk ? el('span', { textContent: t.walk }) : null))].filter(Boolean);
}
// Хуудсан дээрх бэлэн бичвэрийг орчуулж, хэл солих товч гаргана
if (window.TICKET_KO) {
  document.documentElement.lang = LANG; document.title = T(document.title);
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) { const n = walk.currentNode, x = n.data.trim(); if (x && n.parentNode.tagName !== 'SCRIPT') { const y = T(x); if (y !== x) n.data = n.data.replace(x, () => y); } }
  for (const a of ['placeholder', 'aria-label']) document.querySelectorAll(`[${a}]`).forEach((n) => n.setAttribute(a, T(n.getAttribute(a))));
  document.querySelector('[data-langs]').append(...[['mn', 'Монгол'], ['ko', '한국어']].map(([k, name]) => {
    const b = el('button', { type: 'button', textContent: name, lang: k }); b.setAttribute('aria-pressed', String(k === LANG));
    b.onclick = () => { if (k === LANG) return; try { localStorage.setItem('ny27_lang', k); } catch { /* хувийн горим */ } const u = new URL(location.href); u.searchParams.set('lang', k); history.replaceState(null, '', u); location.reload(); };
    return b;
  }));
}
