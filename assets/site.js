/* 여행계산소 공통 스크립트: 광고, 제휴 링크, 환율 */
/* 옛 주소(pages.dev)나 www로 들어오면 대표 주소 tripcalc.kr로 보내기 */
(function(){var h=location.hostname;if(h==="tripcalc-1ut.pages.dev"||h==="www.tripcalc.kr"){location.replace("https://tripcalc.kr"+location.pathname+location.search+location.hash);}})();
{
const S = window.SITE || {};
const TC = window.TC = {};

TC.CUR = {KRW:'₩',JPY:'¥',USD:'$',EUR:'€',THB:'฿',VND:'₫',TWD:'NT$',CNY:'元',IDR:'Rp',PHP:'₱',HKD:'HK$',SGD:'S$',GBP:'£',AUD:'A$',MYR:'RM'};
TC.NAME = {KRW:'원',JPY:'엔',USD:'달러',EUR:'유로',THB:'바트',VND:'동',TWD:'대만달러',CNY:'위안',IDR:'루피아',PHP:'페소',HKD:'홍콩달러',SGD:'싱가포르달러',GBP:'파운드',AUD:'호주달러',MYR:'링깃'};
/* 인터넷이 안 될 때만 쓰는 대략적인 값(1단위 = 원) */
TC.FALLBACK = {KRW:1,JPY:8.27,USD:1338,EUR:1431,THB:39.2,VND:0.0513,TWD:40.4,CNY:200,IDR:0.0726,PHP:20.8,HKD:171,SGD:1028,GBP:1711,AUD:868,MYR:320};
TC.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
TC.won = n => '₩' + Math.round(n).toLocaleString('ko-KR');
TC.fmt = (n, c) => (TC.CUR[c] || '') + Number(n).toLocaleString('ko-KR', {maximumFractionDigits: c === 'KRW' || c === 'JPY' || c === 'VND' || c === 'IDR' ? 0 : 2});
TC.num = v => { const n = parseFloat(String(v ?? '').replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : 0; };
TC.store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

/* 숫자 칸: 천 단위마다 쉼표 (10000 → 10,000). 계산할 때는 TC.num이 쉼표를 빼고 읽어요 */
TC.groupStr = v => {
  const clean = String(v ?? '').replace(/[^\d.]/g, '');
  if (!clean) return '';
  const dot = clean.indexOf('.');
  let int = dot >= 0 ? clean.slice(0, dot) : clean;
  const dec = dot >= 0 ? clean.slice(dot + 1).replace(/\./g, '') : null;
  int = int.replace(/^0+(?=\d)/, '') || (dec !== null ? '0' : '');
  const g = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return dec === null ? g : g + '.' + dec;
};
TC.grp = n => TC.groupStr(Number(n).toFixed(6).replace(/\.?0+$/, ''));
const NUMSEL = 'input[inputmode="decimal"],input[inputmode="numeric"]';
TC.fmtField = el => {
  const old = el.value, pos = el.selectionStart ?? old.length;
  const before = old.slice(0, pos).replace(/[^\d.]/g, '').length;
  const nv = TC.groupStr(old);
  if (nv === old) return;
  el.value = nv;
  if (document.activeElement !== el) return;
  let i = 0, seen = 0;
  while (i < nv.length && seen < before) { if (/[\d.]/.test(nv[i])) seen++; i++; }
  try { el.setSelectionRange(i, i); } catch (e) {}
};
TC.fmtAll = root => (root.querySelectorAll ? root.querySelectorAll(NUMSEL) : []).forEach(el => { if (el.value) el.value = TC.groupStr(el.value); });
/* 입력할 때마다(페이지 계산보다 먼저) 쉼표를 다시 찍어요 */
document.addEventListener('input', e => { const t = e.target; if (t && t.matches && t.matches(NUMSEL)) TC.fmtField(t); }, true);

/* 환율: 우리 서버의 /api/fx(Frankfurter 자료, 최근 6개월 포함). 안 되면 ExchangeRate-API 무료 엔드포인트로 넘어가요(출처 표시 필수) */
let fxP = null;
TC.fx = () => fxP || (fxP = (async () => {
  const c = TC.store.get('tc_fx1', null); if (c && c.h && Date.now() - c.at < 3600e3) return c;
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 7000);
  try { const r = await fetch('/api/fx', {signal: ctl.signal}); if (!r.ok) throw 0; const j = await r.json(); if (!j.h || !(j.rates.JPY > 0)) throw 0; j.at = Date.now(); TC.store.set('tc_fx1', j); return j; }
  catch (e) { return c && c.h && Date.now() - c.at < 3 * 864e5 ? c : null; }
  finally { clearTimeout(tm); }
})());
let ratesP = null;
/* 저장해 둔 환율에 새로 추가한 통화(예: 루피아)가 없으면 다시 받아요. 그래도 없는 통화는 대략값으로 채워요 */
const fill = rates => { const out = {...rates}; for (const c of Object.keys(TC.FALLBACK)) if (!(out[c] > 0)) out[c] = TC.FALLBACK[c]; return out; };
const complete = c => !!(c && c.rates && Object.keys(TC.FALLBACK).every(k => c.rates[k] > 0));
TC.rates = () => ratesP || (ratesP = (async () => {
  const f = await TC.fx(); if (f) return {rates: fill({KRW: 1, ...f.rates}), date: f.date.replace(/-/g, '.'), live: true, at: f.at, src: 'f'};
  const cached = TC.store.get('tc_rates', null);
  if (complete(cached) && Date.now() - cached.at < 6 * 3600e3) return cached;
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/KRW');
    const j = await r.json();
    if (j.result !== 'success') throw 0;
    const rates = {KRW: 1};
    for (const c of Object.keys(TC.FALLBACK)) rates[c] = j.rates[c] > 0 ? 1 / j.rates[c] : TC.FALLBACK[c];
    const d = new Date(j.time_last_update_unix * 1000);
    const out = {rates, date: `${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`, live: true, at: Date.now()};
    TC.store.set('tc_rates', out);
    return out;
  } catch(e) {
    return cached && cached.rates ? {...cached, rates: fill(cached.rates), stale: true} : {rates: {...TC.FALLBACK}, date: '', live: false, at: 0};
  }
})());
/* 페이지 언어(ko, en, ja, zh, zh-hant, th, vi, ms, id, fil) */
TC.lang = (() => { const l = (document.documentElement.lang || 'ko').toLowerCase(); return l.startsWith('zh-hant') ? 'zh-hant' : l.startsWith('fil') ? 'fil' : l.slice(0, 2); })();
const CREDIT = {
  ko: [d => `${d} 기준 환율, 출처`, '지금은 실시간 환율을 못 불러와서 대략적인 값이에요. 출처'],
  en: [d => `Rates as of ${d}. Source:`, 'Live rates are unavailable right now, so these are estimates. Source:'],
  ja: [d => `${d}時点のレート。出典：`, 'いまはリアルタイムのレートを取得できないため概算です。出典：'],
  zh: [d => `${d}的汇率，来源：`, '暂时无法获取实时汇率，以下为估算值。来源：'],
  'zh-hant': [d => `${d} 的匯率，來源：`, '暫時無法取得即時匯率，以下為估計值。來源：'],
  th: [d => `อัตราแลกเปลี่ยน ณ ${d} ที่มา:`, 'ตอนนี้ดึงอัตราแลกเปลี่ยนล่าสุดไม่ได้ ตัวเลขนี้จึงเป็นค่าประมาณ ที่มา:'],
  vi: [d => `Tỷ giá ngày ${d}. Nguồn:`, 'Hiện chưa lấy được tỷ giá trực tiếp nên đây là số ước tính. Nguồn:'],
  ms: [d => `Kadar pada ${d}. Sumber:`, 'Kadar langsung tidak tersedia buat masa ini, jadi ini anggaran. Sumber:'],
  id: [d => `Kurs per ${d}. Sumber:`, 'Kurs langsung sedang tidak tersedia, jadi ini perkiraan. Sumber:'],
  fil: [d => `Rate noong ${d}. Pinagmulan:`, 'Hindi makuha ngayon ang live na rate, kaya tantiya lang ang mga ito. Pinagmulan:']
};
TC.creditHTML = r => {
  const c = CREDIT[TC.lang] || CREDIT.ko;
  return (r.live ? c[0](TC.esc(r.date)) : c[1]) + (r.src === 'f' ? ' <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a>' : ' <a href="https://www.exchangerate-api.com" rel="noopener">Rates By Exchange Rate API</a>');
};
TC.currencyOptions = (sel) => Object.keys(TC.FALLBACK).map(c => `<option value="${c}"${c===sel?' selected':''}>${c} ${TC.NAME[c]}</option>`).join('');

