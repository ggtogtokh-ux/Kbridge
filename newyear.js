// Шинэ жилийн санал хураалт: vote.html хуудсыг ажиллуулна
(() => {
  const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
  const API = LOCAL ? '/nyvote' : 'https://asia-northeast3-k-bridge-684ca.cloudfunctions.net/nyvote';
  const CATS = ['leader', 'club', 'member'];
  const S = {
    mn: {
      title: 'Оны шилдгээ сонгоорой',
      sub: 'Ангилал бүрт нэг санал өгнө. Ялагчдыг шинэ жилийн үдэшлэг дээр тодруулна.',
      leader: 'Шилдэг Leader', club: 'Шилдэг Club', member: 'Шилдэг Member',
      votes: (n) => `${n} санал`, pick: 'Нэгийг сонгоод саналаа өгөөрэй. Өгсөн саналыг өөрчлөх боломжгүй.',
      find: 'Гишүүний нэрээр хайгаад сонгоорой. Өгсөн саналыг өөрчлөх боломжгүй.',
      ph: 'Нэрээр хайх', none: 'Ийм нэртэй гишүүн олдсонгүй. Апп дээрх нэрээр нь хайгаарай.',
      go: (n) => `${n}: саналаа өгөх`, sending: 'Илгээж байна', done: (n) => `Таны санал: ${n}`, next: (n) => `Дараагийнх: ${n}`, all: 'Та гурван ангилалд бүгдэд нь саналаа өглөө. Баярлалаа.', voted: 'Та энэ ангилалд саналаа өгсөн байна.',
      top: 'Одоогийн дүн', empty: 'Одоогоор санал ороогүй байна.', soon: 'Санал хураалт удахгүй нээгдэнэ.',
      closed: 'Санал хураалт дууслаа', noList: 'Нэр дэвшигч бүртгэгдээгүй байна.', loading: 'Ачаалж байна',
      best: (c) => `2026-2027 оны ${c}`, left: 'Үлдсэн хугацаа', vote: 'Санал өгөх', chart: 'Санал хураалтын дүн', total: 'нийт санал', gap: (n) => `Зөрүү: ${n} санал`, tie: 'Тэнцүү байна', rest: 'Бусад', win: 'Ялагч', lead: 'Тэргүүлж байна', place: (n) => `${n}-р байр`, dot: 'Нэг цэг нь нийт саналын 1%', big: 'Том дэлгэцээр харах',
      foot: 'Нэг төхөөрөмжөөс ангилал бүрт нэг санал авна.',
      e_net: 'Холбогдож чадсангүй. Интернэтээ шалгаад дахин оролдоорой.', retry: 'Дахин оролдох',
      e_limit: 'Энэ сүлжээнээс хэт олон санал ирсэн байна. Гар утасныхаа датагаар оролдоорой.',
      e_closed: 'Санал хураалт хаагдсан байна.', e_gone: 'Энэ нэр дэвшигч жагсаалтад алга. Өөр нэр сонгоорой.',
    },
    ko: {
      title: '올해의 베스트를 뽑아주세요',
      sub: '부문마다 한 표씩 투표할 수 있어요. 수상자는 신년 파티에서 발표합니다.',
      leader: '베스트 리더', club: '베스트 클럽', member: '베스트 멤버',
      votes: (n) => `${n}표`, pick: '한 명을 선택하고 투표하세요. 투표 후에는 변경할 수 없습니다.',
      find: '회원 이름을 검색해 선택하세요. 투표 후에는 변경할 수 없습니다.',
      ph: '이름 검색', none: '해당 이름의 회원이 없습니다. 앱에 등록된 이름으로 검색해 주세요.',
      go: (n) => `${n}에게 투표하기`, sending: '전송 중', done: (n) => `내 투표: ${n}`, next: (n) => `다음: ${n}`, all: '세 부문 모두 투표하셨습니다. 감사합니다.', voted: '이 부문에 이미 투표하셨습니다.',
      top: '현재 순위', empty: '아직 투표가 없습니다.', soon: '투표가 곧 시작됩니다.',
      closed: '투표가 종료되었습니다', noList: '등록된 후보가 없습니다.', loading: '불러오는 중',
      best: (c) => `2026-2027 ${c}`, left: '남은 시간', vote: '투표하기', chart: '개표 현황', total: '총 투표수', gap: (n) => `${n}표 차`, tie: '동률', rest: '기타', win: '당선', lead: '1위', place: (n) => `${n}위`, dot: '점 하나는 전체 투표의 1%입니다', big: '큰 화면으로 보기',
      foot: '기기 한 대당 부문별로 한 표만 가능합니다.',
      e_net: '연결하지 못했습니다. 인터넷을 확인하고 다시 시도해 주세요.', retry: '다시 시도',
      e_limit: '이 네트워크에서 투표가 너무 많습니다. 모바일 데이터로 시도해 주세요.',
      e_closed: '투표가 종료되었습니다.', e_gone: '후보 목록에 없습니다. 다른 후보를 선택해 주세요.',
    },
    en: {
      title: 'Pick the best of the year',
      sub: 'You get one vote in each category. Winners are announced at the New Year party.',
      leader: 'Best Leader', club: 'Best Club', member: 'Best Member',
      votes: (n) => `${n} ${n === 1 ? 'vote' : 'votes'}`, pick: 'Choose one and vote. You can\'t change your vote afterwards.',
      find: 'Search for a member by name. You can\'t change your vote afterwards.',
      ph: 'Search by name', none: 'No member with that name. Try the name they use in the app.',
      go: (n) => `Vote for ${n}`, sending: 'Sending', done: (n) => `Your vote: ${n}`, next: (n) => `Next: ${n}`, all: 'You have voted in all three categories. Thank you.', voted: 'You have already voted in this category.',
      top: 'Current standings', empty: 'No votes yet.', soon: 'Voting opens soon.',
      closed: 'Voting has ended', noList: 'No nominees yet.', loading: 'Loading',
      best: (c) => `${c} 2026-2027`, left: 'Time left', vote: 'Vote', chart: 'Live results', total: 'total votes', gap: (n) => `Lead: ${n} ${n === 1 ? 'vote' : 'votes'}`, tie: 'Tied', rest: 'Others', win: 'Winner', lead: 'Leading', place: (n) => `#${n}`, dot: 'Each dot is 1% of all votes', big: 'Open the big screen',
      foot: 'One vote per category from each device.',
      e_net: 'Couldn\'t connect. Check your internet and try again.', retry: 'Try again',
      e_limit: 'Too many votes from this network. Try using mobile data.',
      e_closed: 'Voting has ended.', e_gone: 'This nominee is no longer listed. Choose another.',
    },
  };

  const root = document.getElementById('vote');
  if (!root) return;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* хувийн горим */ } },
  };
  let device = store.get('ny27_device');
  if (!device) {
    device = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
    store.set('ny27_device', device);
  }
  // Санал хураалтыг шинээр эхлүүлбэл (round өөрчлөгдвөл) өмнөх тэмдэглэгээг тооцохгүй
  let mine = {}, round = 0;
  try { const m = JSON.parse(store.get('ny27_votes_r4')); if (m) { mine = m.mine || {}; round = m.round || 0; } } catch { /* эвдэрсэн утга */ }

  let view = location.hash === '#results' ? 'chart' : 'vote', cat = 'leader', data = null, failed = false, chosen = null, error = '', busy = false, skew = 0, ended = 0, query = '', found = null;
  const t = () => S[document.documentElement.lang] || S.mn;

  // Нэрсийг хэрэглэгчид өөрсдөө бичдэг тул зөвхөн textContent-оор оруулна
  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in n ? (n[k] = v) : n.setAttribute(k, v);
    n.append(...kids.filter((x) => x != null));
    return n;
  }
  async function api(body) {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json();
    if (!r.ok) throw Object.assign(new Error(j.error), { code: j.error });
    return j;
  }

  function picture(c) {
    const letter = () => el('span', { className: 'ny-pic', 'aria-hidden': 'true' }, [...c.name][0].toUpperCase());
    if (!c.image) return letter();
    const img = el('img', { className: 'ny-pic', alt: '', loading: 'lazy', referrerPolicy: 'no-referrer' });
    img.onerror = () => img.replaceWith(letter());
    img.src = c.image;
    return img;
  }
  function row(c, { votes, max, button }) {
    const kids = [
      votes ? el('span', { className: 'ny-bar', style: `width:${(votes / max) * 100}%` }) : null,
      picture(c),
      el('span', { className: 'ny-name' }, c.name),
      votes != null ? el('span', { className: 'ny-num' }, t().votes(votes)) : null,
    ];
    if (!button) return el('div', { className: `ny-row${mine[cat] === c.name ? ' mine' : ''}` }, ...kids);
    return el('button', {
      type: 'button', className: 'ny-row', 'aria-pressed': String(chosen?.id === c.id), 'data-id': c.id,
      onclick: () => { chosen = c; error = ''; paint(); },
    }, ...kids);
  }
  function card(c, votes, button) {
    const props = button ? {
      type: 'button', className: 'ny-card', 'aria-pressed': String(chosen?.id === c.id), 'data-id': c.id,
      onclick: () => { chosen = c; error = ''; paint(); },
    } : { className: `ny-card${mine[cat] === c.name ? ' mine' : ''}` };
    return el(button ? 'button' : 'div', props, picture(c), el('span', { className: 'ny-name' }, c.name),
    c.clubs.length ? el('span', { className: 'ny-club' }, c.clubs.join(', ')) : null,
    el('span', { className: 'ny-num' }, t().votes(votes)));
  }
  const list = (rows) => el('ul', { className: 'ny-list' }, ...rows.map((r) => el('li', {}, r)));

  // Санал өгсний дараа ч бүх нэр дэвшигч харагдана, олон саналтай нь эхэндээ
  function everyone(button) {
    const votes = Object.fromEntries(data.results[cat].map((r) => [r.id, r.votes]));
    const max = Math.max(1, ...Object.values(votes));
    let all = data[cat === 'leader' ? 'leaders' : 'clubs'];
    if (!button) all = [...all].sort((a, b) => (votes[b.id] || 0) - (votes[a.id] || 0));
    const items = list(all.map((c) => (cat === 'leader' ? card(c, votes[c.id] || 0, button) : row(c, { votes: votes[c.id] || 0, max, button }))));
    if (cat === 'leader') items.classList.add('ny-cards');
    return items;
  }
  function standings(limit) {
    if (cat !== 'member') return everyone(false);
    const res = data.results[cat];
    if (!res.length) return el('p', { className: 'ny-note' }, t().empty);
    return list(res.slice(0, limit).map((r) => row(r, { votes: r.votes, max: res[0].votes })));
  }

  // Сонгуулийн график: 100 цэгийн хагас дугуй, тэргүүлэгч хоёр, бусад байр
  const COLORS = ['#E5262C', '#2F7BFF', '#C98A12', '#17976A', '#E0669B', '#9B6BFF'], REST = '#6E6467';
  const hues = { leader: new Map(), club: new Map(), member: new Map() };
  const pct = (v, total) => { const x = (v / total) * 100; return x >= 99.95 ? '100%' : `${x.toFixed(1)}%`; };
  const seats = (() => {
    const radii = [74, 93, 112, 131, 150], sum = radii.reduce((a, b) => a + b), pts = [];
    let left = 100;
    radii.forEach((r, i) => {
      const n = i === radii.length - 1 ? left : Math.round((100 * r) / sum); left -= n;
      for (let k = 0; k < n; k++) { const a = Math.PI * (1 - k / (n - 1)); pts.push({ a, r, x: 165 + r * Math.cos(a), y: 160 - r * Math.sin(a) }); }
    });
    return pts.sort((p, q) => q.a - p.a || p.r - q.r);
  })();
  function hemicycle(parts, total) {
    // Хувийг 100 цэгт хамгийн том үлдэгдлийн аргаар хуваарилна
    const raw = parts.map((p) => (p.votes * 100) / total), n = raw.map(Math.floor);
    let left = 100 - n.reduce((a, b) => a + b, 0);
    raw.map((v, i) => [v - n[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { n[i]++; left--; } });
    const fill = parts.flatMap((p, i) => Array(n[i]).fill(p.color));
    const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 330 170'); svg.setAttribute('aria-hidden', 'true');
    seats.forEach((s, i) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', s.x); c.setAttribute('cy', s.y); c.setAttribute('r', 7.1); c.setAttribute('fill', fill[i] || '#30262A');
      svg.append(c);
    });
    return el('div', { className: 'ny-hall' }, svg, el('p', {}, el('strong', {}, String(total)), t().total));
  }
  function chart() {
    const s = t(), res = data.results[cat], total = data.totals[cat], ended = data.status === 'closed';
    const big = el('a', { className: 'ny-big', href: 'results.html' }, s.big);
    if (!total) return [el('p', { className: 'ny-note' }, data.status === 'soon' ? s.soon : s.empty), hemicycle([], 0), big];
    // Байр солигдсон ч өнгө нь хэвээр
    const top = res.slice(0, COLORS.length), map = hues[cat], ids = new Set(top.map((c) => c.id));
    [...map.keys()].forEach((id) => { if (!ids.has(id)) map.delete(id); });
    top.forEach((c) => { if (!map.has(c.id)) { const used = new Set(map.values()); map.set(c.id, COLORS.find((x) => !used.has(x))); } });
    const hue = (c) => map.get(c.id) || REST, rank = (c) => res.findIndex((r) => r.votes === c.votes) + 1;
    const [a, b] = res, tie = b && a.votes === b.votes;
    const flag = (c) => (rank(c) > 1 ? s.place(rank(c)) : ended ? s.win : tie ? s.tie : s.lead);
    const rest = total - top.reduce((n, c) => n + c.votes, 0);
    const side = (c) => el('div', { className: 'ny-side', style: `--c:${hue(c)}` }, picture(c), el('div', {},
      el('span', { className: `ny-flag${ended && rank(c) === 1 ? ' win' : ''}` }, flag(c)),
      el('span', { className: 'ny-name' }, c.name), el('strong', {}, pct(c.votes, total)), el('span', { className: 'ny-num' }, s.votes(c.votes))));
    return [
      hemicycle([a, ...top.slice(2), { votes: rest }, ...(b ? [b] : [])].map((c) => ({ votes: c.votes, color: c.id ? hue(c) : REST })), total),
      b ? el('p', { className: 'ny-gap' }, tie ? s.tie : s.gap(a.votes - b.votes)) : null,
      el('div', { className: 'ny-duel' }, side(a), b ? side(b) : null),
      res.length > 2 ? list(res.slice(2).map((c) => el('div', { className: 'ny-row ny-place', style: `--c:${hue(c)}` },
        picture(c), el('span', { className: 'ny-name' }, el('small', {}, flag(c)), c.name),
        el('span', { className: 'ny-share' }, el('strong', {}, pct(c.votes, total)), s.votes(c.votes)),
        el('span', { className: 'ny-line' }, el('i', { style: `width:${(c.votes / a.votes) * 100}%` }))))) : null,
      el('p', { className: 'ny-dot' }, s.dot + (rest > 0 ? `. ${s.rest}: ${pct(rest, total)}` : '')), big,
    ];
  }

  const modes = el('div', { className: 'ny-modes' });
  function setView(v) {
    view = v; chosen = null; error = '';
    history.replaceState(null, '', v === 'chart' ? '#results' : location.pathname + location.search);
    paint(); modes.children[v === 'chart' ? 1 : 0].focus({ preventScroll: true });
    if (v === 'chart') refresh();
  }

  const panel = el('div', { className: 'ny-panel', role: 'tabpanel', id: 'ny-panel' });
  const tabs = el('div', { className: 'ny-tabs', role: 'tablist' });
  const title = el('h2'), sub = el('p'), foot = el('p', { className: 'ny-foot' });
  const search = el('input', { className: 'ny-search', type: 'search', autocomplete: 'off', maxLength: 60 });
  const hits = el('div', { 'aria-live': 'polite' });
  let timer, seq = 0;
  search.addEventListener('input', () => {
    query = search.value.trim(); clearTimeout(timer);
    const id = ++seq;
    if (query.length < 2) { found = null; paintHits(); return; }
    timer = setTimeout(async () => {
      try {
        const r = await api({ action: 'search', q: query });
        if (id === seq) { found = r.members; error = ''; paintHits(); }
      } catch { if (id === seq) { error = t().e_net; paint(); } }
    }, 250);
  });
  function paintHits() {
    hits.replaceChildren();
    if (!found) return;
    hits.append(found.length ? list(found.map((m) => row(m, { button: true }))) : el('p', { className: 'ny-note' }, t().none));
  }

  function go(k) {
    cat = k; chosen = null; error = ''; found = null; search.value = ''; seq++; paint();
    tabs.children[CATS.indexOf(k)].focus({ preventScroll: true });
  }

  async function cast() {
    const c = chosen, k = cat;
    busy = true; error = ''; paint();
    try {
      const r = await api({ action: 'cast', category: k, id: c.id, device });
      if (r.round > round) { mine = {}; round = r.round; }
      mine[k] = c.name;
    } catch (e) {
      if (e.code === 'already_voted') mine[k] = mine[k] || true;
      else error = { closed: t().e_closed, network_limit: t().e_limit, not_found: t().e_gone }[e.code] || t().e_net;
    }
    busy = false;
    if (mine[k]) { store.set('ny27_votes_r4', JSON.stringify({ round, mine })); chosen = null; found = null; search.value = ''; }
    await refresh();
    if (mine[k]) tabs.scrollIntoView({ block: 'start' });
  }

  function paint() {
    const s = t();
    const focusId = document.activeElement?.dataset?.id;
    const typing = document.activeElement === search;
    title.textContent = data?.status === 'closed' ? s.closed : s.title;
    sub.hidden = foot.hidden = data?.status === 'closed';
    sub.textContent = s.sub; foot.textContent = s.foot; search.placeholder = s.ph; search.setAttribute('aria-label', s.ph);
    document.title = `${s.title} | K-Bridge`;
    document.querySelectorAll('.langs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === document.documentElement.lang)));
    modes.replaceChildren(...['vote', 'chart'].map((v) => el('button', { type: 'button', 'aria-pressed': String(v === view), onclick: () => { if (v !== view) setView(v); } }, s[v])));
    tabs.replaceChildren(...CATS.map((k) => el('button', {
      type: 'button', className: 'ny-tab', role: 'tab', 'aria-selected': String(k === cat), 'aria-controls': 'ny-panel',
      onclick: () => { if (k !== cat) go(k); },
    }, (mine[k] ? '✓ ' : '') + s[k], data ? el('small', {}, s.votes(data.totals[k])) : null)));

    const out = [];
    if (!data) {
      out.push(el('p', { className: 'ny-note' }, failed ? s.e_net : s.loading));
      if (failed) out.push(el('button', { type: 'button', className: 'ny-go', onclick: refresh }, s.retry));
    } else if (view === 'chart') {
      out.push(...chart());
    } else if (data.status === 'soon') {
      out.push(el('p', { className: 'ny-note' }, s.soon));
      if (cat !== 'member') out.push(everyone(false));
    } else if (data.status === 'closed') {
      const res = data.results[cat];
      const winners = res.filter((r) => r.votes === res[0].votes);
      if (winners.length) out.push(el('div', { className: `ny-win${cat === 'club' ? ' sq' : ''}` }, el('span', {}, s.best(s[cat])),
        el('div', { className: 'ny-winners' }, ...winners.map((w) => el('div', {}, picture(w), el('strong', {}, w.name)))), el('span', {}, s.votes(winners[0].votes))));
      out.push(standings(10));
    } else if (mine[cat]) {
      out.push(el('p', { className: 'ny-note done' }, typeof mine[cat] === 'string' ? s.done(mine[cat]) : s.voted));
      const next = CATS.find((k) => !mine[k]);
      out.push(next ? el('button', { type: 'button', className: 'ny-next', onclick: () => { go(next); tabs.scrollIntoView({ block: 'start' }); } }, s.next(s[next]))
        : el('p', { className: 'ny-note' }, s.all));
      if (!next) out.push(el('button', { type: 'button', className: 'ny-next', onclick: () => { setView('chart'); modes.scrollIntoView({ block: 'start' }); } }, s.chart));
      out.push(el('p', { className: 'ny-sub' }, s.top), standings(10));
    } else {
      const send = chosen && el('button', { type: 'button', className: 'ny-go', disabled: busy, onclick: cast }, busy ? s.sending : s.go(chosen.name));
      if (cat === 'member') {
        paintHits();
        out.push(el('p', { className: 'ny-note' }, s.find), search, hits, send);
        out.push(el('p', { className: 'ny-sub' }, s.top), standings(5));
      } else {
        const all = data[cat === 'leader' ? 'leaders' : 'clubs'];
        out.push(el('p', { className: 'ny-note' }, all.length ? s.pick : s.noList));
        out.push(everyone(true), send);
      }
      if (error) out.push(el('p', { className: 'ny-err', role: 'alert' }, error));
    }
    panel.replaceChildren(...out.filter(Boolean));
    if (typing) search.focus({ preventScroll: true });
    else if (focusId) panel.querySelector(`[data-id="${focusId}"]`)?.focus({ preventScroll: true });
  }

  const clock = el('strong'), clockLabel = el('span'), timerBox = el('div', { className: 'ny-timer', role: 'timer', hidden: true }, clockLabel, clock);
  function tick() {
    const left = data?.status === 'open' && data.endsAt ? Math.max(0, Math.ceil((data.endsAt - skew - Date.now()) / 1000)) : null;
    timerBox.hidden = left == null;
    if (left == null) return;
    const text = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    if (clock.textContent !== text) clock.textContent = text;
    clockLabel.textContent = t().left;
    timerBox.classList.toggle('last', left <= 60);
    if (left === 0 && ended !== data.endsAt) { ended = data.endsAt; setTimeout(refresh, 400); }
  }
  // Ялагч гармагц нэг удаа салют, конфетти буудна
  const fxCanvas = el('canvas', { className: 'ny-fx', 'aria-hidden': 'true' });
  let partied = 0;
  function party() {
    const key = data?.status === 'closed' && CATS.some((k) => data.totals[k]) ? `r${data.round}` : 0;
    if (key === partied) return;
    partied = key;
    if (!key || !window.Celebrate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.body.append(fxCanvas);
    const fx = window.Celebrate(fxCanvas);
    fx.start(); setTimeout(fx.ease, 7000); setTimeout(() => fxCanvas.remove(), 16000);
    tabs.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  async function refresh() {
    try { data = await api({ action: 'state' }); skew = data.now ? data.now - Date.now() : 0; if (data.round > round) { round = data.round; mine = {}; } failed = false; } catch { failed = true; }
    paint(); tick(); party();
  }

  const snow = el('div', { className: 'ny-snow', 'aria-hidden': 'true' }, ...Array.from({ length: 22 }, (_, i) =>
    el('i', { style: `left:${(i * 37) % 100}%;animation-duration:${11 + (i * 7) % 9}s;animation-delay:-${(i * 5) % 19}s` })));
  root.append(
    el('div', { className: 'ny-stage' }, el('img', { src: 'newyear-stage.jpg', alt: '' })), snow,
    el('div', { className: 'ny-in' },
      el('div', { className: 'ny-head' }, el('div', { className: 'ny-year' }, '2026-2027'), title, sub), timerBox, modes, tabs, panel, foot));

  document.querySelectorAll('.langs button').forEach((b) => {
    b.onclick = () => { document.documentElement.lang = b.dataset.lang; paint(); };
  });
  paint(); refresh(); setInterval(tick, 200);
  // Хуудас харагдаж байх үед л дүнг шинэчилнэ. Сонголт хийж байх үед дэлгэцийг хөдөлгөхгүй
  setInterval(() => { if (!document.hidden && !busy && !chosen && document.activeElement !== search) refresh(); }, 15000);
  setInterval(() => { if (!document.hidden && view === 'chart') refresh(); }, 5000);
})();
