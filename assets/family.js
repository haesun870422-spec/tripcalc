/*!
 * 여행계산소 — 도시별 경비 비교 계산 (assets/family.js)
 * family.html의 계산식과 13개 *-cost.html의 "내 조건" 패널이 같은 함수를 씁니다. 외부 의존성 없음.
 *   FAMILY.calc(도시, S)          → 항목별 금액 {air,h,f,v,vk,e,t,per,...}
 *   FAMILY.rank(S)                → 13개 도시를 싼 순서로
 *   FAMILY.queryFor(S)            → 'p=3&n=4&t=알뜰&m=0&v=&u=1' (앞의 ? 없음)
 *   FAMILY.stateFromQuery(search) → S 또는 null(조건이 없을 때)
 *   S = {a:어른, k:아이, b:아기, r:방 수, n:박, t:등급, u:항공권 배수, m:한 끼 값(원), v:교통수단, shop:쇼핑비 포함}
 */
(function () {
  'use strict';
  if (window.FAMILY) return;

  /* 13개 도시 × 3등급 × 8항목(원)
     [항공(1인 왕복), 숙소(방 1개 1박), 식비(1인 하루), 교통(1인 하루), 입장료(1인), 쇼핑(어른 1인), eSIM·보험(1인), 예비비(1인)] */
  const C=[["도쿄","tokyo",{"알뜰":[250000,91190,33160,12435,22383,41450,20000,25000],"보통":[350000,149220,49740,16580,49740,165800,20000,50000],"여유":[450000,265280,82900,20725,74610,331600,30000,75000]}],["오사카","osaka",{"알뜰":[200000,82900,33160,9948,22383,41450,20000,25000],"보통":[300000,124350,41450,12435,99480,165800,20000,50000],"여유":[390000,248700,74610,16580,165800,331600,30000,75000]}],["교토","kyoto",{"알뜰":[200000,99480,33160,14922,12435,41450,20000,25000],"보통":[300000,149220,41450,19896,41450,165800,20000,50000],"여유":[390000,290150,74610,24870,99480,331600,30000,75000]}],["후쿠오카","fukuoka",{"알뜰":[200000,74610,33160,6632,6632,41450,20000,25000],"보통":[300000,124350,41450,8290,16580,165800,20000,50000],"여유":[380000,232120,74610,24870,24870,331600,30000,75000]}],["삿포로","sapporo",{"알뜰":[310000,82900,33160,12435,17409,41450,20000,25000],"보통":[550000,149220,49740,16580,49740,165800,20000,50000],"여유":[650000,290150,82900,24870,99480,331600,30000,75000]}],["다낭","danang",{"알뜰":[270000,35840,15360,7680,26624,15360,20000,25000],"보통":[350000,76800,25600,12800,81920,51200,20000,50000],"여유":[400000,179200,46080,17920,153600,102400,30000,75000]}],["나트랑","nhatrang",{"알뜰":[270000,30720,15360,6144,22016,15360,20000,25000],"보통":[350000,76800,25600,10240,76800,51200,20000,50000],"여유":[410000,204800,51200,15360,128000,102400,30000,75000]}],["방콕","bangkok",{"알뜰":[270000,46800,19500,5850,39000,39000,20000,25000],"보통":[450000,97500,31200,11700,78000,117000,20000,50000],"여유":[560000,234000,70200,19500,175500,234000,30000,75000]}],["타이베이","taipei",{"알뜰":[250000,72540,28210,8060,14105,40300,20000,25000],"보통":[350000,120900,48360,12090,80600,120900,20000,50000],"여유":[430000,261950,88660,24180,141050,241800,30000,75000]}],["이시가키","ishigaki",{"알뜰":[400000,74610,29015,29015,34818,41450,20000,25000],"보통":[480000,124350,45595,41450,107770,82900,20000,50000],"여유":[700000,240410,82900,53885,182380,248700,30000,75000]}],["미야코지마","miyakojima",{"알뜰":[300000,82900,33160,24870,16580,41450,20000,25000],"보통":[450000,174090,49740,41450,107770,82900,20000,50000],"여유":[650000,397920,82900,53885,165800,248700,30000,75000]}],["오키나와","okinawa",{"알뜰":[300000,74610,33160,14922,18238,41450,20000,25000],"보통":[400000,132640,45595,37305,37305,165800,20000,50000],"여유":[480000,265280,74610,53885,99480,331600,30000,75000]}],["싱가포르","singapore",{"알뜰":[380000,123360,30840,8224,47288,30840,20000,25000],"보통":[600000,205600,61680,15420,143920,102800,20000,50000],"여유":[850000,462600,133640,35980,246720,257000,30000,75000]}]];

  /* 택시: [시내 5km 네 번 값(차 한 대), 공항 왕복 전철·버스(1인), 공항을 택시로 오갈 때(차 한 대)], 렌터카: 하루 값(차 한 대). 원화 */
  const TX={tokyo:[85200,41450,0],osaka:[76300,16080,0],kyoto:[76300,44770,0],fukuoka:[66300,6630,0],sapporo:[83600,20390,0],okinawa:[54700,0,27400],taipei:[32200,12900,0],bangkok:[15600,3510,0],singapore:[32900,5550,0]}, CR={okinawa:74610,miyakojima:82900,ishigaki:82900,fukuoka:82900,sapporo:99480}, GR={danang:1,nhatrang:1};
  const VN = {bus: '지하철·버스', taxi: '택시', car: '렌터카', grab: '그랩'};
  const TIERS = ['알뜰', '보통', '여유'], AIRS = [1, 1.5, 2], MOVES = ['', 'bus', 'taxi', 'car'];
  const BY = {}; C.forEach(([name, id, U]) => { BY[id] = {name, id, U}; });

  const clamp = (v, lo, hi, d) => { const n = Math.round(Number(v)); return isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
  const roomsFor = S => clamp(Math.ceil((S.a + S.k) / 2), 1, 6, 1);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

  function norm(S) {
    S = S || {};
    const o = {};
    o.a = clamp(S.a == null ? 2 : S.a, 1, 9, 2);
    o.k = clamp(S.k || 0, 0, 6, 0);
    o.b = clamp(S.b || 0, 0,3, 0);
    o.n = clamp(S.n == null ? 3 : S.n, 1, 14, 3);
    o.t = TIERS.indexOf(S.t) >= 0 ? S.t : '보통';
    o.u = AIRS.indexOf(Number(S.u)) >= 0 ? Number(S.u) : 1;
    o.m = clamp(S.m || 0, 0, 30000, 0);
    o.v = MOVES.indexOf(S.v) >= 0 ? S.v : '';
    o.r = S.r == null ? roomsFor(o) : clamp(S.r, 1, 6, roomsFor(o));
    o.shop = S.shop !== false;
    return o;
  }

  /* '3명, 4박 5일' 또는 '어른 2명, 아이 1명, 4박 5일' */
  function who(S0) {
    const S = norm(S0);
    const p = S.k || S.b
      ? ['어른 ' + S.a + '명', S.k && '아이 ' + S.k + '명', S.b && '아기 ' + S.b + '명'].filter(Boolean).join(', ')
      : S.a + '명';
    return p + ', ' + S.n + '박 ' + (S.n + 1) + '일';
  }

  /* 교통: 차는 4명까지 한 대라 사람 수가 아니라 차 수로 곱해요. 도시에 없는 방법을 고르면 그 도시 기본으로 */
  function move(id, U, p, d, S) {
    const u = U[S.t][3], cars = Math.ceil(p / 4);
    const own = GR[id] ? 'grab' : id === 'miyakojima' || id === 'ishigaki' || (id === 'okinawa' && S.t !== '알뜰') ? 'car' : 'bus';
    if (S.v === 'taxi' && TX[id]) return ['taxi', TX[id][0] * cars * d + TX[id][1] * p + TX[id][2] * cars];
    if (S.v === 'car' && CR[id]) return ['car', CR[id] * cars * d];
    if (S.v === 'bus' && id === 'okinawa') return ['bus', U['알뜰'][3] * d * p];
    if (S.v === 'bus' && own === 'bus') return ['bus', (S.t === '여유' ? U['보통'][3] : u) * d * p];
    return [own, own === 'bus' ? u * d * p : u * 2 * cars * d];
  }

  /* 항목별 금액(원). family.html 카드의 숫자와 같은 식이에요 */
  function calc(id, S0) {
    const c = BY[id]; if (!c) return null;
    const S = norm(S0), U = c.U[S.t], p = S.a + S.k, d = S.n + 1;
    const air = U[0] * S.u * (p + 0.1 * S.b);
    const h = U[1] * S.r * S.n;
    const f = (S.m ? S.m * 3 : U[2]) * d * (S.a + 0.7 * S.k);
    const mv = move(id, c.U, p, d, S), vk = mv[0], v = mv[1];
    const e = U[4] * (S.a + 0.5 * S.k) + (S.shop ? U[5] * S.a : 0) + (U[6] + U[7]) * p;
    const t = air + h + f + v + e;
    const adultOnly = S.a > 1 && !S.k && !S.b, people = p + S.b;
    return {
      id: id, name: c.name, S: S, air: air, h: h, f: f, v: v, vk: vk, e: e, t: t,
      people: people, per: adultOnly ? t / S.a : t / people, perAdultOnly: adultOnly,
      airBase: U[0], moved: !!(S.v && S.v !== vk && !(S.v === 'taxi' && vk === 'grab'))
    };
  }

  function rank(S0) {
    const S = norm(S0);
    return C.map(row => calc(row[1], S)).sort((x, y) => x.t - y.t);
  }

  /* 카드에 쓰는 숫자 모양: 159만 원 / 53만 원 (원 단위 반올림) */
  const won = x => Math.round(x / 1e4).toLocaleString('ko-KR') + '만 원';
  const wonShort = x => Math.round(x / 1e4).toLocaleString('ko-KR') + '만';
  /* 작은 금액은 소수 한 자리: 4.8만 원 */
  const man = x => { const v = x / 1e4; return (v < 10 ? Math.round(v * 10) / 10 : Math.round(v)).toLocaleString('ko-KR'); };

  const QKEYS = ['p', 'k', 'b', 'r', 'n', 't', 'm', 'v', 'u', 's'];

  /* 조건 → 주소 쿼리. p는 전체 인원(어른+아이+아기), 방 수는 기본값(2명에 1개)과 다를 때만 넣어요 */
  function queryFor(S0) {
    const S = norm(S0), q = [], add = (k, v) => q.push(k + '=' + encodeURIComponent(v));
    add('p', S.a + S.k + S.b);
    if (S.k) add('k', S.k);
    if (S.b) add('b', S.b);
    if (S.r !== roomsFor(S)) add('r', S.r);
    add('n', S.n);
    add('t', S.t);
    add('m', S.m);
    add('v', S.v);
    add('u', S.u);
    if (!S.shop) add('s', 0);
    return q.join('&');
  }

  /* 주소 쿼리 → 조건. 조건이 하나도 없으면 null */
  function stateFromQuery(search) {
    const q = new URLSearchParams(search || '');
    if (!QKEYS.some(k => q.has(k))) return null;
    const k = q.has('k') ? clamp(q.get('k'), 0, 6, 0) : 0;
    const b = q.has('b') ? clamp(q.get('b'), 0, 3, 0) : 0;
    const p = q.has('p') ? clamp(q.get('p'), 1, 15, 2) : 2;
    const S = {a: Math.max(1, p - k - b), k: k, b: b, n: clamp(q.has('n') ? q.get('n') : 3, 1, 14, 3)};
    S.t = TIERS.indexOf(q.get('t')) >= 0 ? q.get('t') : '보통';
    S.m = q.has('m') ? clamp(q.get('m'), 0, 30000, 0) : 0;
    S.v = MOVES.indexOf(q.get('v') || '') >= 0 ? (q.get('v') || '') : '';
    S.u = q.has('u') && AIRS.indexOf(Number(q.get('u'))) >= 0 ? Number(q.get('u')) : 1;
    const def = roomsFor(S);
    S.r = q.has('r') ? clamp(q.get('r'), 1, 6, def) : def;
    S.shop = q.has('s') ? q.get('s') !== '0' && q.get('s') !== 'false' : true;
    return S;
  }

  /* 패널에 보여 줄 조건 한 줄: '방 2개 · 도시 물가대로 · 도시에 맞게' */
  function condText(S0) {
    const S = norm(S0), out = ['방 ' + S.r + '개', S.m ? '한 끼 ' + man(S.m) + '만 원' : '도시 물가대로', S.v ? VN[S.v] : '도시에 맞게'];
    if (S.u > 1) out.push('항공권 ' + S.u + '배');
    if (!S.shop) out.push('쇼핑 빼기');
    return out.join(' · ');
  }

  function costCity() {
    const m = location.pathname.replace(/\.html$/, '').match(/\/([a-z]+)-cost$/);
    return m && BY[m[1]] ? m[1] : '';
  }

  function copyText(t) {
    return new Promise(res => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(() => res(true), () => res(legacyCopy(t)));
      } else res(legacyCopy(t));
    });
  }
  function legacyCopy(t) {
    try {
      const a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', '');
      a.style.position = 'fixed'; a.style.opacity = '0'; document.body.append(a); a.select();
      const ok = document.execCommand('copy'); a.remove(); return ok;
    } catch (_) { return false; }
  }

  /* *-cost.html 위쪽에 "내 조건" 패널을 그려요 (쿼리 조건이 있을 때만) */
  function enhance() {
    const id = costCity(); if (!id) return;
    const S = stateFromQuery(location.search); if (!S) return;
    const art = document.querySelector('article.article'); if (!art || art.querySelector('.myc')) return;
    const R = calc(id, S), q = queryFor(S), people = R.people;
    const parts = [['항공', R.air], ['숙소', R.h], ['식비', R.f], [VN[R.vk], R.v], ['그 외', R.e]];
    const perWord = R.perAdultOnly ? '1인당 약 ' : '한 명당 약 ';
    const perLine = people > 1 ? perWord + won(R.per) : '';
    const sec = document.createElement('section');
    sec.className = 'myc'; sec.id = 'myc'; sec.setAttribute('aria-labelledby', 'myc-h');
    sec.innerHTML =
      '<p class="myc-k"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg>내 조건으로 계산했어요</p>' +
      '<h2 class="myc-h" id="myc-h">' + esc(who(S)) + ' · ' + esc(S.t) + '</h2>' +
      '<p class="myc-c">' + esc(condText(S)) + '</p>' +
      '<div class="myc-tot"><div><span>' + people + '명 총액</span><b>' + won(R.t) + '</b></div>' + (perLine ? '<em>' + perLine + '</em>' : '') + '</div>' +
      '<ul class="myc-b" aria-label="항목별 경비">' + parts.map(p => '<li><span>' + esc(p[0]) + '</span><b>' + wonShort(p[1]) + '</b></li>').join('') + '</ul>' +
      (R.moved ? '<p class="myc-n">' + esc(VN[S.v]) + '로 다니기 어려워 ' + esc(VN[R.vk]) + (R.vk === 'grab' ? '으' : '') + '로 계산했어요.</p>' : '') +
      '<div class="myc-a"><button type="button" class="myc-s" id="myc-share">이 조건으로 친구에게 보내기</button>' +
      '<a class="myc-g" href="book?c=' + id + '">이 조건으로 항공권·숙소 보기</a></div>' +
      '<p class="myc-m" id="myc-m" role="status"></p>';
    art.prepend(sec);

    /* 이 글의 정적 요약(.cost-sum)은 기본 조건 기준이라는 걸 밝혀 둬요 */
    const sum = art.querySelector('.cost-sum');
    if (sum && !art.querySelector('.myc-base')) {
      const sp = sum.querySelector('span'), base = sp ? [].map.call(sp.childNodes, n => n.nodeType === 3 ? n.textContent.replace(/\s+/g, ' ').trim() : '').filter(Boolean).join(' · ') : '';
      const note = document.createElement('p'); note.className = 'note myc-base';
      note.textContent = '이 글의 항목별 금액은 기본 조건(' + base + ' 기준)이에요. 위 “내 조건” 결과와 달라요.';
      sum.after(note);
    }

    /* '내 일정으로 바꿔 계산하기' 링크에 인원·박 수·항공권(등급·배수)을 이어 담아요 */
    const bl = art.querySelector('a[href^="budget?"]');
    if (bl) {
      try {
        const u = new URL(bl.getAttribute('href'), location.href);
        u.searchParams.set('n', String(people));
        u.searchParams.set('nights', String(S.n));
        if (u.searchParams.has('air')) u.searchParams.set('air', String(Math.round(R.airBase * S.u / 1000) * 1000));
        bl.setAttribute('href', 'budget' + u.search);
      } catch (_) {}
    }

    /* 이 조건으로 친구에게 보내기: Web Share → 클립보드 → 안내 */
    const shareUrl = location.origin + location.pathname.replace(/\.html$/, '') + '?' + q;
    const title = R.name + ' ' + S.n + '박 ' + (S.n + 1) + '일 경비';
    const text = '[' + title + '] ' + who(S) + ' · ' + S.t + ' → 총 ' + won(R.t) + (perLine ? ' · ' + perLine : '');
    const btn = sec.querySelector('#myc-share'), msg = sec.querySelector('#myc-m');
    btn.addEventListener('click', async () => {
      if (navigator.share) { try { await navigator.share({title: title, text: text, url: shareUrl}); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      const ok = await copyText(text + '\n' + shareUrl);
      msg.textContent = ok ? '링크를 복사했어요. 단톡방에 붙여 넣으세요.' : '복사가 안 됐어요. 주소창의 링크를 길게 눌러 복사해 주세요.';
      if (ok && window.TC && TC.toast) TC.toast('이 조건 링크를 복사했어요');
    });
  }

  window.FAMILY = {
    C: C, VN: VN, TIERS: TIERS, AIRS: AIRS, MOVES: MOVES, byId: BY,
    norm: norm, who: who, move: move, calc: calc, rank: rank,
    won: won, wonShort: wonShort, man: man,
    queryFor: queryFor, stateFromQuery: stateFromQuery, condText: condText,
    costCity: costCity, enhance: enhance
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', enhance); else enhance();
})();