function boot(){
  /* 설정값 채우기 */
  document.querySelectorAll('[data-cfg]').forEach(el => { const v = S[el.dataset.cfg]; if (v) el.textContent = v; });
  /* 문의 이메일: 진짜 주소가 들어 있을 때만 보여요 */
  const ok = k => { const v = S[k]; return typeof v === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) && !/example\.com$/.test(v); };
  document.querySelectorAll('[data-mail]').forEach(a => { const k = a.dataset.mail; if (ok(k)) { a.href = 'mailto:' + S[k]; a.textContent = S[k]; } });
  document.querySelectorAll('[data-show]').forEach(el => { if (ok(el.dataset.show)) el.hidden = false; });
  document.querySelectorAll('[data-hide]').forEach(el => { if (ok(el.dataset.hide)) el.hidden = true; });
  /* 제휴 링크 상자 */
  document.querySelectorAll('[data-aff]').forEach(box => {
    const items = box.dataset.aff.split(',').map(k => S.affiliate?.[k.trim()]).filter(a => a && /^https:\/\//.test(a.url));
    if (!items.length) { box.hidden = true; return; }
    box.innerHTML = items.map(a => `<a href="${TC.esc(a.url)}" rel="sponsored noopener" target="_blank">${TC.esc(a.label)}</a>`).join('') +
      '<small>이 링크로 예약하면 운영자가 제휴 수수료를 받아요. 여러분이 내는 가격은 같아요.</small>';
  });
  /* 애드센스 코드는 build.py 가 모든 페이지 머리에 직접 넣어요 */
  /* 환율 출처 */
  const credits = document.querySelectorAll('.rate-credit');
  if (credits.length) TC.rates().then(r => credits.forEach(el => el.innerHTML = TC.creditHTML(r)));
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  TC.fmtAll(document);
  if ('MutationObserver' in window) new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches(NUMSEL)) { if (n.value) n.value = TC.groupStr(n.value); } else TC.fmtAll(n); } }))).observe(document.body, {childList: true, subtree: true});
}
/* 머리 영역 하늘을 비행기가 한 번 가로질러요(움직임 줄이기 설정이면 안 해요) */
TC.flight = hero => {
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const W = hero.clientWidth, H = hero.clientHeight;
  if (W < 200 || H < 200) return;
  const NS = 'http://www.w3.org/2000/svg', narrow = W < 700;
  let d;
  const txt = hero.querySelector('.hh-text'), brd = hero.querySelector('.board');
  if (narrow && txt && brd) {
    /* 폰에서는 글과 환율판 사이 빈 하늘로 지나가요 */
    const hr = hero.getBoundingClientRect(), g = (txt.getBoundingClientRect().bottom + brd.getBoundingClientRect().top) / 2 - hr.top;
    d = `M -60 ${(g + 26).toFixed(1)} C ${(W * .3).toFixed(1)} ${(g + 18).toFixed(1)}, ${(W * .62).toFixed(1)} ${(g - 4).toFixed(1)}, ${W + 70} ${(g - 46).toFixed(1)}`;
  } else {
    const y0 = H * (narrow ? .36 : .82), y1 = H * (narrow ? .02 : .06);
    d = `M ${-60} ${y0.toFixed(1)} C ${(W * .3).toFixed(1)} ${(y0 - H * .02).toFixed(1)}, ${(W * .62).toFixed(1)} ${(H * (narrow ? .22 : .42)).toFixed(1)}, ${W + 70} ${y1.toFixed(1)}`;
  }
  const box = document.createElement('div'); box.className = 'flight'; box.setAttribute('aria-hidden', 'true');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio', 'none');
  const mk = (w, o) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', 'trail'); p.setAttribute('pathLength', '1');
    p.style.strokeWidth = w; p.style.opacity = o; p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = '1'; svg.appendChild(p); return p; };
  const wide = mk(7, .38), thin = mk(1.6, .95);
  const plane = document.createElement('div'); plane.className = 'plane';
  plane.innerHTML = '<svg viewBox="-24 -20 48 40"><path fill="currentColor" d="M22 0c0-1.5-1.4-2.3-3.2-2.3H7L-3.4-16.8h-3.9l5.3 14.5H-12.2l-3.6-4.6h-3l2.4 6.9-2.4 6.9h3l3.6-4.6H-2l-5.3 14.5h3.9L7 2.3h11.8C20.6 2.3 22 1.5 22 0z"/></svg>';
  plane.style.offsetPath = `path('${d}')`;
  box.append(svg, plane); hero.prepend(box);
  const T = narrow ? 3200 : 4200, ease = 'cubic-bezier(.45,.05,.3,1)', opt = {duration: T, delay: 350, easing: ease, fill: 'forwards'};
  if (!('offsetPath' in plane.style) || !plane.animate) { box.remove(); return; }
  plane.animate([{offsetDistance: '0%'}, {offsetDistance: '100%'}], opt);
  [wide, thin].forEach(p => p.animate([{strokeDashoffset: 1}, {strokeDashoffset: 0}], opt));
  box.animate([{opacity: 1}, {opacity: 0}], {duration: 2600, delay: T + 900, fill: 'forwards', easing: 'ease-out'}).finished.then(() => box.remove()).catch(() => {});
};
/* 숫자가 바뀌면 탑승권 위로 금빛이 한 번 지나가요 */
TC.tick = el => { if (!el) return; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); };
/* 한국어 페이지에 다른 언어를 쓰는 방문자가 오면 한 줄 안내: 그 사람 언어 링크 하나만(없으면 영어) */
const LANGBAR = {ja: 'このサイトは日本語でも読めます', 'zh-hans': '本网站也有中文版', 'zh-hant': '本網站也有繁體中文版', th: 'เว็บไซต์นี้มีภาษาไทยด้วย',
  vi: 'Trang này cũng có tiếng Việt', ms: 'Laman ini juga ada dalam bahasa Melayu', id: 'Situs ini juga tersedia dalam bahasa Indonesia', fil: 'May Filipino rin ang site na ito'};
const langbar = () => {
  if (TC.lang !== 'ko') return;
  const nl = (navigator.languages && navigator.languages[0] || navigator.language || 'ko').toLowerCase();
  if (nl.startsWith('ko') || TC.store.get('tc_langbar', 0)) return;
  const want = /^zh-(hant|tw|hk|mo)/.test(nl) ? 'zh-hant' : nl.startsWith('zh') ? 'zh-hans' : /^(fil|tl)\b/.test(nl) ? 'fil' : /^in\b/.test(nl) ? 'id' : nl.split('-')[0];
  const links = [...document.querySelectorAll('.lang a[hreflang]')];
  const a = links.find(x => x.hreflang.toLowerCase() === want) || links.find(x => x.hreflang.toLowerCase() === 'en');
  if (!a) return;
  const msg = LANGBAR[a.hreflang.toLowerCase()] || 'This site is also in';
  const bar = document.createElement('div'); bar.className = 'langbar';
  bar.innerHTML = `<div class="wrap"><span lang="${a.lang}">${msg}</span><a href="${a.getAttribute('href')}" lang="${a.lang}">${TC.esc(a.textContent)}</a><button type="button" aria-label="Close">×</button></div>`;
  bar.querySelector('button').addEventListener('click', () => { TC.store.set('tc_langbar', 1); bar.remove(); });
  document.body.prepend(bar);
};
/* 언어 메뉴: 바깥을 누르거나 Esc를 누르면 닫혀요 */
document.addEventListener('click', e => document.querySelectorAll('details.lang[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('details.lang[open]').forEach(d => { d.open = false; d.querySelector('summary').focus(); }); });

/* ───── 코스 지도: 오픈스트리트맵 타일 + 번호 표시, 날짜별 ───── */
const T256 = 256, lon2x = (lo, z) => (lo + 180) / 360 * T256 * 2 ** z,
  lat2y = (la, z) => { const s = Math.sin(la * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * T256 * 2 ** z; };
const DAYC = ['#0F1D3A', '#C2410C', '#0E7490', '#7C3AED', '#15803D', '#BE185D', '#A16207'];
/* 손으로 움직이는 지도: 가운데 핀을 원하는 곳에 맞춰요. 끌기, 두 손가락, + −, 콕 누르기, 화살표 키 */
TC.pinmap = (el, ll, z, dots, on) => {
  el.innerHTML = '<div class="pm-l"></div><span class="pm-p" aria-hidden="true"><svg><use href="#pk-hotel"/></svg></span><div class="pm-z"><button type="button" data-z="1" aria-label="지도 크게">+</button><button type="button" data-z="-1" aria-label="지도 작게">−</button></div><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>';
  el.tabIndex = 0; const lay = el.firstChild, im = new Map(), P = new Map(), hi = (window.devicePixelRatio || 1) >= 1.5; let cx, cy, k = 1, moved = 0, pd = 0;
  const at = (l, zz) => { cx = lon2x(l[1], zz); cy = lat2y(l[0], zz); z = zz; }, get = () => { const N = T256 * 2 ** z; return [+(Math.atan(Math.sinh(Math.PI * (1 - 2 * cy / N))) * 180 / Math.PI).toFixed(5), +(cx / N * 360 - 180).toFixed(5)]; };
  const draw = () => { const W = el.clientWidth, H = el.clientHeight; if (!W) return; const tz = hi ? z + 1 : z, ts = hi ? T256 / 2 : T256, n = 2 ** tz, x0 = cx - W / 2, y0 = cy - H / 2, keep = new Set();
    for (let ty = Math.max(0, Math.floor(y0 / ts)); ty <= Math.min(n - 1, Math.floor((y0 + H) / ts)); ty++) for (let tx = Math.floor(x0 / ts); tx <= Math.floor((x0 + W) / ts); tx++) { const id = tz + '/' + tx + '/' + ty; keep.add(id); let g = im.get(id);
      if (!g) { g = new Image(); g.alt = ''; g.draggable = false; g.src = `https://tile.openstreetmap.org/${tz}/${((tx % n) + n) % n}/${ty}.png`; g.style.width = g.style.height = ts + 'px'; im.set(id, g); lay.append(g); } g.style.transform = `translate(${Math.round(tx * ts - x0)}px,${Math.round(ty * ts - y0)}px)`; }
    im.forEach((g, id) => { if (!keep.has(id)) { g.remove(); im.delete(id); } });
    lay.querySelectorAll('i').forEach(e => e.remove()); /* 이름이 겹치면 점만 */ const L = []; dots.forEach(d => { const e = document.createElement('i'), x = lon2x(d.ll[1], z) - x0, y = lat2y(d.ll[0], z) - y0; if (!L.some(o => Math.abs(o[0] - x) < 120 && Math.abs(o[1] - y) < 17)) { e.textContent = d.name; L.push([x, y]); } e.style.transform = `translate(${x}px,${y}px)`; lay.append(e); }); };
  const go = (l, zz) => { at(l, Math.max(4, Math.min(18, zz ?? z))); draw(); on(get(), z); }, by = (dx, dy) => { cx += dx; cy += dy; draw(); }, spot = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left - el.clientWidth / 2, e.clientY - r.top - el.clientHeight / 2]; };
  /* m 만큼 확대하면서 [x,y] 자리는 그대로 두기 */
  const zoom = (d, x = 0, y = 0) => { const nz = Math.max(4, Math.min(18, z + d)), f = 2 ** (nz - z); if (nz === z) return; cx = (cx + x) * f - x; cy = (cy + y) * f - y; z = nz; draw(); on(get(), z); };
  const two = () => { const [a, b] = [...P.values()]; return [Math.hypot(a[0] - b[0], a[1] - b[1]), (a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
  el.addEventListener('pointerdown', e => { if (e.target.closest('button, a')) return; el.setPointerCapture(e.pointerId); P.set(e.pointerId, spot(e)); if (P.size === 1) moved = 0; else { moved = 99; pd = two()[0]; } });
  el.addEventListener('pointermove', e => { const o = P.get(e.pointerId); if (!o) return; const s = spot(e); P.set(e.pointerId, s); const f = 1 / P.size; moved += Math.abs(s[0] - o[0]) + Math.abs(s[1] - o[1]); by((o[0] - s[0]) * f, (o[1] - s[1]) * f); if (P.size === 2) { k = two()[0] / (pd || 1); if (k > 1.6 || k < .625) { const [d, x, y] = two(); zoom(k > 1 ? 1 : -1, x, y); pd = d; } } });
  const up = e => { const o = P.get(e.pointerId); if (!P.delete(e.pointerId)) return; if (!P.size) { if (moved < 6 && e.type === 'pointerup') by(o[0], o[1]); on(get(), z, true); } }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  let wt = 0; el.addEventListener('wheel', e => { e.preventDefault(); if (Date.now() - wt < 160) return; wt = Date.now(); zoom(e.deltaY < 0 ? 1 : -1, ...spot(e)); }, {passive: false});
  el.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) zoom(+b.dataset.z); });
  el.addEventListener('keydown', e => { const d = {ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40]}[e.key]; if (d) { e.preventDefault(); by(...d); on(get(), z, true); } else if (e.key === '+' || e.key === '=') zoom(1); else if (e.key === '-') zoom(-1); });
  if ('ResizeObserver' in window) new ResizeObserver(draw).observe(el);
  at(ll, z); draw(); return {go, get};
};

