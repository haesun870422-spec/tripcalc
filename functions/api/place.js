/* 코스에 직접 넣을 장소 찾기. 오픈스트리트맵 Nominatim을 우리 서버가 대신 물어보고 30일 동안 저장해 둬요.
   규칙(https://operations.osmfoundation.org/policies/nominatim/): 1초에 한 번까지, 이름 밝히기, 결과 저장하기, 글자마다 자동 찾기 금지, 출처 표시.
   멈춰 달라는 요청이 오면 Cloudflare 환경 변수 PLACE_OFF=1 만 넣으면 코드 수정 없이 꺼져요. */
const CITY = {
  tokyo: [35.68, 139.76], osaka: [34.75, 135.6], fukuoka: [33.55, 130.6], sapporo: [43.06, 141.4], miyakojima: [24.8, 125.27], okinawa: [26.45, 127.85],
  shanghai: [31.2, 121.4], qingdao: [36.1, 120.4], hongkong: [22.32, 114.15], taipei: [25.05, 121.6], singapore: [1.33, 103.83], kualalumpur: [3.0, 101.75],
  cebu: [10.1, 123.75], bohol: [9.75, 124.05], bali: [-8.45, 115.2], bangkok: [13.85, 100.45], phuket: [7.95, 98.4], nhatrang: [12.2, 109.17], danang: [15.98, 108.2]
};
const UA = 'tripcalc.kr/1.0 (+https://tripcalc.kr; hello@tripcalc.kr)', R = 0.9;
const reply = (o, status, age) => new Response(JSON.stringify(o), {status, headers: {
  'content-type': 'application/json; charset=utf-8', 'cache-control': age ? `public, max-age=${age}` : 'no-store', 'x-robots-tag': 'noindex'}});

/* 지도에 적힌 종류로 우리 아이콘 종류를 정해요. 그래서 음식점인지 관광지인지 묻지 않아도 돼요 */
export const kindOf = (c, t) => {
  if (c === 'shop') return t === 'mall' || t === 'department_store' ? 'shop' : /bakery|confectionery|pastry/.test(t) ? 'food' : 'shop';
  if (c === 'amenity') return /restaurant|fast_food|food_court/.test(t) ? 'food' : /cafe|ice_cream/.test(t) ? 'cafe' : /bar|pub|nightclub/.test(t) ? 'night' : t === 'marketplace' ? 'market' : t === 'place_of_worship' ? 'temple' : /bath|spa/.test(t) ? 'spa' : /ferry/.test(t) ? 'boat' : 'walk';
  if (c === 'tourism') return /museum|gallery/.test(t) ? 'museum' : /theme_park|zoo|aquarium/.test(t) ? 'theme' : /hotel|hostel|guest_house|motel|apartment/.test(t) ? 'hotel' : 'view';
  if (c === 'leisure') return /park|garden|nature_reserve/.test(t) ? 'park' : /beach/.test(t) ? 'beach' : /water_park|amusement/.test(t) ? 'theme' : 'walk';
  if (c === 'natural') return t === 'beach' ? 'beach' : 'nature'; if (c === 'waterway') return 'nature';
  if (c === 'historic') return /castle|palace/.test(t) ? 'palace' : 'view'; if (c === 'railway' || c === 'public_transport') return 'train'; if (c === 'aeroway') return 'airport';
  return 'walk';
};
export const slim = j => { const seen = new Set(); return j.map(x => {
  const a = x.address || {}, n = (x.name || x.display_name.split(',')[0]).trim().slice(0, 40);
  return {n, ll: [+(+x.lat).toFixed(5), +(+x.lon).toFixed(5)], k: kindOf(x.category, x.type), a: [a.suburb || a.quarter || a.neighbourhood || a.town || a.village, a.city || a.county || a.state].filter((v, i, L) => v && L.indexOf(v) === i).join(', ').slice(0, 60)};
}).filter(x => { const k = x.n + x.ll.map(v => v.toFixed(3)); return x.n && !seen.has(k) && seen.add(k); }).slice(0, 6); };

let next = 0;
export async function onRequestGet({request, env, waitUntil}) {
  const u = new URL(request.url).searchParams, c = u.get('c') || '', q = (u.get('q') || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  if (env?.PLACE_OFF) return reply({error: 'off'}, 503);
  if (!Object.hasOwn(CITY, c)) return reply({error: 'unknown city'}, 404);
  if (q.length < 2 || q.length > 40) return reply({error: 'bad query'}, 400);
  const cache = caches.default, key = new Request(`https://tripcalc.kr/__place/v1/${c}/${encodeURIComponent(q)}`), hit = await cache.match(key);
  if (hit) return reply(await hit.json(), 200, 86400);
  /* 1초에 한 번. 줄이 길면 기다리게 하지 않고 다시 눌러 달라고 해요 */
  const now = Date.now(), at = Math.max(now, next); if (at - now > 4000) return reply({error: 'busy'}, 429);
  next = at + 1100; if (at > now) await new Promise(r => setTimeout(r, at - now));
  const [la, lo] = CITY[c];
  try {
    const r = await fetch('https://nominatim.openstreetmap.org/search?' + new URLSearchParams({q, format: 'jsonv2', limit: '10', addressdetails: '1', 'accept-language': 'ko,en', viewbox: [lo - R, la + R, lo + R, la - R].map(v => v.toFixed(2)).join(), bounded: '1'}), {headers: {'User-Agent': UA, Referer: 'https://tripcalc.kr/', Accept: 'application/json'}});
    if (!r.ok) return reply({error: 'unavailable', s: r.status}, 502);
    const o = {r: slim(await r.json())};
    waitUntil(cache.put(key, new Response(JSON.stringify(o), {headers: {'cache-control': 'public, max-age=2592000'}})));
    return reply(o, 200, 86400);
  } catch (e) { return reply({error: 'unavailable'}, 502); }
}
