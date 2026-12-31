/* 여행 코스 페이지의 "지금 날씨".
   노르웨이 기상청(MET Norway) 자료를 우리 서버가 대신 받아 저장해 두고 나눠 줘요.
   규칙(https://docs.api.met.no/doc/TermsOfService): 이름 밝히기, Expires 전에는 다시 묻지 않기,
   If-Modified-Since 쓰기, 좌표는 소수 4자리까지, 출처 표시(CC BY 4.0). */
const CITY = {
  tokyo: [35.6812, 139.7671, 9], kyoto: [35.0116, 135.7681, 9], osaka: [34.6937, 135.5023, 9], fukuoka: [33.59, 130.402, 9], sapporo: [43.062, 141.354, 9],
  ishigaki: [24.3448, 124.1572, 9], miyakojima: [24.805, 125.281, 9], shanghai: [31.23, 121.474, 8], qingdao: [36.0671, 120.3826, 8], hongkong: [22.3193, 114.1694, 8],
  taipei: [25.033, 121.5654, 8], singapore: [1.2903, 103.8519, 8], kualalumpur: [3.139, 101.6869, 8], cebu: [10.3157, 123.8854, 8],
  bohol: [9.5765, 123.837, 8], bali: [-8.506, 115.262, 8], bangkok: [13.7563, 100.5018, 7], phuket: [7.8804, 98.3923, 7], nhatrang: [12.239, 109.196, 7], danang: [16.0612, 108.2275, 7],
  okinawa: [26.2124, 127.6809, 9]
};
const UA = 'tripcalc.kr/1.0 (+https://tripcalc.kr; hello@tripcalc.kr)';
const H = 3600e3, DAY = 24 * H;

export const kind = s => {
  s = s || '';
  if (s.includes('thunder')) return 'storm';
  if (s.includes('snow') || s.includes('sleet')) return 'snow';
  if (s.includes('rain')) return 'rain';
  if (s.startsWith('fog')) return 'fog';
  if (s.startsWith('partlycloudy')) return 'pc';
  if (s.startsWith('clearsky') || s.startsWith('fair')) return s.endsWith('_night') ? 'moon' : 'sun';
  return 'cloud';
};

export function digest(j, tz, now) {
  const ts = j.properties.timeseries.map(x => ({
    t: Date.parse(x.time), c: x.data.instant.details.air_temperature,
    h1: x.data.next_1_hours, h6: x.data.next_6_hours
  }));
  const sym = x => (x.h1 || x.h6)?.summary?.symbol_code;
  const cur = ts.filter(x => x.t <= now).pop() || ts[0];
  const next = ts.filter(x => x.t >= cur.t && x.t <= now + DAY);
  const temps = next.map(x => x.c);
  let rain = 0, until = 0;
  for (const x of next) {
    if (x.t < until || x.t >= now + DAY) continue;
    const p = x.h1 || x.h6; if (!p) continue;
    rain += p.details?.precipitation_amount || 0; until = x.t + (x.h1 ? H : 6 * H);
  }
  const local = t => Math.floor((t + tz * H) / DAY), today = local(now);
  const days = [1, 2, 3].map(n => {
    const d = ts.filter(x => local(x.t) === today + n), noon = (today + n) * DAY + 12 * H - tz * H;
    if (!d.length) return null;
    const m = d.filter(x => x.h1 || x.h6).sort((a, b) => Math.abs(a.t - noon) - Math.abs(b.t - noon))[0];
    const k = kind((m?.h6 || m?.h1)?.summary?.symbol_code);
    return {wd: new Date((today + n) * DAY).getUTCDay(), k: k === 'moon' ? 'sun' : k, max: Math.max(...d.map(x => x.c)), min: Math.min(...d.map(x => x.c))};
  }).filter(Boolean);
  return {now: {c: cur.c, k: kind(sym(cur))}, max: Math.max(...temps), min: Math.min(...temps), rain: Math.round(rain * 10) / 10, days};
}

const reply = (o, status, age) => new Response(JSON.stringify(o), {status, headers: {
  'content-type': 'application/json; charset=utf-8', 'cache-control': age ? `public, max-age=${age}` : 'no-store', 'x-robots-tag': 'noindex'}});

export async function onRequestGet({request, waitUntil}) {
  const c = new URL(request.url).searchParams.get('c') || '';
  if (!Object.hasOwn(CITY, c)) return reply({error: 'unknown city'}, 404);
  const [lat, lon, tz] = CITY[c], cache = caches.default, key = new Request(`https://tripcalc.kr/__wx/v1/${c}`);
  const now = Date.now(), hit = await cache.match(key);
  let old = hit ? await hit.json() : null;
  const save = o => waitUntil(cache.put(key, new Response(JSON.stringify(o), {headers: {'cache-control': 'public, max-age=43200'}})));
  if (!old || now >= old.exp) {
    try {
      const headers = {'User-Agent': UA, Accept: 'application/json'};
      if (old?.lm) headers['If-Modified-Since'] = old.lm;
      const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`, {headers});
      const exp = Math.max(Date.parse(r.headers.get('expires')) || 0, now + 30 * 60e3) + Math.floor(Math.random() * 180e3);
      if (r.status === 304 && old) old = {...old, exp};
      else if (r.ok) old = {raw: slim(await r.json()), lm: r.headers.get('last-modified'), exp};
      else if (old) old = {...old, exp: now + 15 * 60e3};
      else return reply({error: 'weather unavailable'}, 502);
      save(old);
    } catch (e) { if (!old) return reply({error: 'weather unavailable'}, 502); }
  }
  return reply(digest(old.raw, tz, now), 200, 900);
}
/* 앞으로 5일 치만 남겨서 저장해요 */
const slim = j => ({properties: {timeseries: j.properties.timeseries.filter(x => Date.parse(x.time) < Date.now() + 5 * DAY)}});