TC.rmap = root => {
  if (root.dataset.ready) return; root.dataset.ready = 1;
  const data = JSON.parse(root.querySelector('.rm-data').textContent);
  const box = root.querySelector('.rm-box'), tiles = box.querySelector('.rm-tiles'), svg = box.querySelector('.rm-svg'), marks = box.querySelector('.rm-marks'), gdir = root.querySelector('.rm-gdir');
  let cur = 1;
  /* 한국 코스: 고른 계절의 방문지만 골라 번호를 매기고, 구간마다 구글 지도 대중교통 경로를 달아요 */
  const L = data.L, kp = L && root.closest('[data-season]'), legs = root.querySelector('.rm-legs');
  const pick = () => { if (!L) return; const s = kp.dataset.season;
    data.days.forEach(d => { let n = 0; d.on = d.all.filter(p => !p.s || p.s === s).map(p => p.ll ? {...p, n: ++n} : p); d.pts = d.on.filter(p => p.ll);
      d.pts.forEach(p => { const e = document.querySelector('#' + p.id + ' .no'); if (e) e.textContent = p.n; }); }); };
  const esc = x => x.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  /* 구글 지도 화면(gv)이 기본이고, 번호 지도로 바꿔 볼 수 있어요. 구글 지도는 구간을 고를 때마다 그 경로를 보여 줘요 */
  const gm = root.querySelector('.rm-gm'), vw = root.querySelector('.rm-view'); const NG = document.documentElement.lang === 'zh-Hans'; /* 중국 본토에서는 구글 지도가 안 열려서 번호 지도만 */ let gv = !NG, leg = 0, ls = [];
  const url = l => `https://maps.google.com/maps?saddr=${encodeURIComponent(l[0].q)}&daddr=${encodeURIComponent(l[1].q)}&dirflg=r&hl=${L.hl}&output=embed`;
  const show = () => { if (!L) return; const g = gv && cur > 0 && ls.length > 0;
    gm.hidden = !g; box.hidden = g; vw.hidden = NG || !cur || !ls.length;
    vw.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.v === 'g') === g)));
    legs.querySelectorAll('.lg').forEach((b, i) => b.setAttribute('aria-pressed', String(g && i === leg)));
    if (g) { const u = url(ls[leg]); if (gm.dataset.u !== u) { gm.dataset.u = u; const w = gm.contentWindow; try { w.location.replace(u); } catch (_) { gm.src = u; } } } else render(); };
  const drawLegs = () => { if (!L) return; const o = cur ? data.days[cur - 1].on : []; leg = 0;
    ls = o.slice(1).map((b, i) => [o[i], b]).filter(([a, b]) => a.q !== b.q);
    const nn = p => p.n ? `<i>${p.n}</i>` : '✈';
    legs.querySelector('ol').innerHTML = ls.map(([a, b]) => `<li><button type="button" class="lg"><span class="nn">${nn(a)}→${nn(b)}</span><span>${esc(a.name)} → ${esc(b.name)}${b.mv ? `<small>${esc(b.mv)}</small>` : ''}</span></button><a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(a.q)}&destination=${encodeURIComponent(b.q)}&travelmode=transit" target="_blank" rel="noopener" aria-label="${esc(L.open)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-7 7c0 5.2 7 12 7 12s7-6.8 7-12a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z"/></svg></a></li>`).join('');
    legs.hidden = !ls.length; show(); };
  if (L) {
    vw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { gv = b.dataset.v === 'g'; show(); } });
    legs.addEventListener('click', e => { const b = e.target.closest('.lg'); if (!b || NG) return; leg = [...legs.querySelectorAll('.lg')].indexOf(b); gv = true; show();
      if (innerWidth < 1000) root.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); });
  }
  const render = () => {
    const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    const groups = (cur ? [[cur, data.days[cur - 1]]] : data.days.map((d, i) => [i + 1, d])).filter(([, d]) => d && d.pts.length);
    const pts = groups.flatMap(([n, d]) => d.pts.map(p => ({...p, day: n})));
    tiles.textContent = ''; marks.textContent = ''; svg.textContent = '';
    box.classList.toggle('empty', !pts.length);
    if (!pts.length) { if (gdir) gdir.hidden = true; return; }
    /* 공항은 멀어서 화면 맞추기에서 빼고, 화면 밖이면 그쪽 가장자리에 붙여요 */
    const fitp = pts.some(p => p.b !== 'a') ? pts.filter(p => p.b !== 'a') : pts, pk = p => p.b ? p.b : p.day + '-' + p.n;
    let z = 15;
    for (; z > 3; z--) {
      const xs = fitp.map(p => lon2x(p.ll[1], z)), ys = fitp.map(p => lat2y(p.ll[0], z));
      if (Math.max(...xs) - Math.min(...xs) <= W - 64 && Math.max(...ys) - Math.min(...ys) <= H - 72) break;
    }
    const xs = fitp.map(p => lon2x(p.ll[1], z)), ys = fitp.map(p => lat2y(p.ll[0], z));
    const x0 = (Math.max(...xs) + Math.min(...xs)) / 2 - W / 2, y0 = (Math.max(...ys) + Math.min(...ys)) / 2 - H / 2 + 6;
    const hi = (window.devicePixelRatio || 1) >= 1.5, tz = hi ? z + 1 : z, ts = hi ? T256 / 2 : T256, n = 2 ** tz;
    for (let ty = Math.floor(y0 / ts); ty <= Math.floor((y0 + H) / ts); ty++) {
      if (ty < 0 || ty >= n) continue;
      for (let tx = Math.floor(x0 / ts); tx <= Math.floor((x0 + W) / ts); tx++) {
        const im = new Image(); im.alt = ''; im.decoding = 'async'; im.loading = 'lazy';
        im.src = `https://tile.openstreetmap.org/${tz}/${((tx % n) + n) % n}/${ty}.png`;
        im.style.cssText = `left:${tx * ts - x0}px;top:${ty * ts - y0}px;width:${ts}px;height:${ts}px`;
        tiles.appendChild(im);
      }
    }
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const NS = 'http://www.w3.org/2000/svg';
    /* 너무 가까운 표시는 살짝 비켜 놓아서 모두 누를 수 있게 해요 */
    const at = new Map(), placed = [];
    const ord = p => p.b === 'h' ? 0 : p.b ? 2 : 1; let far = 0;
    [...pts].sort((a, b) => ord(a) - ord(b)).forEach(p => {
      if (p.b && at.has(p.b)) return;
      const ox = lon2x(p.ll[1], z) - x0, oy = lat2y(p.ll[0], z) - y0; let x = ox, y = oy, k = 0;
      if (p.b === 'a') { const cx = W / 2, cy = H / 2, dx = ox - cx, dy = oy - cy, t = Math.min(1, (cx - (cur ? 74 : 56)) / Math.abs(dx || 1), (cy - 24) / Math.abs(dy || 1)); x = cx + dx * t; y = cy + dy * t;
        if (t < 1) far = Math.round(Math.hypot(dx, dy) * 40075 * Math.cos(p.ll[0] * Math.PI / 180) / (T256 * 2 ** z));
        /* 장소 핀을 가리지 않는 높이로 */
        const free = v => v > 20 && v < H - 20 && !(v > H - 46 && x > W - 200) && !placed.some(o => Math.abs(o[0] - x) < (cur ? 84 : 66) && Math.abs(o[1] - v) < 32), s = [0, 34, -34, 68, -68, 102, -102, 136, -136].find(o => free(y + o)); y += s || 0; at.set('a', [x, y]); return; }
      while (k < 18 && placed.some(o => Math.hypot(o[0] - x, o[1] - y) < 26)) { k++; const a = k * 2.4, r = 18 + 5 * Math.floor(k / 4); x = ox + Math.cos(a) * r; y = oy + Math.sin(a) * r; }
      placed.push([x, y]); at.set(pk(p), [x, y]);
    });
    groups.forEach(([dn, d]) => {
      if (d.pts.length < 2) return;
      const pl = document.createElementNS(NS, 'polyline');
      pl.setAttribute('points', d.pts.map(p => at.get(p.b || dn + '-' + p.n).map(v => v.toFixed(1)).join(',')).join(' '));
      pl.setAttribute('class', 'rm-line'); if (!cur) pl.style.stroke = DAYC[(dn - 1) % DAYC.length];
      svg.appendChild(pl);
    });
    const once = new Set();
    pts.forEach(p => {
      if (p.b) { if (once.has(p.b)) return; once.add(p.b); const e = document.createElement('span'), [x, y] = at.get(p.b); e.className = 'rm-base'; e.style.left = x + 'px'; e.style.top = y + 'px'; e.innerHTML = `<svg aria-hidden="true"><use href="#pk-${p.k}"/></svg>${p.b === 'a' ? esc(p.name) + (far && cur ? ` ${far}km` : '') : '<b class="sr">' + esc(p.name) + '</b>'}`; e.title = p.name; marks.appendChild(e); return; }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'rm-pin pk-' + p.k;
      const [px, py] = at.get(p.day + '-' + p.n); b.style.left = px + 'px'; b.style.top = py + 'px';
      if (!cur) b.style.setProperty('--dc', DAYC[(p.day - 1) % DAYC.length]);
      b.innerHTML = `<span>${cur ? p.n : p.day + '·' + p.n}</span>`; b.title = p.name; b.setAttribute('aria-label', L ? `${p.day}-${p.n} ${p.name}` : `${p.day}일차 ${p.n}번 ${p.name}`);
      b.addEventListener('click', () => { const el = document.getElementById(p.id); if (!el) return; el.closest('.day')?.openDay?.();
        el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center'});
        el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); });
      marks.appendChild(b);
    });
    if (!gdir) return;
    const g = cur ? data.days[cur - 1].pts : [];
    gdir.hidden = g.length < 2;
    if (g.length >= 2) gdir.href = 'https://www.google.com/maps/dir/' + g.slice(0, 10).map(p => encodeURIComponent(p.q)).join('/');
  };
  const set = d => { cur = d; root.dataset.day = d; root.querySelectorAll('.rm-chips button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.d === d))); lw = box.clientWidth; lh = box.clientHeight; render(); drawLegs(); };
  root.querySelectorAll('.rm-chips button').forEach(b => b.addEventListener('click', () => set(+b.dataset.d)));
  /* 크기가 바뀌거나 숨어 있던 탭이 보이면 다시 그려요 */
  let rt, lw = 0, lh = 0;
  const re = () => { const w = box.clientWidth, h = box.clientHeight; if (w && h && (w !== lw || h !== lh)) { lw = w; lh = h; render(); } };
  if ('ResizeObserver' in window) new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(re, 120); }).observe(box);
  else addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(re, 160); });
  /* 넓은 화면에선 지도가 옆에 붙어 있어서, 읽고 있는 날짜를 따라 지도가 바뀌어요 */
  const plan = root.closest('.g-plan');
  /* 좁은 화면: 날짜마다 '지도' 버튼을 달아, 누르면 그 날 지도로 올라가요 */
  if (plan) plan.querySelectorAll('.day[data-day]').forEach(d => {
    const n = +d.dataset.day, dd = data.days[n - 1]; if (!dd || !(dd.all || dd.pts).length) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'day-map';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-7 7c0 5.2 7 12 7 12s7-6.8 7-12a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z"/></svg>' + (L ? L.map : '지도');
    b.setAttribute('aria-label', L ? L.map + ' ' + n : `${n}일차 지도 보기`);
    b.addEventListener('click', () => { set(n); root.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); });
    const h = d.querySelector('.day-head'); if (h) h.appendChild(b);
  });
  if (plan && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { if (innerWidth < 1000) return; es.forEach(e => { if (e.isIntersecting && cur !== 0) set(+e.target.dataset.day); }); }, {rootMargin: '-40% 0px -55% 0px'});
    plan.querySelectorAll('.day[data-day]').forEach(d => io.observe(d));
  }
  pick();
  if (kp) new MutationObserver(() => { pick(); render(); drawLegs(); }).observe(kp, {attributes: true, attributeFilter: ['data-season']});
  set(1);
};

