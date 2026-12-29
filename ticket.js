// Бүртгэл, тасалбар, удирдлага, хаалганы хуудсуудын нийтлэг хэсэг
const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null)); return n; };
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
async function api(action, body = {}) {
  const r = await fetch(LOCAL ? '/nyticket' : 'https://asia-northeast3-k-bridge-684ca.cloudfunctions.net/nyticket', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, action }), signal: AbortSignal.timeout(15000),
  });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error(j.error), { code: j.error });
  return j;
}
const won = (n) => (n ? `${n.toLocaleString('en-US')} вон` : 'Үнэгүй');
const num = (n) => `№${String(n).padStart(3, '0')}`;
const NET = 'Холбогдож чадсангүй. Интернэтээ шалгаад дахин оролдоорой.';
const ticketUrl = (token) => `${LOCAL ? location.origin : 'https://k-bridge.app'}/ticket.html#${token}`;
async function copy(text, button) {
  const old = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = 'Хуулсан'; } catch { prompt('Хуулж аваарай', text); }
  setTimeout(() => { button.textContent = old; }, 1600);
}
function qr(text) {
  const { size, data } = QRMake(text, { errorCorrectionLevel: 'M' }).modules, NS = 'http://www.w3.org/2000/svg', q = 3;
  let d = '';
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[y * size + x]) d += `M${x + q} ${y + q}h1v1h-1z`;
  const svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  svg.setAttribute('viewBox', `0 0 ${size + q * 2} ${size + q * 2}`); svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'Орох QR код');
  path.setAttribute('d', d); path.setAttribute('fill', '#14090B'); svg.append(path);
  return svg;
}
