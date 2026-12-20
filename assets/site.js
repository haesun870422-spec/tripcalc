/* 여행계산소 공통 스크립트: 광고, 제휴 링크, 환율 */
/* 옛 주소(pages.dev)나 www로 들어오면 대표 주소 tripcalc.kr로 보내기 */
(function(){var h=location.hostname;if(h==="tripcalc-1ut.pages.dev"||h==="www.tripcalc.kr"){location.replace("https://tripcalc.kr"+location.pathname+location.search+location.hash);}})();
{
const S = window.SITE || {};
const TC = window.TC = {};

TC.CUR = {KRW:'₩',JPY:'¥',USD:'$',EUR:'€',THB:'฿',VND:'₫',TWD:'NT$',CNY:'元',IDR:'Rp',PHP:'₱',HKD:'HK$',SGD:'S$',GBP:'£',AUD:'A$'};
TC.NAME = {KRW:'원',JPY:'엔',USD:'달러',EUR:'유로',THB:'바트',VND:'동',TWD:'대만달러',CNY:'위안',IDR:'루피아',PHP:'페소',HKD:'홍콩달러',SGD:'싱가포르달러',GBP:'파운드',AUD:'호주달러'};
/* 인터넷이 안 될 때만 쓰는 대략적인 값(1단위 = 원) */
TC.FALLBACK = {KRW:1,JPY:8.22,USD:1315,EUR:1600,THB:42,VND:0.056,TWD:45,CNY:200,IDR:0.088,PHP:25,HKD:186,SGD:1080,GBP:1850,AUD:950};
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

/* 환율: ExchangeRate-API 무료 엔드포인트(하루 1회 갱신, 출처 표시 필수) */
let ratesP = null;
/* 저장해 둔 환율에 새로 추가한 통화(예: 루피아)가 없으면 다시 받아요. 그래도 없는 통화는 대략값으로 채워요 */
const fill = rates => { const out = {...rates}; for (const c of Object.keys(TC.FALLBACK)) if (!(out[c] > 0)) out[c] = TC.FALLBACK[c]; return out; };
const complete = c => !!(c && c.rates && Object.keys(TC.FALLBACK).every(k => c.rates[k] > 0));
TC.rates = () => ratesP || (ratesP = (async () => {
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
TC.creditHTML = r => r.live
  ? `${TC.esc(r.date)} 기준 환율, 출처 <a href="https://www.exchangerate-api.com" rel="noopener">Rates By Exchange Rate API</a>`
  : `지금은 실시간 환율을 못 불러와서 대략적인 값이에요. 출처 <a href="https://www.exchangerate-api.com" rel="noopener">Rates By Exchange Rate API</a>`;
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
      '<small>이 링크로 예약하면 운영자가 제휴 수수료를 받을 수 있어요. 여러분이 내는 가격은 같아요.</small>';
  });
  /* 애드센스: 번호가 있을 때만 불러와요(자동 광고) */
  if (/^ca-pub-\d+$/.test(S.adsenseClient || '')) {
    const s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + S.adsenseClient;
    document.head.appendChild(s);
  }
  /* 환율 출처 */
  const credits = document.querySelectorAll('.rate-credit');
  if (credits.length) TC.rates().then(r => credits.forEach(el => el.innerHTML = TC.creditHTML(r)));
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  TC.fmtAll(document);
  if ('MutationObserver' in window) new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches(NUMSEL)) { if (n.value) n.value = TC.groupStr(n.value); } else TC.fmtAll(n); } }))).observe(document.body, {childList: true, subtree: true});
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
}