/* ───── 지금 날씨 (MET Norway, functions/api/weather.js 가 대신 받아 와요) ───── */
const WXI = {
  sun: '<circle cx="12" cy="12" r="4.6" fill="#F5B53C"/><g stroke="#F5B53C" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4 7 7M17 17l1.6 1.6M5.4 18.6 7 17M17 7l1.6-1.6"/></g>',
  moon: '<path d="M15.5 3.6a8.4 8.4 0 1 0 5 14.6A7 7 0 0 1 15.5 3.6z" fill="#C9B47A"/>',
  pc: '<circle cx="9" cy="9" r="4" fill="#F5B53C"/><path d="M8.5 19.5h9a3.6 3.6 0 0 0 .3-7.2 5 5 0 0 0-9.6 1.4 2.9 2.9 0 0 0 .3 5.8z" fill="#B9C6D8"/>',
  cloud: '<path d="M7 19h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.6A3.2 3.2 0 0 0 7 19z" fill="#9AAAC0"/>',
  fog: '<path d="M7 13h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.6A3.2 3.2 0 0 0 7 13z" fill="#AEB9C9"/><path d="M4 16.5h16M6 20h12" stroke="#AEB9C9" stroke-width="1.8" stroke-linecap="round"/>',
  rain: '<path d="M7 14h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.6A3.2 3.2 0 0 0 7 14z" fill="#8EA0B8"/><path d="M8.5 16.5 7.5 19.5M12.5 16.5l-1 3M16.5 16.5l-1 3" stroke="#3B82C4" stroke-width="1.8" stroke-linecap="round"/>',
  snow: '<path d="M7 14h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.6A3.2 3.2 0 0 0 7 14z" fill="#A9B8CC"/><g fill="#7FA6D6"><circle cx="8.5" cy="18" r="1.2"/><circle cx="12.5" cy="20" r="1.2"/><circle cx="16.5" cy="18" r="1.2"/></g>',
  storm: '<path d="M7 13.5h10.5a4 4 0 0 0 .4-8 5.6 5.6 0 0 0-10.8 1.6A3.2 3.2 0 0 0 7 13.5z" fill="#7F8EA6"/><path d="M12.6 13.5 10 18h2.6l-1.4 4 4.2-5.6h-2.6l1.4-2.9z" fill="#F5B53C"/>'
};
const WXN = {sun: '맑음', moon: '맑음', pc: '구름 조금', cloud: '흐림', fog: '안개', rain: '비', snow: '눈', storm: '뇌우'};
TC.wxIcon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${WXI[k]}</svg>`;
TC.weather = async el => {
  const {c, name} = el.dataset, key = `tc_wx2_${c}`;
  let j = TC.store.get(key, null);
  if (!j || Date.now() - j.at > 30 * 60e3) {
    try {
      const r = await fetch(`/api/weather?c=${c}`);
      if (!r.ok) throw 0; j = await r.json(); j.at = Date.now(); TC.store.set(key, j);
    } catch (e) { if (!j || Date.now() - j.at > 6 * 3600e3) { el.innerHTML = `<p class="wx-load">지금은 ${TC.esc(name)} 날씨를 못 불러왔어요.</p>`; return; } }
  }
  const wd = ['일', '월', '화', '수', '목', '금', '토'], n = x => Math.round(x) + 0, ic = k => TC.wxIcon(WXI[k] ? k : 'cloud');
  const days = j.days.map(d => `<li><span>${wd[d.wd]}</span>${ic(d.k)}<b>${n(d.max)}°</b><small>${n(d.min)}°</small></li>`).join('');
  el.innerHTML = `<div class="wx-now">${ic(j.now.k)}<div><p class="wx-l">지금 ${TC.esc(name)}</p><p class="wx-t"><b>${n(j.now.c)}°</b>${WXN[j.now.k] || '흐림'}</p>`
    + `<p class="wx-s">앞으로 24시간 최고 ${n(j.max)}° 최저 ${n(j.min)}°${j.rain >= .5 ? `, 비나 눈 약 ${j.rain < 1 ? 1 : n(j.rain)}mm` : ''}</p></div></div>`
    + `<ol class="wx-days">${days}</ol><p class="wx-src">날씨 자료 <a href="https://www.met.no/en" rel="noopener">MET Norway</a>(<a href="https://creativecommons.org/licenses/by/4.0/deed.ko" rel="noopener">CC BY 4.0</a>)를 요약했어요</p>`;
};

/* ───── 오늘 환율 한 줄 ───── */
TC.fxLine = el => TC.rates().then(r => {
  const c = el.dataset.cur, u = c === 'JPY' ? 100 : (c === 'VND' || c === 'IDR') ? 10000 : 1;
  el.querySelector('b span').textContent = `${u.toLocaleString('ko-KR')} ${c}`;
  el.querySelector('output').textContent = TC.fmt((r.rates[c] || 0) * u, 'KRW');
});

/* ───── 앱 아이콘: 앱스토어 공식 이미지를 불러와요(7일 보관) ───── */
TC.appIcons = () => {
  const els = [...document.querySelectorAll('.app[data-ios]')]; if (!els.length) return;
  const cache = TC.store.get('tc_icons', {}), fresh = id => cache[id] && Date.now() - cache[id].at < 7 * 864e5;
  const apply = () => els.forEach(a => { const c = cache[a.dataset.ios]; if (!c || a.dataset.icon) return;
    const im = new Image(); im.alt = ''; im.width = 52; im.height = 52; im.decoding = 'async';
    im.onload = () => { a.querySelector('.mono').prepend(im); a.dataset.icon = 1; }; im.src = c.u; });
  apply();
  const by = {}; els.forEach(a => { const id = a.dataset.ios; if (!fresh(id)) (by[a.dataset.cc] = by[a.dataset.cc] || new Set()).add(id); });
  Object.entries(by).forEach(([cc, ids], i) => {
    const cb = `__tcIcons${i}_${Date.now() % 1e6}`, s = document.createElement('script');
    const done = () => { delete window[cb]; s.remove(); };
    window[cb] = j => { (j.results || []).forEach(x => { const u = x.artworkUrl100 || x.artworkUrl60; if (u) cache[x.trackId] = {u: u.replace('100x100bb', '128x128bb'), at: Date.now()}; });
      TC.store.set('tc_icons', cache); apply(); done(); };
    s.onerror = done; s.src = `https://itunes.apple.com/lookup?id=${[...ids].join(',')}&country=${cc}&entity=software&callback=${cb}`;
    document.head.appendChild(s); setTimeout(() => window[cb] && done(), 8000);
  });
};
/* ───── 숫자판 환율 계산기: 맨 위 '환율' 버튼을 누르면 어디서나 바로 떠요 ───── */
TC.fxCalc = (root, base, opt = {}) => {
  const Q = ['JPY', 'USD', 'VND', 'THB', 'TWD', 'CNY', 'EUR'], KEYS = ['7','8','9','⌫','4','5','6','C','1','2','3','0','00','000','.'];
  const CN = {KRW: '한국 원', JPY: '일본 엔', USD: '미국 달러', EUR: '유럽 유로', THB: '태국 바트', VND: '베트남 동', TWD: '대만 달러', CNY: '중국 위안', IDR: '인도네시아 루피아', PHP: '필리핀 페소', HKD: '홍콩 달러', SGD: '싱가포르 달러', GBP: '영국 파운드', AUD: '호주 달러', MYR: '말레이시아 링깃'};
  const UN = c => /달러$/.test(TC.NAME[c]) ? '달러' : TC.NAME[c];
  const LBL = {'⌫': '지우기', 'C': '전체 지우기'};
  /* 통화별 빠른 금액 칩: 1,000엔 · 5,000엔 · 10,000엔 처럼 한 번에 넣어요 */
  const QAMT = {JPY: [1000, 5000, 10000], USD: [10, 50, 100], VND: [100000, 500000, 1000000], THB: [100, 500, 1000], TWD: [100, 500, 1000], EUR: [10, 50, 100]};
  const sv = TC.store.get('tc_conv', {from: 'JPY', to: 'KRW', amt: '10000'}), st = {...sv, ...opt.start, fee: 0};
  if (!TC.NAME[st.from]) st.from = 'JPY'; if (st.from !== 'KRW') st.to = 'KRW'; else if (!TC.NAME[st.to] || st.to === 'KRW') st.to = 'JPY';
  let a = String(TC.num(st.amt) || 0), fresh = true, R = null;
  const more = Object.keys(TC.NAME).filter(c => c !== 'KRW' && !Q.includes(c));
  root.classList.add('fc');
  root.innerHTML = `<p class="fc-h" id="fc-h">어느 나라 돈이에요?</p><div class="fc-c fc-q" role="group" aria-labelledby="fc-h">${Q.map(c => `<button type="button" data-q="${c}">${CN[c]}</button>`).join('')}<select class="fc-m" aria-label="다른 나라 돈"><option value="" hidden>다른 나라</option>${more.map(c => `<option value="${c}">${CN[c]}</option>`).join('')}</select></div>`
    + `<div class="fc-d"><div class="fc-l fc-in"><p><small>넣을 금액</small><b class="fc-f"></b></p><p class="fc-v"><output class="fc-a"></output><i></i></p></div>`
    + `<div class="fc-g"><p class="fc-u"></p><button type="button" class="fc-s" data-k="⇄"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v15M4.5 15.5 8 19l3.5-3.5M16 20V5M12.5 8.5 16 5l3.5 3.5"/></svg><span></span></button></div>`
    + `<div class="fc-l fc-out"><p><small>바꾼 금액</small><b class="fc-to"></b></p><p class="fc-v"><output class="fc-r" aria-live="polite">…</output><i></i></p></div></div>`
    + `<p class="fc-dcc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.8 22 20.2H2z"/><path d="M12 10v4.4M12 17.3v.2"/></svg><span>해외 카드 결제는 꼭 <b>'현지 통화'</b>로! '원화'를 고르면 3~8% 더 내요</span></p>`
    + `<a class="fc-t" href="${base}japan-tax-refund"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2z"/><path d="M9.5 14.5l5-5"/></svg><b>일본 면세, 얼마 돌려받을까?</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></a>`
    + (opt.fee ? '<div class="fc-c" role="group" aria-label="수수료"><button type="button" data-fee="0">기준 환율</button><button type="button" data-fee="1.5">카드 +1.5%</button><button type="button" data-fee="3">현금 +3%</button></div>' : '')
    + `<div class="fc-qv" role="group" aria-label="빠른 금액" hidden></div>`
    + `<div class="fc-k">${KEYS.map(k => `<button type="button" data-k="${k}"${LBL[k] ? ` class="o" aria-label="${LBL[k]}"` : ''}>${k === 'C' ? '전체<br>지움' : k}</button>`).join('')}</div>`
    + `<p class="rate-c"></p>`;
  const $ = s => root.querySelector(s), M = $('.fc-m'), U = root.querySelectorAll('.fc-v i');
  const draw = () => {
    $('.fc-a').textContent = TC.groupStr(a) || '0'; $('.fc-f').textContent = CN[st.from]; $('.fc-to').textContent = CN[st.to]; U[0].textContent = UN(st.from); U[1].textContent = UN(st.to);
    const fc = st.from === 'KRW' ? st.to : st.from; M.value = more.includes(fc) ? fc : ''; M.classList.toggle('on', more.includes(fc)); $('.fc-s span').textContent = `반대로 ${UN(st.to)} → ${UN(st.from)}`;
    root.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === fc)));
    root.querySelectorAll('[data-fee]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.fee === st.fee)));
    const qv = $('.fc-qv'), qs = QAMT[st.from];
    if (qs) { if (qv.dataset.c !== st.from) { qv.innerHTML = qs.map(v => `<button type="button" data-amt="${v}" aria-label="${TC.fmt(v, st.from)}">${TC.groupStr(String(v))}</button>`).join(''); qv.dataset.c = st.from; } qv.hidden = false; qv.querySelectorAll('[data-amt]').forEach(b => b.setAttribute('aria-pressed', String(TC.num(a) === +b.dataset.amt))); } else qv.hidden = true;
    $('.fc-dcc').hidden = st.from === 'KRW';
    $('.fc-t').hidden = st.from !== 'JPY' && st.to !== 'JPY';
    if (!R) return;
    const k = R.rates[st.from] / R.rates[st.to], adj = st.to === 'KRW' ? 1 + st.fee / 100 : st.from === 'KRW' ? 1 / (1 + st.fee / 100) : 1, o = $('.fc-r');
    const v = TC.num(a) * k * adj, d = ['KRW', 'JPY', 'VND', 'IDR'].includes(st.to) ? 0 : 2;
    o.textContent = v.toLocaleString('ko-KR', {maximumFractionDigits: d}); o.classList.toggle('s', o.textContent.length > 10); $('.fc-a').classList.toggle('s', $('.fc-a').textContent.length > 11);
    const c = st.from === 'KRW' ? st.to : st.from, n = {JPY: 100, VND: 10000, IDR: 10000}[c] || 1;
    $('.fc-u').textContent = `${n.toLocaleString('ko-KR')}${TC.NAME[c]} = ${(R.rates[c] * n).toLocaleString('ko-KR', {maximumFractionDigits: 1})}원${st.fee && adj !== 1 ? `, 수수료 ${st.fee}% 넣음` : ''}`;
    TC.store.set('tc_conv', {from: st.from, to: st.to, amt: a});
  };
  const key = k => {
    if (k === '⇄') { fresh = true; [st.from, st.to] = [st.to, st.from]; return draw(); }
    if (k === 'C') { a = '0'; fresh = false; }
    else if (k === '⌫') { a = a.slice(0, -1) || '0'; fresh = false; }
    else { if (fresh) { a = '0'; fresh = false; }
      if (k === '.') { if (!a.includes('.')) a += '.'; } else { const n = (a === '0' ? '' : a) + k; if (n.replace('.', '').length <= 10) a = n.replace(/^0+(?=\d)/, '') || '0'; } }
    draw(); };
  const pick = c => { fresh = true; if (st.from === 'KRW') st.to = c; else st.from = c; draw(); };
  root.addEventListener('click', e => { if (e.target.closest('.fc-out')) return key('⇄'); const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
    if (D.k) key(D.k); else if (D.q) { pick(D.q); } else if (D.fee) { st.fee = +D.fee; draw(); } else if (D.amt) { a = D.amt; fresh = true; draw(); } });
  M.addEventListener('change', () => M.value && pick(M.value));
  (opt.keys || root).addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'SELECT') return;
    if (/^[\d.]$/.test(e.key)) { key(e.key); e.preventDefault(); } else if (e.key === 'Backspace') { key('⌫'); e.preventDefault(); } });
  draw(); TC.rates().then(r => { R = r; draw(); $('.rate-c').innerHTML = TC.creditHTML(r); });
};
/* 창을 열 때 닫기 버튼에 굵은 테두리가 생기지 않게, 초점은 창 자체에 둬요 */
TC.show = d => { d.tabIndex = -1; d.showModal(); d.focus({preventScroll: true}); d.scrollTop = 0; };
/* 화면 아래에 잠깐 떴다 사라지는 알림 (복사했어요 등) */
TC.toast = (msg, ms = 2600) => {
  let t = document.querySelector('.tc-toast');
  if (!t) { t = document.createElement('div'); t.className = 'tc-toast'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.append(t); }
  t.textContent = msg; t.classList.add('on'); t.setAttribute('aria-hidden', 'false');
  clearTimeout(TC.toast._t); TC.toast._t = setTimeout(() => { t.classList.remove('on'); t.setAttribute('aria-hidden', 'true'); }, ms);
};
/* 환전계산기: 맨 위 아이콘과 [data-fx] 버튼 어디서나 */
TC.openFx = start => { if (!window.HTMLDialogElement) { location.href = BASE + 'exchange'; return; }
  document.querySelector('dialog.fxc')?.remove();
  const d = document.createElement('dialog'); d.className = 'fxd fxc'; d.setAttribute('aria-labelledby', 'fxd-t');
  d.innerHTML = '<div class="fxd-h"><h2 id="fxd-t">환전계산기</h2><button type="button" aria-label="닫기">✕</button></div><div></div>'; document.body.append(d);
  TC.fxCalc(d.lastElementChild, BASE, {keys: d, start: start || {}});
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.fxd-h button')) d.close(); }); TC.show(d); };
TC.fxBtn = () => document.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  const a = e.target.closest('.fxbtn'), b = e.target.closest('[data-fx]'); if (!a && !b) return; e.preventDefault();
  TC.openFx(b ? {from: b.dataset.fx, to: 'KRW', amt: b.dataset.amt} : null); });
