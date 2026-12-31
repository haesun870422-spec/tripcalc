/* 코스에 직접 넣을 장소 찾기. 오픈스트리트맵 Nominatim을 우리 서버가 대신 물어보고 30일 동안 저장해 둬요.
   규칙(https://operations.osmfoundation.org/policies/nominatim/): 1초에 한 번까지, 이름 밝히기, 결과 저장하기, 글자마다 자동 찾기 금지, 출처 표시.
   멈춰 달라는 요청이 오면 Cloudflare 환경 변수 PLACE_OFF=1 만 넣으면 코드 수정 없이 꺼져요. */
const CITY = {
  tokyo: [35.68, 139.76], kyoto: [35.01, 135.77], osaka: [34.75, 135.6], fukuoka: [33.55, 130.6], sapporo: [43.06, 141.4], miyakojima: [24.8, 125.27], ishigaki: [24.42, 124.15], okinawa: [26.45, 127.85],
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

/* 한글로는 지도에 잘 없는 유명 가게. 현지 이름으로 바꿔 물어보고, 결과에는 한글 이름을 같이 보여 줘요 */
const BRAND = [['이치란', 'ichiran'], ['잇푸도', '一風堂'], ['블루보틀', 'blue bottle coffee'], ['스타벅스', 'starbucks'], ['쿠라스시', 'くら寿司'], ['구라스시', 'くら寿司'], ['스시로', 'スシロー'], ['규카츠 모토무라', '牛かつもと村'], ['모토무라', '牛かつもと村'],
  ['유니클로', 'uniqlo'], ['무인양품', 'muji'], ['다이소', 'daiso'], ['빅카메라', 'ビックカメラ'], ['요도바시', 'ヨドバシカメラ'], ['도큐핸즈', 'ハンズ'], ['돈키호테', 'ドン・キホーテ'], ['마츠야', '松屋'], ['요시노야', '吉野家'], ['스키야', 'すき家'], ['사이제리야', 'サイゼリヤ'], ['코메다', 'コメダ珈琲店'],
  ['포켓몬센터', 'ポケモンセンター'], ['콩카페', 'cộng cà phê'], ['피자포피스', "pizza 4p's"], ['하이디라오', 'haidilao'], ['딘타이펑', 'din tai fung'], ['팀호완', 'tim ho wan'], ['졸리비', 'jollibee'], ['맥도날드', "mcdonald's"], ['쉐이크쉑', 'shake shack']];
export const brand = q => { const b = BRAND.find(([k]) => q.replace(/\s/g, '').includes(k.replace(/\s/g, ''))); if (!b) return [q, '']; const rx = new RegExp([...b[0].replace(/\s/g, '')].join('\\s*')); return [q.replace(rx, b[1]).trim().toLowerCase(), b[0]]; };
const named = (o, ko) => ko ? {...o, r: o.r.map(x => /[가-힣]/.test(x.n) ? x : {...x, n: `${ko} (${x.n})`.slice(0, 40)})} : o;

/* 호텔 주소: 그대로 → 우편번호·번지 빼기 → 동네까지만. 뒤로 갈수록 '근처' */
export const steps = q => { const a = q.replace(/〒/g, '').replace(/\b\d{3}-\d{4}\b|\b\d{5,6}\b/g, ' ').replace(/\b(japan|taiwan|thailand|singapore|vietnam|viet nam|philippines|malaysia|indonesia|china)\b|日本|일본/gi, ' ').replace(/([a-z])[ -](city|ku|ward)\b/gi, '$1').replace(/\s+/g, ' ').replace(/(\s*,\s*)+/g, ', ').replace(/^[,\s]+|[,\s]+$/g, '');
  const jp = /[都道府県市区町村]/.test(a) && a.match(/^(.*?[^\d\s])\s*(\d+)/), b = jp ? [`${jp[1]}${jp[2]}丁目`, jp[1]] : [a.replace(/(^|,\s*)[\d][\d-]*[a-z]?\s+/gi, '$1'), a.split(', ').slice(1).join(', ').replace(/(^|,\s*)[\d][\d-]*[a-z]?\s+/gi, '$1')];
  if (/[가-힣]역$/.test(a)) b.unshift(a.slice(0, -1));
  /* 주소에 호텔 이름이 섞여 있으면 이름부터 */
  const hn = a.match(/(?:^|[,\d\s])([^,\d]*(?:hotel|hostel|\binn\b|호텔|ホテル|旅館|酒店)[^,\d]*)/i); if (hn && hn[1].trim() !== a) b.unshift(hn[1].trim());
  return [...new Set([q, a, ...b].map(x => x.trim()))].filter(x => x.length > 2).slice(0, 4); };
/* 핀 근처 이름 찾기: 호텔 먼저, 바로 옆에 호텔이 없으면 그 자리 상호. 주소의 번지가 같으면 맨 앞에(m) */
export const blockOf = q => { const m = q.replace(/\d{3}-\d{4}/g, ' ').replace(/(\d)\s*(?:丁目|番地?|号|の|−|‐|–|ー|-|chome|[-−]chome)\s*[-−]?\s*(?=\d)/gi, '$1-').match(/\d+(?:-\d+)+/); return m ? m[0] : ''; };
export const around = (hs, ps, [la, lo], q) => { const m1 = (a, b) => Math.round(Math.hypot((a[0] - la) * 111320, (a[1] - lo) * 111320 * Math.cos(la * Math.PI / 180))), bl = blockOf(q), seen = new Set();
  return [...hs, ...ps].filter(x => x && x.name).map(x => { const a = x.address || {}, h = String(a.house_number || '').replace(/[−‐–]/g, '-'), rd = (a.road || '').toLowerCase(), o = {n: x.name.trim().slice(0, 60), ll: [+(+x.lat).toFixed(5), +(+x.lon).toFixed(5)], k: kindOf(x.category, x.type)};
    o.d = m1(o.ll); if (h && (bl ? h === bl || /-/.test(h) && bl.endsWith('-' + h) : rd && q.includes(rd) && new RegExp('(^|\\D)' + h.replace(/[^\w-]/g, '') + '(\\D|$)').test(q))) o.m = 1; return o; })
    .filter(o => o.d <= 450 && !seen.has(o.n) && seen.add(o.n)).sort((a, b) => (b.m || 0) - (a.m || 0) || (b.k === 'hotel') - (a.k === 'hotel') || a.d - b.d).slice(0, 6); };
let next = 0;
const turn = async () => { const t = Math.max(Date.now(), next); if (t - Date.now() > 4000) return false; next = t + 1100; if (t > Date.now()) await new Promise(r => setTimeout(r, t - Date.now())); return true; };
const HD = {headers: {'User-Agent': UA, Referer: 'https://tripcalc.kr/', Accept: 'application/json'}}, OSM = 'https://nominatim.openstreetmap.org/';
async function nearby(c, at, q, waitUntil) {
  const ll = at.split(',').map(Number), [la, lo] = CITY[c]; if (ll.length !== 2 || !ll.every(Number.isFinite) || Math.abs(ll[0] - la) > 2 || Math.abs(ll[1] - lo) > 2) return reply({error: 'bad place'}, 400);
  const [y, x] = ll.map(v => +v.toFixed(4)), cache = caches.default, key = new Request(`https://tripcalc.kr/__near/v1/${y},${x}`), hit = await cache.match(key); let o = hit && await hit.json();
  if (!o) { try {
    const g = async (p, v) => { if (!await turn()) throw 'busy'; const r = await fetch(OSM + p + '?' + new URLSearchParams({format: 'jsonv2', addressdetails: '1', 'accept-language': 'ko,en', ...v}), HD); if (!r.ok) throw r.status; return r.json(); };
    const hs = await g('search', {q: '[tourism=hotel]', limit: '40', bounded: '1', viewbox: [x - .0045, y + .0038, x + .0045, y - .0038].map(v => v.toFixed(4)).join()});
    const cl = around(hs, [], [y, x], '').some(h => h.d < 50), p = cl ? null : await g('reverse', {lat: y, lon: x, zoom: '18', layer: 'poi'});
    o = {hs, ps: p && p.name ? [p] : []}; waitUntil(cache.put(key, new Response(JSON.stringify(o), {headers: {'cache-control': `public, max-age=${hs.length ? 2592000 : 86400}`}})));
  } catch (e) { return e === 'busy' ? reply({error: 'busy'}, 429) : reply({error: 'unavailable', s: +e || 0}, 502); } }
  return reply({r: around(o.hs, o.ps, ll, q)}, 200, 0);
}
export async function onRequestGet({request, env, waitUntil}) {
  const u = new URL(request.url).searchParams, c = u.get('c') || '', raw = (u.get('q') || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(), [q, ko] = brand(raw);
  if (env?.PLACE_OFF) return reply({error: 'off'}, 503);
  if (!Object.hasOwn(CITY, c)) return reply({error: 'unknown city'}, 404);
  if (u.get('near')) return nearby(c, u.get('near'), raw.slice(0, 200), waitUntil);
  if (raw.length < 2 || raw.length > (u.get('h') ? 120 : 40)) return reply({error: 'bad query'}, 400);
  const cache = caches.default, key = new Request(`https://tripcalc.kr/__place/v2/${u.get('h') ? 'h/' : ''}${c}/${encodeURIComponent(q)}`), hit = await cache.match(key);
  /* 못 찾은 답은 손님 폰에 오래 남기지 않아요. 나중에 찾아지게 고쳐도 계속 못 찾은 걸로 보이거든요 */
  const send = o => reply(named(o, ko), 200, o.r.length ? 86400 : 0);
  if (hit) return send(await hit.json());
  /* 1초에 한 번. 줄이 길면 기다리게 하지 않고 다시 눌러 달라고 해요 */
  const now = Date.now(), at = Math.max(now, next); if (at - now > 4000) return reply({error: 'busy'}, 429);
  next = at + 1100; if (at > now) await new Promise(r => setTimeout(r, at - now));
  const [la, lo] = CITY[c];
  const ask = q => fetch('https://nominatim.openstreetmap.org/search?' + new URLSearchParams({q, format: 'jsonv2', limit: '10', addressdetails: '1', 'accept-language': 'ko,en', viewbox: [lo - R, la + R, lo + R, la - R].map(v => v.toFixed(2)).join(), bounded: '1'}), {headers: {'User-Agent': UA, Referer: 'https://tripcalc.kr/', Accept: 'application/json'}});
  try {
    let o = {r: []};
    for (const [i, x] of (u.get('h') ? steps(q) : [q]).entries()) {
      if (i) { const t = Math.max(Date.now(), next); next = t + 1100; await new Promise(r => setTimeout(r, t - Date.now())); }
      const r = await ask(x); if (!r.ok) return reply({error: 'unavailable', s: r.status}, 502);
      o = {r: slim(await r.json()), ...(i > 1 ? {near: 1} : {})}; if (o.r.length) break;
    }
    waitUntil(cache.put(key, new Response(JSON.stringify(o), {headers: {'cache-control': `public, max-age=${o.r.length ? 2592000 : 86400}`}})));
    return send(o);
  } catch (e) { return reply({error: 'unavailable'}, 502); }
}
