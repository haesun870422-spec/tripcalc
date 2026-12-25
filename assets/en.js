/* 영어와 해외 언어 페이지: 원화 계산기, 서울 지도, 한국어 보여 주기. 언어별 말은 w-*.js(window.TCW) */
(() => {
const T = window.TC, D = document, el = (t, c, h) => { const e = D.createElement(t); if (c) e.className = c; if (h) e.innerHTML = h; return e; };
const N = {USD: 'US dollar', EUR: 'Euro', GBP: 'UK pound', AUD: 'Australia $', SGD: 'Singapore $', JPY: 'Japan yen', TWD: 'Taiwan $', HKD: 'Hong Kong $', CNY: 'Chinese yuan', THB: 'Thai baht', VND: 'Vietnam dong', MYR: 'Malaysia ringgit', PHP: 'Philippine peso', IDR: 'Indonesia rupiah', KRW: 'Korean won'};
const W = window.TCW, t = s => W?.t[s] || s, KEY = W ? 'tc_won_' + W.loc : 'tc_en_won', C0 = W?.cur || 'USD', dot = s => W?.dot ? s.replace(/[.,]/g, x => x === '.' ? ',' : '.') : s;
if (W) try { const d = new Intl.DisplayNames([W.loc], {type: 'currency'}); Object.keys(N).forEach(c => { N[c] = d.of(c) || N[c]; }); } catch (e) {}
const TOP = [...new Set([C0, 'USD', 'EUR', 'GBP', 'AUD', 'SGD', 'JPY', 'TWD'])].slice(0, 7), KEYS = ['7','8','9','⌫','4','5','6','C','1','2','3','0','00','000','.'], Z = ['KRW', 'JPY', 'VND', 'IDR'];
const nf = (v, c) => dot(v.toLocaleString('en-US', {maximumFractionDigits: Z.includes(c) ? 0 : 2, minimumFractionDigits: Z.includes(c) || v >= 1e6 ? 0 : 2}));
const get = () => { const s = T.store.get(KEY, {c: C0, w: 1, a: '10000'}); return N[s.c] && s.c !== 'KRW' ? s : {c: C0, w: 1, a: '10000'}; };
/* w=1이면 원화를 넣어 내 돈으로, 0이면 반대로 */
const calc = (root, keys) => {
  const st = get(); let fresh = true, R = null; const more = Object.keys(N).filter(c => c !== 'KRW' && !TOP.includes(c));
  root.className = 'fc';
  root.innerHTML = `<p class="fc-h" id="wc-h">${t('Your money')}</p><div class="fc-c fc-q" role="group" aria-labelledby="wc-h">${TOP.map(c => `<button type="button" data-q="${c}" title="${N[c]}">${c}</button>`).join('')}<select class="fc-m" aria-label="${t('Other currency')}"><option value="" hidden>${t('Other')}</option>${more.map(c => `<option value="${c}">${c} ${N[c]}</option>`).join('')}</select></div>`
  + `<div class="fc-d"><div class="fc-l fc-in"><p><small>${t('Price')}</small><b class="fc-f"></b></p><p class="fc-v"><output class="fc-a"></output></p></div><div class="fc-g"><p class="fc-u"></p><button type="button" class="fc-s" data-k="⇄"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4v15M4.5 15.5 8 19l3.5-3.5M16 20V5M12.5 8.5 16 5l3.5 3.5"/></svg><span>${t('Swap')}</span></button></div><div class="fc-l fc-out"><p><small>${t('Is about')}</small><b class="fc-to"></b></p><p class="fc-v"><output class="fc-r" aria-live="polite">…</output></p></div></div>`
  + `<div class="fc-k">${KEYS.map(k => `<button type="button" data-k="${k}"${k === '⌫' ? ` class="o" aria-label="${t('Delete')}"` : k === 'C' ? ` class="o" aria-label="${t('Clear')}"` : ''}>${k === 'C' ? t('Clear') : k === '.' ? dot('.') : k}</button>`).join('')}</div><p class="rate-c"></p>`;
  const $ = s => root.querySelector(s), M = $('.fc-m');
  const draw = () => { const F = st.w ? 'KRW' : st.c, O = st.w ? st.c : 'KRW';
    $('.fc-a').textContent = dot(T.groupStr(st.a)) || '0'; $('.fc-f').textContent = N[F]; $('.fc-to').textContent = N[O]; M.value = more.includes(st.c) ? st.c : ''; M.classList.toggle('on', more.includes(st.c));
    root.querySelectorAll('[data-q]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === st.c)));
    $('.fc-a').classList.toggle('s', $('.fc-a').textContent.length > 11); T.store.set(KEY, st); if (!R) return;
    const v = T.num(st.a) * R.rates[F] / R.rates[O], o = $('.fc-r'); o.textContent = nf(v, O); o.classList.toggle('s', o.textContent.length > 10);
    const n = {JPY: 100, VND: 10000, IDR: 10000}[st.c] || 1; $('.fc-u').textContent = `${dot(n.toLocaleString('en-US'))} ${st.c} = ₩${dot(Math.round(R.rates[st.c] * n).toLocaleString('en-US'))}`; paint(); };
  const key = k => { let a = st.a;
    if (k === '⇄') { const F = st.w ? 'KRW' : st.c, O = st.w ? st.c : 'KRW'; if (R) { const v = T.num(a) * R.rates[F] / R.rates[O]; a = String(Z.includes(O) ? Math.round(v) : Math.round(v * 100) / 100); } st.w = st.w ? 0 : 1; fresh = true; }
    else if (k === 'C') { a = '0'; fresh = false; } else if (k === '⌫') { a = a.slice(0, -1) || '0'; fresh = false; }
    else { if (fresh) { a = '0'; fresh = false; } if (k === '.') { if (!a.includes('.')) a += '.'; } else { const n = (a === '0' ? '' : a) + k; if (n.replace('.', '').length <= 10) a = n.replace(/^0+(?=\d)/, '') || '0'; } }
    st.a = a; draw(); };
  root.addEventListener('click', e => { if (e.target.closest('.fc-out')) return key('⇄'); const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) key(b.dataset.k); else if (b.dataset.q) { st.c = b.dataset.q; fresh = true; draw(); } });
  M.addEventListener('change', () => { if (M.value) { st.c = M.value; fresh = true; draw(); } });
  keys.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'SELECT') return; if (/^[\d.]$/.test(e.key)) { key(e.key); e.preventDefault(); } else if (e.key === 'Backspace') { key('⌫'); e.preventDefault(); } });
  draw(); T.rates().then(r => { R = r; draw(); $('.rate-c').innerHTML = T.creditHTML(r); });
};
const open = () => { D.querySelector('dialog.fxw')?.remove(); const d = el('dialog', 'fxd fxw', `<div class="fxd-h"><h2 id="wc-t">${t('Won calculator')}</h2><button type="button" aria-label="${t('Close')}">✕</button></div><div></div>`); d.setAttribute('aria-labelledby', 'wc-t'); D.body.append(d); calc(d.lastElementChild, d);
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.fxd-h button')) d.close(); }); T.show(d); };
/* 물가표와 버튼에 내 돈으로 얼마인지 보여 줘요 */
const paint = () => { const L = D.querySelectorAll('[data-krw]'), r1 = D.querySelector('[data-r1]'); if (!L.length && !r1) return;
  T.rates().then(R => { const c = get().c, f = v => (Z.includes(c) ? '' : '') + nf(v / R.rates[c], c) + ' ' + c; L.forEach(e => { e.textContent = '≈ ' + f(+e.dataset.krw); }); if (r1) r1.textContent = t('₩10,000 is about ') + f(10000); }); };
D.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return; if (e.target.closest('.wonbtn,[data-won]')) { e.preventDefault(); open(); } });
paint();
/* 왼쪽 위 전체 메뉴: 여행 순서대로 */
const MN = [['Before you fly', [['book', 'Book your trip'], ['apps', 'Apps to install'], ['help#entry', 'Entry rules'], ['korean', 'Learn Korean']]], ['When you land', [['airport', 'Airport to Seoul'], ['airport#late', 'Landing late'], ['subway', 'Ride the subway'], ['subway#card', 'Which card?']]],
  ['In Seoul', [['./', 'Seoul map'], ['food', 'Food and diets'], ['culture', 'Culture'], ['#won', 'Won calculator']]], ['Beyond Seoul', [['trips#dmz', 'The DMZ'], ['trips#nami', 'Nami Island'], ['trips', 'All day trips'], ['korea', 'Routes across Korea']]], ['Need help?', [['help', 'Emergency numbers'], ['help#wrong', 'Lost, sick, overcharged'], ['help#pay', 'Card problems'], ['contact', 'Contact us']]]];