/* 오늘의 환율판과 6개월 그래프 */
TC.board = () => { if (!document.querySelector('.rb')) return;
TC.rates().then(r=>{
  document.querySelectorAll('[data-rate]').forEach(el=>{el.textContent=Math.round(r.rates[el.dataset.rate]*Number(el.dataset.n)).toLocaleString('ko-KR')+'원';});
});

TC.fx().then(F=>{if(!F||!document.querySelector('.rb'))return;
  const N=F.days.length,WD='일월화수목금토',dt=s=>new Date(s+'T00:00:00Z'),
    day=s=>`${dt(s).getUTCMonth()+1}월 ${dt(s).getUTCDate()}일`,dw=s=>`${day(s)}(${WD[dt(s).getUTCDay()]})`,
    f=(v,d)=>v.toLocaleString('ko-KR',{minimumFractionDigits:d,maximumFractionDigits:d}),
    /* 전날과의 차이: 화면에 보이는 자리까지 반올림해서 0이면 변화 없음 */
    diff=(a,b)=>{const w=a-b,d=Math.abs(w)<9.95?1:0,z=Math.abs(w)<.05;return{c:z?'':w>0?'up':'dn',s:z?'':w>0?'▲':'▼',w:f(Math.abs(w),d)+'원',p:f(Math.abs(w/b*100),2)+'%',t:z?'변화 없음':w>0?'올랐어요':'내렸어요'};},
    prev=dt(F.days[N-1])-dt(F.days[N-2])>864e5?`${WD[dt(F.days[N-2]).getUTCDay()]}요일보다`:'전날보다';
  document.querySelector('.rb-n').hidden=false;
  document.querySelectorAll('.rb li a').forEach(a=>{const o=a.querySelector('[data-rate]'),n=+o.dataset.n,H=F.h[o.dataset.rate].map(v=>v*n),x=diff(H[N-1],H[N-2]),e=a.querySelector('em');
    e.className=x.c;e.textContent=x.s?`${x.s}${x.w} ${x.p}`:'변화 없음';a.setAttribute('role','button');a.setAttribute('aria-haspopup','dialog');
    a.setAttribute('aria-label',`${a.dataset.t} ${f(H[N-1],0)}원, ${prev} ${x.s?`${x.w}, ${x.p} ${x.t}`:'변화 없음'}. 최근 6개월 그래프 보기`);
    a.addEventListener('keydown',ev=>{if(ev.key===' '){ev.preventDefault();a.click();}});
    a.addEventListener('click',ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||!window.HTMLDialogElement)return;ev.preventDefault();open(a,H,x);});});
  let D;
  const open=(a,H,x)=>{const o=a.querySelector('[data-rate]');
    if(!D){D=document.createElement('dialog');D.className='fxd';D.setAttribute('aria-labelledby','ft-t');document.body.append(D);
      D.addEventListener('click',e=>{if(e.target===D||e.target.closest('.fxd-h button,[data-fx]'))D.close();});}
    const hi=H.indexOf(Math.max(...H)),lo=H.indexOf(Math.min(...H)),six=diff(H[N-1],H[0]);
    D.innerHTML=`<div class="fxd-h"><h2 id="ft-t">${a.dataset.t}</h2><button type="button" aria-label="닫기">✕</button></div><div class="ft"><p class="ft-v">${f(H[N-1],1)}<small>원</small></p><p class="ft-d"><span>${prev}</span> <b class="${x.c}">${x.s?`${x.s} ${x.w} (${x.p})`:'변화 없음'}</b></p><div class="ft-g"><svg tabindex="0" role="img" aria-label="최근 6개월 환율 그래프. 화살표 키로 날짜를 옮겨요"></svg><p class="ft-h"><b>최근 6개월</b> 그래프를 누르면 그날 환율이 나와요</p><div class="ft-tip" hidden></div></div>
<dl class="ft-s"><div><dt>가장 비쌌을 때</dt><dd>${f(H[hi],1)}원<small>${day(F.days[hi])}</small></dd></div><div><dt>가장 쌌을 때</dt><dd>${f(H[lo],1)}원<small>${day(F.days[lo])}</small></dd></div><div><dt>6개월 전보다</dt><dd class="${six.c}">${six.s?`${six.s} ${six.p}`:'변화 없음'}<small>${f(H[0],1)}원에서</small></dd></div></dl>
<details><summary>날짜별로 보기</summary><div class="ft-l" tabindex="0"><table><thead><tr><th>날짜</th><th>환율</th><th>전날 대비</th></tr></thead><tbody>${F.days.map((d,i)=>{if(!i)return'';const y=diff(H[i],H[i-1]);return`<tr><td>${dw(d)}</td><td>${f(H[i],1)}원</td><td class="${y.c}">${y.s?y.s+' '+y.p:'변화 없음'}</td></tr>`;}).reverse().join('')}</tbody></table></div></details>
<button type="button" class="btn" data-fx="${o.dataset.rate}" data-amt="${o.dataset.n}">${a.dataset.t.split(' ')[0]} 돈 계산하기</button><p class="rate-c">평일 환율이에요. 은행이나 카드 환율과는 조금 달라요.<br>${F.days[N-1].replace(/-/g,'.')} 기준, 출처 <a href="https://frankfurter.dev" rel="noopener">Frankfurter</a></p></div>`;
    TC.show(D);D.scrollTop=0;draw(H,hi,lo);
  };
  const draw=(H,hi,lo)=>{const g=D.querySelector('.ft-g'),s=g.querySelector('svg'),tip=g.querySelector('.ft-tip'),W=g.clientWidth,T=50,B=172,HT=200;
    /* 눈금은 보기 좋은 수로 2~4줄 */
    const mn=H[lo],mx=H[hi],sp=(mx-mn)||1,raw=sp/3,p10=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].map(k=>k*p10).find(k=>k>=raw),a=mn-sp*.14,b=mx+sp*.06,tk=[];for(let v=Math.ceil(a/st)*st;v<=b;v+=st)tk.push(v);
    const lab=v=>f(v,st<1?1:0),L=Math.max(...tk.map(v=>lab(v).length))*7+8,R=W-8,X=i=>L+(R-L)*i/(N-1),Y=v=>B-(B-T)*(v-a)/(b-a),an=x=>x<L+44?'start':x>R-44?'end':'middle';
    let o=tk.map(v=>`<line class="gl" x1="${L}" x2="${R}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${lab(v)}</text>`).join('');
    let last=-99;F.days.forEach((d,i)=>{if(i&&d.slice(5,7)!==F.days[i-1].slice(5,7)&&X(i)-last>34&&X(i)<R-14){last=X(i);o+=`<text x="${X(i)}" y="${HT-5}" text-anchor="middle">${+d.slice(5,7)}월</text>`;}});
    o+=`<path class="ln" d="M${H.map((v,i)=>`${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('L')}"/><circle cx="${X(hi)}" cy="${Y(mx)}" r="5"/><text class="pk" x="${X(hi)}" y="${Y(mx)-10}" text-anchor="${an(X(hi))}">최고 ${f(mx,0)}</text><circle cx="${X(lo)}" cy="${Y(mn)}" r="5"/><text class="pk" x="${X(lo)}" y="${Y(mn)+19}" text-anchor="${an(X(lo))}">최저 ${f(mn,0)}</text><g class="hv" visibility="hidden"><line class="cx" y1="44" y2="${B}"/><circle r="5"/></g>`;
    s.setAttribute('viewBox',`0 0 ${W} ${HT}`);s.style.height=HT+'px';s.innerHTML=o;
    const hv=s.querySelector('.hv');let at=N-1;
    const show=i=>{at=Math.max(0,Math.min(N-1,i));const x=X(at),c=hv.querySelector('circle'),l=hv.querySelector('line');c.setAttribute('cx',x);c.setAttribute('cy',Y(H[at]));l.setAttribute('x1',x);l.setAttribute('x2',x);hv.setAttribute('visibility','visible');tip.hidden=false;g.querySelector('.ft-h').hidden=true;tip.innerHTML=`${dw(F.days[at])}<b>${f(H[at],1)}원</b>`;tip.style.left=Math.max(0,Math.min(W-tip.offsetWidth,x-tip.offsetWidth/2))+'px';s.setAttribute('aria-label',`${dw(F.days[at])} ${f(H[at],1)}원`);},
      mv=e=>show(Math.round((e.clientX-s.getBoundingClientRect().left-L)/(R-L)*(N-1)));
    s.addEventListener('pointerdown',mv);s.addEventListener('pointermove',mv);s.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){hv.setAttribute('visibility','hidden');tip.hidden=true;g.querySelector('.ft-h').hidden=false;}});
    s.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();show(at+k);}});};
});

};
/* 코스: 1일차만 펼쳐 두고 나머지 날은 눌러서 열기 */
TC.days = () => document.querySelectorAll('.g-days').forEach(g => { const L = [...g.querySelectorAll('.day')]; if (L.length < 2) return;
  L.forEach((d, i) => { const h = d.querySelector('.day-head'), b = document.createElement('button'); b.type = 'button'; b.className = 'day-tg'; h.append(b);
    const ko = TC.lang === 'ko', set = o => { d.classList.toggle('shut', !o); b.setAttribute('aria-expanded', String(o)); b.setAttribute('aria-label', ko ? (i + 1) + '일차 ' + (o ? '접기' : '펼치기') : 'Day ' + (i + 1)); };
    d.openDay = () => set(true); set(i === 0); h.addEventListener('click', e => { if (!e.target.closest('.day-map,a')) set(d.classList.contains('shut')); }); }); });

