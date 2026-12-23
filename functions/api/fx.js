/* 오늘 환율과 최근 6개월 날짜별 환율.
   Frankfurter(https://frankfurter.dev, 여러 중앙은행 자료를 합친 무료 환율)를 우리 서버가 대신 받아 1시간 저장해 두고 나눠 줘요.
   값은 "외화 1단위 = 몇 원"이에요. 주말은 빼고, 아직 하루가 끝나지 않은 오늘(UTC) 값도 빼요. */
export const HIST = ['JPY', 'USD', 'VND', 'THB', 'TWD', 'CNY'];
export const ALL = [...HIST, 'EUR', 'IDR', 'PHP', 'HKD', 'SGD', 'GBP', 'AUD', 'MYR'];
const DAY = 864e5, iso = t => new Date(t).toISOString().slice(0, 10);

export function digest(hist, recent, now) {
  const today = iso(now), ok = d => d < today && ![0, 6].includes(new Date(d + 'T00:00:00Z').getUTCDay());
  const by = rows => { const m = {}; for (const r of rows) if (ok(r.date) && r.rate > 0) (m[r.date] ||= {})[r.quote] = 1 / r.rate; return m; };
  const full = (m, need) => Object.keys(m).filter(d => need.every(c => m[d][c] > 0)).sort();
  const sig = v => +v.toPrecision(6), R = by(recent), H = by(hist);
  const date = full(R, ALL).pop(), days = full(H, HIST).filter(d => d <= date);
  if (!date || days.length < 60 || days[days.length - 1] !== date) throw new Error('incomplete');
  return {date, rates: Object.fromEntries(ALL.map(c => [c, sig(R[date][c])])), days, h: Object.fromEntries(HIST.map(c => [c, days.map(d => sig(H[d][c]))]))};
}

const reply = (o, status, age) => new Response(JSON.stringify(o), {status, headers: {
  'content-type': 'application/json; charset=utf-8', 'cache-control': age ? `public, max-age=${age}` : 'no-store', 'x-robots-tag': 'noindex'}});

export async function onRequestGet({waitUntil}) {
  const cache = caches.default, key = new Request('https://tripcalc.kr/__fx/v1'), now = Date.now();
  const hit = await cache.match(key), old = hit ? await hit.json() : null;
  if (old && now < old.exp) return reply(old.o, 200, 1800);
  const save = (o, exp) => waitUntil(cache.put(key, new Response(JSON.stringify({o, exp}), {headers: {'cache-control': 'public, max-age=172800'}})));
  try {
    const get = async (from, q) => {
      const r = await fetch(`https://api.frankfurter.dev/v2/rates?from=${from}&base=KRW&quotes=${q.join(',')}`, {headers: {Accept: 'application/json', 'User-Agent': 'tripcalc.kr/1.0 (+https://tripcalc.kr)'}, signal: AbortSignal.timeout(6000)});
      if (!r.ok) throw new Error('upstream ' + r.status); return r.json(); };
    const s = new Date(now); s.setUTCMonth(s.getUTCMonth() - 6);
    const [h, r] = await Promise.all([get(iso(s), HIST), get(iso(now - 12 * DAY), ALL)]);
    const o = digest(h, r, now); save(o, now + 3600e3); return reply(o, 200, 1800);
  } catch (e) {
    if (old) { save(old.o, now + 15 * 60e3); return reply(old.o, 200, 600); }
    return reply({error: 'rates unavailable'}, 502);
  }
}