let mn; D.querySelector('.enmn')?.addEventListener('click', e => { if (!window.HTMLDialogElement || e.ctrlKey || e.metaKey) return; e.preventDefault();
  if (!mn) { mn = el('dialog', 'fxd mnd', `<div class="fxd-h"><h2 id="mn-t">${t('Menu')}</h2><button type="button" aria-label="${t('Close')}">✕</button></div><div class="mn-b">${(W?.menu || MN).map(([h, l]) => `<h3>${t(h)}</h3><div>${l.map(([u, n]) => u === '#won' ? `<a href="./#rate" class="wonbtn2">${t(n)}</a>` : `<a href="${u}">${t(n)}</a>`).join('')}</div>`).join('')}</div>`); mn.setAttribute('aria-labelledby', 'mn-t'); D.body.append(mn);
    mn.addEventListener('click', x => { const w = x.target.closest('.wonbtn2'); if (w) { x.preventDefault(); mn.close(); open(); } else if (x.target === mn || x.target.closest('.fxd-h button,a')) mn.close(); }); }
  T.show(mn); });
/* 서울 지도 */
const sm = D.querySelector('.sm');
if (sm) {
  const J = JSON.parse(sm.querySelector('.sm-j').textContent), box = sm.querySelector('.sm-m'), tl = sm.querySelector('.sm-t'), sv = sm.querySelector('.sm-l'), pn = sm.querySelector('.sm-p'), S = 256;
  const X = (lo, z) => (lo + 180) / 360 * S * 2 ** z, Y = (la, z) => { const s = Math.sin(la * Math.PI / 180); return (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * S * 2 ** z; };
  let cur = 'top', on = '';
  const draw = () => { const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; const L = J.S[cur].p.map(k => [k, ...J.P[k]]);
    let z = 15; const span = z => { const xs = L.map(p => X(p[3], z)), ys = L.map(p => Y(p[2], z)); return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; };
    for (; z > 9; z--) { const b = span(z); if (b[1] - b[0] <= W - 56 && b[3] - b[2] <= H - 84) break; }
    /* 조금 더 크게: 타일을 늘려 화면을 꽉 채워요 */
    const b0 = span(z), k = Math.min(1.9, (W - 56) / Math.max(1, b0[1] - b0[0]), (H - 84) / Math.max(1, b0[3] - b0[2])), cx = (b0[0] + b0[1]) / 2 * k, cy = (b0[2] + b0[3]) / 2 * k, x0 = cx - W / 2, y0 = cy - H / 2 - 8;
    const hi = (devicePixelRatio || 1) * k >= 1.4, tz = hi ? z + 1 : z, ts = S * k / (hi ? 2 : 1); tl.textContent = ''; pn.textContent = '';
    for (let y = Math.floor(y0 / ts); y <= Math.floor((y0 + H) / ts); y++) for (let x = Math.floor(x0 / ts); x <= Math.floor((x0 + W) / ts); x++) { const i = new Image(); i.alt = ''; i.decoding = 'async'; i.src = `https://tile.openstreetmap.org/${tz}/${x}/${y}.png`; i.style.cssText = `left:${x * ts - x0}px;top:${y * ts - y0}px;width:${ts + .5}px;height:${ts + .5}px`; tl.append(i); }
    const at = [], put = L.map(p => { const ox = X(p[3], z) * k - x0, oy = Y(p[2], z) * k - y0; let x = ox, y = oy, n = 0; while (n < 24 && at.some(o => Math.hypot(o[0] - x, o[1] - y) < 34)) { n++; const a = n * 2.4, r = 16 + 5 * Math.floor(n / 4); x = ox + Math.cos(a) * r; y = oy + Math.sin(a) * r; } at.push([x, y]); return [x, y]; });
    sv.setAttribute('viewBox', `0 0 ${W} ${H}`); sv.innerHTML = J.S[cur].line ? `<polyline points="${put.map(p => p.map(v => v.toFixed(1)).join()).join(' ')}"/>` : '';
    L.forEach((p, i) => { const b = el('button', p[0] === on ? 'on' : '', String(i + 1)); b.type = 'button'; b.title = p[1]; b.setAttribute('aria-label', `${i + 1}. ${p[1]}`); b.style.left = put[i][0] + 'px'; b.style.top = put[i][1] + 'px'; b.dataset.k = p[0]; pn.append(b); }); };
  const mark = k => { on = k; pn.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); };
  const set = s => { cur = s; on = ''; sm.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === s))); sm.querySelectorAll('[data-l]').forEach(x => { x.hidden = x.dataset.l !== s; x.querySelectorAll('details').forEach(d => { d.open = false; }); }); draw(); };
  sm.addEventListener('click', e => { const s = e.target.closest('[data-s]'); if (s) return set(s.dataset.s); const b = e.target.closest('.sm-p button'); if (!b) return;
    const d = sm.querySelector(`[data-l="${cur}"] details[data-p="${b.dataset.k}"]`); sm.querySelectorAll('details[open]').forEach(x => { if (x !== d) x.open = false; }); d.open = true; mark(b.dataset.k); d.scrollIntoView({block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); });
  sm.addEventListener('toggle', e => { const d = e.target; if (d.dataset.p) { if (d.open) mark(d.dataset.p); else if (on === d.dataset.p) mark(''); } }, true);
  let lw = 0; new ResizeObserver(() => { if (box.clientWidth !== lw) { lw = box.clientWidth; draw(); } }).observe(box);
}
/* 한국어 듣기와 크게 보여 주기. 한글 배우기 쪽은 그 페이지 코드가 해요 */
const g = D.getElementById('showcard');
if (g && !D.getElementById('syl')) {
  const tts = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; if (!tts) D.documentElement.classList.add('no-tts'); let vo = null;
  const pv = () => { const v = speechSynthesis.getVoices(); vo = v.find(x => x.lang.replace('_', '-') === 'ko-KR') || v.find(x => x.lang.toLowerCase().startsWith('ko')) || null; }; if (tts) { pv(); speechSynthesis.addEventListener?.('voiceschanged', pv); }
  const say = t => { if (!tts) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'ko-KR'; u.rate = .85; if (vo) u.voice = vo; speechSynthesis.speak(u); }, i = x => D.getElementById(x);
  D.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s && s !== g) return say(s.dataset.say); const b = e.target.closest('.show'); if (!b) return; const li = b.closest('li'), t = li.querySelector('.ph-local').textContent, en = li.querySelector('.ph-ko');
    i('sc-ko').textContent = en ? en.textContent : g.dataset.hint; i('sc-local').textContent = t; i('sc-say').textContent = li.querySelector('.ph-ro').textContent; g.dataset.t = t; g.classList.toggle('long', t.length > 30); g.showModal ? g.showModal() : g.setAttribute('open', ''); });
  g.querySelector('.sc-play').addEventListener('click', () => say(g.dataset.t)); g.querySelector('.sc-close').addEventListener('click', () => g.close ? g.close() : g.removeAttribute('open')); g.addEventListener('click', e => { if (e.target === g) g.close(); });
}
/* 도움말에서 묶음으로 바로 온 경우 */
if (location.hash === '#wrong') D.querySelector('#wrong details')?.setAttribute('open', '');
})();