/* ───── 찾기: 도시, 준비물, 계산기, 그리고 '3만 엔' 같은 금액을 바로 계산 ───── */
const BASE = new URL('..', document.currentScript ? document.currentScript.src : location.href).href;
const SR_CITY = [
  ['오사카', 'osaka', 1, '일본', '유니버설 usj 도톤보리'], ['교토', 'kyoto', 1, '일본', '기요미즈데라 청수사 금각사 아라시야마 후시미 이나리 기온'], ['도쿄', 'tokyo', 1, '일본', '동경 시부야 하라주쿠 디즈니'], ['후쿠오카', 'fukuoka', 1, '일본', '하카타 다자이후'],
  ['삿포로', 'sapporo', 1, '일본', '홋카이도 북해도 오타루 눈축제'], ['미야코지마', 'miyakojima', 1, '일본', '미야코'], ['이시가키', 'ishigaki', 1, '일본', '이시가키지마 카비라 다케토미 야에야마'], ['오키나와', 'okinawa', 1, '일본', '나하 츄라우미'],
  ['타이베이', 'taipei', 1, '대만', '타이페이 지우펀 야시장'], ['방콕', 'bangkok', 1, '태국', '왕궁 수상시장'], ['푸껫', 'phuket', 0, '태국', '푸켓 피피섬'],
  ['다낭', 'danang', 1, '베트남', '호이안 바나힐'], ['나트랑', 'nhatrang', 1, '베트남', '냐짱 빈원더스'], ['싱가포르', 'singapore', 1, '싱가포르', '싱가폴 센토사'],
  ['홍콩', 'hongkong', 0, '홍콩', '피크트램'], ['상하이', 'shanghai', 0, '중국', '상해 와이탄 디즈니'], ['칭다오', 'qingdao', 0, '중국', '청도 맥주'],
  ['세부', 'cebu', 0, '필리핀', '호핑 막탄'], ['보홀', 'bohol', 0, '필리핀', '팡라오 초콜릿힐'], ['쿠알라룸푸르', 'kualalumpur', 0, '말레이시아', '코타 말라카'], ['발리', 'bali', 0, '인도네시아', '우붓']];
