/* /en/ C+B 하이브리드 홈 전용: Won converter(KRW ⇄ USD, 실제 /api/fx=TC.rates()) + Start here 카드 → 지도 목록으로 이동 */
(() => {
  'use strict';
  const D = document, TC = window.TC;

  /* ── Won converter ─────────────────────────────── */
  const fx = D.getElementById('rate');
  if (fx && TC) {
    const lIn = D.getElementById('fx-lin'), rIn = D.getElementById('fx-rin');
    const lCur = D.getElementById('fx-lcur'), rCur = D.getElementById('fx-rcur');
    const lSym = D.getElementById('fx-lsym'), rSym = D.getElementById('fx-rsym');
    const swap = D.getElementById('fx-swap'), meta = D.getElementById('fx-meta');
    const live = D.getElementById('fx-live'), liveT = D.getElementById('fx-live-t');
    const chips = [].slice.call(fx.querySelectorAll('.wfx-chip[data-amt]'));
    if (lIn && rIn && swap && meta) {
      let RATE = 1336.88; /* 1 USD = ₩… (TC.rates()가 /api/fx 실제 값으로 곧바로 덮어쓴다) */
      let dir = 'krw2usd', val = 10000, touched = false;
      const fmtKRW = n => Math.round(n).toLocaleString('en-US');
      const fmtUSD = n => n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
      const num = s => TC.num(s);
      const factor = () => dir === 'krw2usd' ? 1 / RATE : RATE; /* 왼쪽 값 → 오른쪽 값 배율 */
      const mark = () => chips.forEach(c => c.setAttribute('aria-pressed', String(dir === 'krw2usd' && Math.round(val) === +c.dataset.amt)));
      const paint = () => {
        if (dir === 'krw2usd') { lIn.value = fmtKRW(val); rIn.value = fmtUSD(val / RATE); }
        else { lIn.value = fmtUSD(val); rIn.value = fmtKRW(val * RATE); }
        mark();
      };
      const labels = () => {
        const a = dir === 'krw2usd';
        if (lCur) lCur.textContent = a ? 'KRW' : 'USD';
        if (lSym) lSym.textContent = a ? '₩' : '$';
        if (rCur) rCur.textContent = a ? 'USD' : 'KRW';
        if (rSym) rSym.textContent = a ? '$' : '₩';
        lIn.setAttribute('aria-label', a ? 'Amount in Korean won' : 'Amount in US dollars');
        rIn.setAttribute('aria-label', a ? 'Amount in US dollars' : 'Amount in Korean won');
      };
      const fromLeft = () => {
        val = num(lIn.value); touched = true;
        const out = val * factor();
        rIn.value = dir === 'krw2usd' ? fmtUSD(out) : fmtKRW(out);
        mark();
      };
      const fromRight = () => {
        const rv = num(rIn.value); touched = true;
        val = rv / factor();
        lIn.value = dir === 'krw2usd' ? fmtKRW(val) : fmtUSD(val);
        mark();
      };
      lIn.addEventListener('input', fromLeft);
      rIn.addEventListener('input', fromRight);
      lIn.addEventListener('blur', () => { if (touched) paint(); });
      rIn.addEventListener('blur', () => { if (touched) paint(); });
      chips.forEach(c => c.addEventListener('click', () => { dir = 'krw2usd'; labels(); val = +c.dataset.amt; touched = true; paint(); }));
      swap.addEventListener('click', () => {
        if (dir === 'krw2usd') { val = val / RATE; dir = 'usd2krw'; } else { val = val * RATE; dir = 'krw2usd'; }
        touched = true; labels(); paint();
      });

      const dateParts = d => { const m = /^(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})/.exec(String(d || '')); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
      const showRate = r => {
        if (!r || !r.rates || !(r.rates.USD > 0)) return;
        RATE = r.rates.USD;
        const d = dateParts(r.date);
        const long = d ? d.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'}) : '';
        const short = d ? d.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '';
        const src = r.src === 'f'
          ? '<a href="https://frankfurter.dev" rel="noopener">Frankfurter</a>'
          : '<a href="https://www.exchangerate-api.com" rel="noopener">Rates By Exchange Rate API</a>';
        const rateTxt = '1 USD = ₩' + RATE.toLocaleString('en-US', {maximumFractionDigits: 2});
        if (r.live) {
          meta.innerHTML = rateTxt + ' · ' + (long ? 'Rates as of ' + long + ' · ' : '') + 'Source: ' + src;
          if (live) live.classList.remove('est');
          if (liveT) liveT.textContent = short ? 'Live · ' + short : 'Live';
        } else {
          meta.innerHTML = rateTxt + ' (estimate) · Live rates are unavailable right now. Source: ' + src;
          if (live) live.classList.add('est');
          if (liveT) liveT.textContent = 'Estimates';
        }
        paint();
      };
      labels(); paint();
      if (typeof TC.rates === 'function') TC.rates().then(showRate).catch(() => {});
    }
  }

  /* ── Start here 카드 → 지도 탭 전환 + 그 장소 펼치기 ── */
  const sm = D.querySelector('.sm');
  if (sm) {
    const go = (k, tab) => {
      const btn = sm.querySelector('[data-s="' + tab + '"]');
      if (btn && btn.getAttribute('aria-pressed') !== 'true') btn.click();
      const d = sm.querySelector('section[data-l="' + tab + '"] details[data-p="' + k + '"]');
      if (!d) return false;
      sm.querySelectorAll('details[open]').forEach(x => { if (x !== d) x.open = false; });
      d.open = true;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => d.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'}), 60);
      return true;
    };
    D.querySelectorAll('a[data-jump]').forEach(a => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (go(a.dataset.jump, a.dataset.tab || 'top')) e.preventDefault();
    }));
  }

  /* ── 사진 출처 링크(#photo-credits)로 오면 펼쳐서 보여 주기 ── */
  const credits = D.getElementById('photo-credits');
  if (credits) {
    const openCredits = () => { if (location.hash === '#photo-credits') credits.open = true; };
    window.addEventListener('hashchange', openCredits);
    openCredits();
  }
})();
