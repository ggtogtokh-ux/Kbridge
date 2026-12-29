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
  let mine = {};
  try { mine = JSON.parse(store.get('ny27_votes')) || {}; } catch { /* эвдэрсэн утга */ }

  let cat = 'leader', data = null, failed = false, chosen = null, error = '', busy = false, query = '', found = null;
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
    c.bio ? el('span', { className: 'ny-bio' }, c.bio) : null,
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
      await api({ action: 'cast', category: k, id: c.id, device });
      mine[k] = c.name;
    } catch (e) {
      if (e.code === 'already_voted') mine[k] = mine[k] || true;
      else error = { closed: t().e_closed, network_limit: t().e_limit, not_found: t().e_gone }[e.code] || t().e_net;
    }
    busy = false;
    if (mine[k]) { store.set('ny27_votes', JSON.stringify(mine)); chosen = null; found = null; search.value = ''; }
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
    tabs.replaceChildren(...CATS.map((k) => el('button', {
      type: 'button', className: 'ny-tab', role: 'tab', 'aria-selected': String(k === cat), 'aria-controls': 'ny-panel',
      onclick: () => { if (k !== cat) go(k); },
    }, (mine[k] ? '✓ ' : '') + s[k], data ? el('small', {}, s.votes(data.totals[k])) : null)));

    const out = [];
    if (!data) {
      out.push(el('p', { className: 'ny-note' }, failed ? s.e_net : s.loading));
      if (failed) out.push(el('button', { type: 'button', className: 'ny-go', onclick: refresh }, s.retry));
    } else if (data.status === 'soon') {
      out.push(el('p', { className: 'ny-note' }, s.soon));
      if (cat !== 'member') out.push(everyone(false));
    } else if (data.status === 'closed') {
      const res = data.results[cat];
      const winners = res.filter((r) => r.votes === res[0].votes);
      if (winners.length) out.push(el('div', { className: 'ny-win' }, el('span', {}, s[cat]),
        ...winners.map((w) => el('strong', {}, w.name)), el('span', {}, s.votes(winners[0].votes))));
      out.push(standings(10));
    } else if (mine[cat]) {
      out.push(el('p', { className: 'ny-note done' }, typeof mine[cat] === 'string' ? s.done(mine[cat]) : s.voted));
      const next = CATS.find((k) => !mine[k]);
      out.push(next ? el('button', { type: 'button', className: 'ny-next', onclick: () => { go(next); tabs.scrollIntoView({ block: 'start' }); } }, s.next(s[next]))
        : el('p', { className: 'ny-note' }, s.all));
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

  async function refresh() {
    try { data = await api({ action: 'state' }); failed = false; } catch { failed = true; }
    paint();
  }

  const snow = el('div', { className: 'ny-snow', 'aria-hidden': 'true' }, ...Array.from({ length: 22 }, (_, i) =>
    el('i', { style: `left:${(i * 37) % 100}%;animation-duration:${11 + (i * 7) % 9}s;animation-delay:-${(i * 5) % 19}s` })));
  root.append(
    el('div', { className: 'ny-stage' }, el('img', { src: 'newyear-stage.jpg', alt: '' })), snow,
    el('div', { className: 'ny-in' },
      el('div', { className: 'ny-head' }, el('div', { className: 'ny-year' }, '2027'), title, sub), tabs, panel, foot));

  document.querySelectorAll('.langs button').forEach((b) => {
    b.onclick = () => { document.documentElement.lang = b.dataset.lang; paint(); };
  });
  paint(); refresh();
  // Хуудас харагдаж байх үед л дүнг шинэчилнэ. Сонголт хийж байх үед дэлгэцийг хөдөлгөхгүй
  setInterval(() => { if (!document.hidden && !busy && !chosen && document.activeElement !== search) refresh(); }, 15000);
})();