const SR_TALK = {일본: ['japan', '일본어'], 중국: ['china', '중국어'], 대만: ['taiwan', '중국어'], 홍콩: ['hongkong', '광둥어'], 태국: ['thailand', '태국어'], 베트남: ['vietnam', '베트남어'], 말레이시아: ['malaysia', '말레이어'], 싱가포르: ['singapore', '영어'], 필리핀: ['philippines', '영어'], 인도네시아: ['indonesia', '인도네시아어']};
TC.CITY = SR_CITY; TC.TALK = SR_TALK;
const SR = () => {
  const o = [], add = (t, d, u, k) => o.push({t, d, u, k: (t + ' ' + k).toLowerCase().replace(/\s+/g, '')});
  const of = c => SR_CITY.filter(x => x[3] === c).map(x => x[0] + x[4]).join(' ');
  /* 0: 코스만, 1: 경비와 코스, 2: 경비만 */
  SR_CITY.forEach(([n, s, h, c, k]) => {
    if (h) add(`${n} 경비`, '1인당 얼마 드는지', s + '-cost', `${c} ${k} 비용 예산 가격 물가`);
    if (h < 2) add(`${n} 코스`, '날짜별 일정과 지도', 'guide/' + s, `${c} ${k} 일정 여행 지도 날씨 관광`);
  });
  add('여행 예약', '항공권, 숙소, 입장권, eSIM', 'book', '예약 항공권 비행기표 숙소 호텔 입장권 티켓 투어 esim 이심 유심 스카이스캐너 아고다 트립닷컴 클룩 네이버');
  add('여행 준비물', '짐과 예약할 것을 한눈에', 'plan', '일정 준비물 짐 체크리스트 캐리어 여권 항공권 숙소 호텔 esim 이심 유심 보험 로밍 ai');
  add('엔화 계산기', '금액표, 암산법, 환전 팁', 'yen', of('일본') + ' 일본 엔 100엔 환전 환율 트래블카드');
  add('베트남 동 계산기', '0 하나 빼고 반으로', 'dong', of('베트남') + ' vnd 환전 환율');
  add('바트 계산기', '금액표, 암산법, 환전 팁', 'baht', of('태국') + ' 태국 환전 환율 atm');
  add('대만 달러 계산기', '금액표, 암산법, 환전 팁', 'twd', of('대만') + ' 대만 twd 환전 환율');
  add('오늘의 환율', '14개 나라 돈과 6개월 그래프', 'exchange', '환율 환전계산기 달러 유로 위안 페소 링깃 루피아 파운드 환전 미국 유럽');
  add('경비 직접 계산', '넣으면 총액과 1인당 예산', 'budget', '예산 비용 도시별 비교');
  add('내 여행 계획표', '일정, 경비, 준비물을 표 하나로. 엑셀 저장', 'trip', '엑셀 표 일정표 계획 엑셀로 내보내기 xlsx 스케줄');
  add('N빵 정산', '누가 누구에게 얼마 보낼지', 'settle', '엔빵 더치페이 나누기 송금 친구 계산');
  add('일본 면세 환급', '얼마 돌려받는지', 'japan-tax-refund', of('일본') + ' 택스리펀드 돈키호테 쇼핑 세금 소비세');
  add('일본 숙박세 계산기', '도시별 1인 1박 숙박세와 원화 환산', 'japan-hotel-tax', of('일본') + ' 숙박세 호텔세 교토 도쿄 오사카 후쿠오카 삿포로 오키나와 미야코지마 이시가키 세금');
  add('도시별 경비 비교', '몇 명이든 12개 도시를 싼 순서로', 'family', '가족 여행 혼자 둘이 부모님 아이 아기 효도 4인 설 연휴');
  Object.entries(SR_TALK).forEach(([c, [s, l]]) => add(`${c} 여행 회화`, `${l} 발음 듣기와 주의할 점`, 'talk/' + s, `${l} ${of(c)} 말 인사 번역 예절 팁`));
  add('비행기 타는 순서', '공항 도착부터 입국심사까지', 'flight', '공항 처음 수하물 기내 액체 보조배터리 보안검색 입국심사 체크인');
  add('나라별 필수 앱', '예약, 택시, 지도, 결제', 'apps', '그랩 택시 어플 우버 지도 입국신고 예약');
  add('한국 코스', '1박 2일부터 6박 7일까지', 'korea', '서울 부산 경주 국내');
  add('한국 문화와 예절', '외국인 친구에게 알려 주기', 'culture', '외국인');
  add('오늘의 여행운', '띠별 행운의 여행지', 'luck', '운세 띠 재미');
  add('문의와 제안', '틀린 정보나 바라는 점', 'contact', '문의 연락 제보');
  return o;
};
const SR_CUR = [['홍콩달러', 'HKD'], ['대만달러', 'TWD'], ['싱가포르달러', 'SGD'], ['호주달러', 'AUD'], ['달러', 'USD'], ['불', 'USD'], ['엔화', 'JPY'], ['엔', 'JPY'], ['유로', 'EUR'], ['바트', 'THB'], ['동', 'VND'], ['위안', 'CNY'], ['루피아', 'IDR'], ['페소', 'PHP'], ['파운드', 'GBP'], ['링깃', 'MYR'], ['원', 'KRW']];
TC.money = q => {
  const m = q.replace(/[\s,]/g, '').match(/^(\d+(?:\.\d+)?)(억|천만|백만|십만|만|천|백)?(?:(\d+)(천|백)?)?([가-힣]+?)(?:은|는|이|얼마|몇원|환율|계산)*$/);
  if (!m) return null;
  const U = {억: 1e8, 천만: 1e7, 백만: 1e6, 십만: 1e5, 만: 1e4, 천: 1e3, 백: 100}, c = SR_CUR.find(x => x[0] === m[5]);
  if (!c) return null;
  const n = Number(m[1]) * (U[m[2]] || 1) + (m[3] ? Number(m[3]) * (U[m[4]] || 1) : 0);
  return n > 0 && n < 1e13 ? {n, c: c[1]} : null;
};
TC.find = (q, list) => {
  const ws = q.toLowerCase().trim().split(/\s+/).filter(Boolean); if (!ws.length) return [];
  const one = ws.join('');
  return list.map((x, i) => { const t = x.t.toLowerCase().replace(/\s+/g, '');
    const hit = x.k.includes(one) || ws.every(w => x.k.includes(w)); if (!hit) return null;
    return {x, i, s: (t.startsWith(one) ? 0 : t.includes(one) ? 1 : ws.some(w => t.includes(w)) ? 2 : 3)}; }).filter(Boolean).sort((a, b) => a.s - b.s || a.i - b.i).map(r => r.x).slice(0, 8);
};
TC.search = () => {
  const opens = document.querySelectorAll('.srbtn,[data-search]'); if (!opens.length || !window.HTMLDialogElement) return;
  let d, list, inp, out, R = null;
  const row = x => `<li><a href="${BASE}${x.u}"><b>${TC.esc(x.t)}</b><small>${TC.esc(x.d)}</small></a></li>`;
  const draw = () => {
    const q = inp.value, m = TC.money(q); let h = '';
    if (m && R) { const page = {JPY: 'yen', VND: 'dong', THB: 'baht', TWD: 'twd'}[m.c];
      if (m.c === 'KRW') h = `<div class="sr-m"><p>${TC.grp(m.n)}원이면</p>${['JPY', 'USD', 'VND', 'THB', 'TWD'].map(c => `<p><b>${TC.grp((m.n / R.rates[c]).toFixed(c === 'JPY' || c === 'VND' ? 0 : 1))}</b> ${TC.NAME[c]}</p>`).join('')}</div>`;
      else h = `<a class="sr-m" href="${BASE}${page ? `${page}?amt=${m.n}` : `exchange?from=${m.c}&amt=${m.n}`}"><p>${TC.grp(m.n)}${TC.NAME[m.c]}</p><p class="v">${Math.round(m.n * R.rates[m.c]).toLocaleString('ko-KR')}원</p></a>`;
      h += `<p class="rate-c">${TC.creditHTML(R)}</p>`; }
    const r = m ? [] : TC.find(q, list);
    if (r.length) h += `<ul class="sr-l">${r.map(row).join('')}</ul>`;
    else if (!m && q.trim()) h += `<p class="sr-n">'${TC.esc(q.trim())}'에 맞는 페이지가 아직 없어요. <a href="${BASE}contact">추가해 달라고 하기</a></p>`;
    else if (!m) h += `<p class="sr-h">많이 찾는 것</p><div class="sr-c">${['오사카', '도쿄', '다낭', '3만 엔', '10만 동', '짐', '면세', '회화'].map(w => `<button type="button">${w}</button>`).join('')}</div>`;
    out.innerHTML = h;
  };
  const open = () => {
    if (!d) { list = SR(); d = document.createElement('dialog'); d.className = 'fxd srd'; d.setAttribute('aria-label', '사이트에서 찾기');
      d.innerHTML = '<form class="sr-f" role="search"><input type="search" enterkeyhint="search" autocomplete="off" placeholder="도시, 준비물, 3만 엔" aria-label="찾을 말"><button type="button" aria-label="닫기">✕</button></form><div class="sr-o" aria-live="polite"></div>';
      document.body.append(d); inp = d.querySelector('input'); out = d.querySelector('.sr-o');
      inp.addEventListener('input', draw);
      d.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const a = out.querySelector('.sr-l a,a.sr-m'); if (a) location.href = a.href; });
      d.addEventListener('click', e => { if (e.target === d || e.target.closest('.sr-f button')) return d.close(); const b = e.target.closest('.sr-c button'); if (b) { inp.value = b.textContent; draw(); } });
      TC.rates().then(r => { R = r; draw(); }); }
    inp.value = ''; draw(); d.showModal(); inp.focus();
  };
  opens.forEach(b => b.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); open(); }));
};

/* ───── 경비 글과 코스에 '친구에게 보내기' ───── */
TC.share = () => {
  if (TC.lang !== 'ko') return;
  const p = location.pathname.replace(/\.html$/, ''), cost = /-cost$/.test(p), guide = /\/guide\/[a-z]+$/.test(p);
  if (!cost && !guide) return;
  const at = document.querySelector(cost ? '.article .btn' : '.g-hero .facts'); if (!at) return;
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn-ghost shr'; b.textContent = '친구에게 보내기';
  if (cost) at.after(' ', b); else { const w = document.createElement('p'); w.className = 'shr-p'; w.append(b); at.after(w); }
  b.addEventListener('click', async () => {
    /* 조건 쿼리(?p=3&n=4…)가 붙어 있으면 그 조건 그대로 공유해요 */
    const c = document.querySelector('link[rel=canonical]'), url = location.search ? location.href : (c ? c.href : location.href), title = document.title.split(' | ')[0];
    if (navigator.share) { try { await navigator.share({title, url}); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(title + '\n' + url); b.textContent = '링크를 복사했어요'; } catch (e) { b.textContent = '복사가 막혔어요'; }
    setTimeout(() => b.textContent = '친구에게 보내기', 2200);
  });
};

/* ───── 전체 메뉴: 위쪽 6칸과 같은 이름, 같은 순서 ───── */
const MENU = [['내 여행', [['trip', '내 여행 계획표 (엑셀)']]], ['경비', [['family', '도시별 비교'], ['budget', '직접 계산']]], ['코스', [['courses', '도시별 코스']]], ['예약', [['book#air', '항공권'], ['book#bed', '숙소'], ['book#fun', '입장권'], ['book#sim', 'eSIM']]],
  ['준비물', [['plan', '여행 준비물'], ['flight', '비행기 타는 순서'], ['talk/japan', '여행 회화'], ['apps', '나라별 필수 앱']]],
  ['환율', [['exchange', '오늘의 환율'], ['japan-tax-refund', '일본 면세 환급'], ['japan-hotel-tax', '일본 숙박세']]], ['N빵 정산', [['settle', '같이 쓴 돈 나누기']]],
  ['외국인 친구와', [['korea', '한국 여행 코스'], ['culture', '한국 문화와 예절'], ['apps#korea', '한국에서 쓰는 앱']]], ['그 밖에', [['luck', '오늘의 여행운'], ['contact', '문의하기']]]];
TC.menu = () => {
  const b = document.querySelector('.mnbtn'); if (!b || !window.HTMLDialogElement) return; let d;
  b.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault();
    if (!d) { d = document.createElement('dialog'); d.className = 'fxd mnd'; d.setAttribute('aria-labelledby', 'mn-t');
      d.innerHTML = `<div class="fxd-h"><h2 id="mn-t">전체 메뉴</h2><button type="button" aria-label="닫기">✕</button></div><div class="mn-b">${MENU.map(([h, l]) => `<h3>${h}</h3><div>${l.map(([u, n]) => `<a href="${new URL(u, BASE).href}">${n}</a>`).join('')}</div>`).join('')}</div>`;
      document.body.append(d); d.addEventListener('click', ev => { if (ev.target === d || ev.target.closest('.fxd-h button,a')) d.close(); }); }
    TC.show(d); });
};

/* ───── 지금 짜는 여행: 첫 화면, 준비물, 계획표가 같은 도시·날짜·인원을 써요 ───── */
/* RED = 밤 비행기로 하루가 더 붙는 도시(3박 5일), COST = 도시별 보통 경비(원): 항공, 1박 방값, 식비/일, 교통/일, 관광, 쇼핑, eSIM·보험, 예비비 */
TC.RED = {danang: 1, nhatrang: 1, cebu: 1, bohol: 1, phuket: 1, bali: 1};
TC.COST = {"tokyo":[350000,149220,49740,16580,49740,165800,20000,50000],"osaka":[300000,124350,41450,12435,99480,165800,20000,50000],"kyoto":[300000,149220,41450,19896,41450,165800,20000,50000],"fukuoka":[300000,124350,41450,8290,16580,165800,20000,50000],"sapporo":[550000,149220,49740,16580,49740,165800,20000,50000],"danang":[350000,76800,25600,12800,81920,51200,20000,50000],"nhatrang":[350000,76800,25600,10240,76800,51200,20000,50000],"bangkok":[450000,97500,31200,11700,78000,117000,20000,50000],"taipei":[350000,120900,48360,12090,80600,120900,20000,50000],"ishigaki":[480000,124350,45595,41450,107770,82900,20000,50000],"miyakojima":[450000,174090,49740,41450,107770,82900,20000,50000],"okinawa":[400000,132640,45595,37305,37305,165800,20000,50000],"singapore":[600000,205600,61680,15420,143920,102800,20000,50000],"hongkong":[390000,187720,68260,17070,68260,170660,20000,50000],"shanghai":[350000,119780,39930,8980,79850,99810,20000,50000],"qingdao":[200000,89830,39930,9980,39930,59890,20000,50000],"phuket":[520000,109740,39190,23520,156770,78390,20000,50000],"cebu":[390000,83310,24990,10410,135370,41650,20000,50000],"bohol":[360000,93720,24990,12500,93720,31240,20000,50000],"kualalumpur":[450000,96000,25600,12800,80000,96000,20000,50000],"bali":[730000,108930,21790,18150,94400,36310,20000,50000]};
/* 차로 다니는 도시: 4명까지 한 대라 사람 수가 아니라 차 수로 곱해요 (COST 의 교통비는 둘이 나눈 값) */
TC.CAR = {okinawa: '렌터카', miyakojima: '렌터카', ishigaki: '렌터카', danang: '그랩', nhatrang: '그랩'};
TC.WHO = [[1, '1명'], [2, '2명'], [3, '3명'], [4, '4명'], [5, '5명'], [6, '6명'], [7, '7명'], [8, '8명'], ['kid', '어른 2명, 아이 1명']];
TC.iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
TC.addDay = (s, n) => { const [y, m, d] = s.split('-').map(Number); return TC.iso(new Date(y, m - 1, d + n)); };
TC.costOf = (c, n, p) => { const u = TC.COST[c], kid = p === 'kid', A = kid ? 2 : +p, K = kid ? 1 : 0, P = A + K, d = +n + 1, rooms = Math.ceil(P / 2), v = u || [0, 0, 0, 0, 0, 0, 0, 0], car = TC.CAR[c];
  return [['항공권', '왕복', v[0] * P], ['숙소', `${n}박, 방 ${rooms}개`, v[1] * n * rooms], ['식비', `${d}일`, v[2] * d * (A + .7 * K)], ['교통', car ? `${car} ${Math.ceil(P / 4)}대, ${d}일` : `${d}일`, v[3] * d * (car ? 2 * Math.ceil(P / 4) : P)], ['관광·입장료', '', v[4] * (A + .5 * K)], ['쇼핑', '', v[5] * A], ['eSIM·보험', '', v[6] * P], ['예비비', '', v[7] * P]]; };
const pwho = S => S.who === 'solo' ? 1 : S.who === 'kid' && (S.n ?? 3) === 3 ? 'kid' : Math.min(8, S.n || 2);
TC.trip = () => { const t = {c: '', n: 3, p: 2, ...TC.store.get('tc_trip', {})}, P = TC.store.get('tc_plan', null), S = P && !P.ex && P.S && P.S.to === t.c ? P.S : null, red = TC.RED[t.c] || 0; let d1 = t.d || '', n = +t.n;
  if (S) { if (S.d1) d1 = S.d1; if (S.d1 && S.d2) { const k = Math.round((new Date(S.d2) - new Date(S.d1)) / 864e5) - red; if (k > 0) n = k; } }
  return {c: t.c, n, red, days: n + 1 + red, p: S && S.who ? pwho(S) : t.p === 'kid' ? 'kid' : +t.p, d1, d2: d1 ? TC.addDay(d1, n + red) : '', plan: S ? P : null}; };
/* 고친 값은 준비물 화면에도 같이 넣어요 (같은 도시를 짜고 있을 때만) */
TC.setTrip = x => { const o = TC.store.get('tc_trip', {}), now = {...TC.trip(), ...x}, red = TC.RED[now.c] || 0; TC.store.set('tc_trip', {...o, c: now.c, n: now.n, p: now.p, d: now.d1});
  const P = TC.store.get('tc_plan', null); if (!P || P.ex || !P.S || P.S.to !== now.c) return; const S = P.S;
  if (now.d1) { S.d1 = now.d1; S.d2 = TC.addDay(now.d1, now.n + red); } else { delete S.d1; delete S.d2; } S.len = `${now.n}박 ${now.n + 1 + red}일`;
  if ('p' in x) { if (x.p === 'kid') { S.who = 'kid'; S.n = 3; } else if (+x.p === 1) S.who = 'solo'; else { S.n = +x.p; if (S.who === 'solo' || S.who === 'kid') delete S.who; } }
  TC.store.set('tc_plan', P); };

/* ───── 다음 순서: 경비 → 코스 → 예약 → 준비물 → 비행기 ───── */
TC.next = () => {
  if (TC.lang !== 'ko') return;
  const p = location.pathname.replace(/\.html$/, ''), m = p.match(/\/([a-z]+)-cost$/) || p.match(/\/guide\/([a-z]+)$/), x = m && SR_CITY.find(c => c[1] === m[1]), foot = document.querySelector('footer');
  if (!foot) return;
  const st = TC.store.get('tc_trip', {}); let n;
  /* family에서 조건을 들고 들어온 경비 글(?p=…&n=… 또는 ?from=family)은 둘러보는 것이지 고른 게 아니에요. 첫 화면 도시를 덮어쓰지 않아요 */
  const Q = new URLSearchParams(location.search), cmp = Q.get('from') === 'family' || (Q.has('p') && Q.has('n'));
  if (x) { if (!cmp) TC.store.set('tc_trip', {...st, c: x[1], s: st.c === x[1] ? st.s || 0 : 0});
    n = /-cost$/.test(p) && x[2] === 1 ? [`${x[0]} 코스`, '추천 일정을 보거나, 직접 골라 짜요', 'guide/' + x[1]] : [`${x[0]} 예약`, '항공권, 숙소, 입장권, eSIM', 'book?c=' + x[1]]; }
  else if (/\/book$/.test(p)) { const c = SR_CITY.find(c => c[1] === st.c); n = c ? [`${c[0]} 준비물`, '짐과 예약한 것을 하나씩 체크해요', `plan?to=${c[1]}&go=pack`] : ['여행 준비물', '짐과 예약한 것을 하나씩 체크해요', 'plan']; }
  else if (/\/flight$/.test(p)) { const c = SR_CITY.find(c => c[1] === st.c), k = c && SR_TALK[c[3]]; n = k ? [`${k[1]} 회화`, '발음 듣기와 크게 보여 주기', 'talk/' + k[0]] : ['오늘의 환율', '자주 가는 나라 돈을 한눈에', 'exchange']; }
  if (!n) return;
  const d = document.createElement('div'); d.className = 'wrap nx';
  d.innerHTML = `<a href="${BASE}${n[2]}"><span><small>다음 순서</small><b>${TC.esc(n[0])}</b><small>${TC.esc(n[1])}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></a><p><a href="${BASE}">${(x && !cmp) || st.c ? '내 여행 순서로 돌아가기' : '처음부터 순서대로 보기'}</a></p>`;
  foot.before(d);
};

/* ───── 통화 페이지(엔화, 동, 바트, 대만 달러): 표의 원화를 오늘 환율로 ───── */
TC.curPage = () => {
  const root = document.querySelector('[data-curpage]'); if (!root) return;
  const c = root.dataset.curpage, qa = TC.num(new URLSearchParams(location.search).get('amt'));
  TC.fxCalc(document.getElementById('fc'), '', {fee: 1, start: {from: c, to: 'KRW', amt: qa > 0 ? String(qa) : root.dataset.amt}});
  TC.rates().then(r => { const k = r.rates[c]; if (!r.live) return;
    document.querySelectorAll('[data-w]').forEach(e => { const [a, b] = e.dataset.w.split('-').map(Number), f = v => { const w = v * k; return (w >= 1e4 ? Math.round(w / 100) * 100 : Math.round(w / 10) * 10).toLocaleString('ko-KR'); }; e.textContent = (b ? f(a) + '~\u200b' + f(b) : f(a)) + '원'; });
    document.querySelectorAll('[data-f]').forEach(e => { const v = e.dataset.f / k, u = c === 'VND' ? 1000 : c === 'JPY' ? 10 : 1; e.textContent = (Math.round(v / u) * u).toLocaleString('ko-KR') + TC.NAME[c]; });
    const g = document.getElementById('gap'); if (g) { const p = (k / g.dataset.k - 1) * 100; g.textContent = Math.abs(p) < .5 ? '오늘은 암산과 실제 환율이 거의 같아요.' : `오늘은 실제가 암산보다 ${Math.abs(p).toFixed(1)}% ${p > 0 ? '비싸요' : '싸요'}.`; }
    const s = document.getElementById('asof'); if (s) s.innerHTML = TC.creditHTML(r);
  });
};
const boot3 = () => {
  TC.fxBtn(); TC.board(); TC.days(); TC.search(); TC.menu(); TC.share(); TC.next(); TC.curPage();
  document.querySelectorAll('.wx[data-c]').forEach(TC.weather);
  document.querySelectorAll('.fx[data-cur]').forEach(TC.fxLine);
  TC.appIcons();
  const maps = [...document.querySelectorAll('.rmap')];
  if (maps.length) {
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { TC.rmap(e.target); io.unobserve(e.target); } }), {rootMargin: '300px'});
      maps.forEach(m => io.observe(m));
    } else maps.forEach(TC.rmap);
  }
};

const boot2 = () => { boot(); langbar(); boot3(); const h = document.querySelector('.hero[data-flight]'); if (h) requestAnimationFrame(() => TC.flight(h)); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot2); else boot2();
}

/* ───── 언어 줄: 눌러도 보던 자리에 그대로 있고, 뒤로 가기에 언어가 쌓이지 않아요 ───── */
document.addEventListener('DOMContentLoaded', () => {
  const L = document.querySelector('.fr-l'), K = 'tc_lang_y'; if (!L || !L.offsetParent) return;
  const at = () => L.getBoundingClientRect().top;
  try { const y = sessionStorage.getItem(K); sessionStorage.removeItem(K);
    if (y !== null) { const fix = () => scrollBy({top: at() - y, behavior: 'instant'}); fix(); requestAnimationFrame(fix); } } catch (_) {}
  L.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (a.hasAttribute('aria-current')) return;
    try { sessionStorage.setItem(K, at()); } catch (_) {} location.replace(a.href); });
  document.querySelectorAll('.fr-s a').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem(K, at()); } catch (_) {} }));
});

/* 예약 버튼 누른 횟수 세기. 회사 이름과 누른 쪽만 세고, 누가 눌렀는지는 남기지 않아요. 제휴 번호가 없는 링크는 이름 뒤에 -free 가 붙어요 */
TC.clickPath = (href, page) => {
  let u; try { u = new URL(href); } catch (_) { return ''; }
  const M = [['klook.com', 'klook', () => u.searchParams.get('aid')], ['trip.com', 'tripcom', () => /[?&]allianceid=\d/i.test(u.search)], ['coupang.com', 'coupang', () => u.hostname === 'link.coupang.com'],
    ['agoda.com', 'agoda', () => u.searchParams.get('cid')], ['kkday.com', 'kkday', () => u.searchParams.get('cid')], ['booking.com', 'booking', () => u.searchParams.get('aid')],
    ['flight.naver.com', 'naver', () => 0], ['hotels.naver.com', 'naver', () => 0], ['skyscanner.co.kr', 'skyscanner', () => 0], ['skyscanner.net', 'skyscanner', () => 0], ['myrealtrip.com', 'myrealtrip', () => 0], ['hotelscombined.co.kr', 'hotelscombined', () => 0]];
  const m = M.find(([h]) => u.hostname === h || u.hostname.endsWith('.' + h)); if (!m) return '';
  const p = page.replace(/\.html$/, '').replace(/^\/+|\/+$/g, '').toLowerCase().replace(/[^a-z0-9_\-/]/g, '') || 'home';
  return '/c/' + m[1] + (m[2]() ? '' : '-free') + '/' + p.slice(0, 80);
};
{ let last = '', at = 0;
  const count = e => { try {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const a = e.target.closest && e.target.closest('a[href]'), p = a && TC.clickPath(a.href, location.pathname); if (!p) return;
    const k = p + a.href, now = Date.now(); if (k === last && now - at < 3000) return; last = k; at = now;
    const f = document.createElement('iframe'); f.src = p; f.title = ''; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true'); f.style.cssText = 'position:absolute;width:1px;height:1px;left:-9999px;border:0';
    document.body.appendChild(f); setTimeout(() => f.remove(), 20000);
  } catch (_) {} };
  addEventListener('click', count, true); addEventListener('auxclick', count, true); }
