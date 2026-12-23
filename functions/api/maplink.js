/* 구글 지도에서 '공유 → 링크 복사' 한 주소에서 장소 이름과 위치만 읽어요.
   짧은 링크(maps.app.goo.gl)가 어디로 이어지는지만 보고, 구글 화면은 열지 않아요. 저장도 안 해요. */
const SHORT = u => u.protocol === 'https:' && (u.hostname === 'maps.app.goo.gl' && /^\/[\w-]+\/?$/.test(u.pathname) || u.hostname === 'goo.gl' && /^\/maps\/[\w-]+\/?$/.test(u.pathname));
const LONG = u => /^(www\.|maps\.)?google\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(u.hostname) && (u.hostname.startsWith('maps.') || u.pathname.startsWith('/maps'));
const reply = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex'}});

/* 장소 번호(0x…:0x…)의 앞쪽은 S2 칸 번호라서 위치로 풀 수 있어요. 오래된 장소는 몇 km 어긋나기도 해서 '어림'으로 알려 줘요 */
export const s2 = h => { const i = BigInt('0x' + h), P = [[0, 1, 3, 2], [0, 2, 3, 1], [3, 2, 0, 1], [3, 1, 0, 2]], F = [1, 0, 0, 3]; let o = Number(i >> 61n), x = 0, y = 0; const f = o; o &= 1; if (f > 5) return null;
  for (let k = 0; k < 30; k++) { const q = Number((i >> BigInt(59 - 2 * k)) & 3n), ij = P[o][q]; x = x * 2 + (ij >> 1); y = y * 2 + (ij & 1); o ^= F[q]; }
  const g = s => s >= .5 ? (4 * s * s - 1) / 3 : (1 - 4 * (1 - s) ** 2) / 3, u = g((x + .5) / 2 ** 30), v = g((y + .5) / 2 ** 30), [X, Y, Z] = [[1, u, v], [-u, 1, v], [-u, -v, 1], [-1, -v, -u], [v, -1, -u], [v, u, -1]][f], d = 180 / Math.PI;
  return [Math.atan2(Z, Math.hypot(X, Y)) * d, Math.atan2(Y, X) * d]; };
export const parse = u => { let t = u.href; try { t = decodeURIComponent(t); } catch (_) {}
  const num = m => m ? [+m[1], +m[2]] : null, P = u.searchParams, q = P.get('q') || P.get('query') || P.get('destination') || '', xy = /^\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/;
  const pin = num([...t.matchAll(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/g)].pop()) || num(q.match(xy)) || num((P.get('ll') || '').match(xy)) || num((u.pathname.match(/\/(?:search|place)\/([^/@]+)/) || [])[1]?.replace(/\+|%20/g, '').replace('%2C', ',').match(xy));
  const id = t.match(/0x([0-9a-f]{8,16}):0x[0-9a-f]+/i), cell = !pin && id ? s2(id[1].padStart(16, '0')) : null, view = !pin && !cell ? num(t.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)) : null, ll = pin || cell || view;
  const pl = t.match(/\/place\/([^/@?]+)/); const n = (pl ? pl[1].replace(/\+/g, ' ') : xy.test(q) ? '' : q).replace(/\s+/g, ' ').trim().slice(0, 160);
  return {n: /^[-\d.,\s°'"NSEW]*$/.test(n) ? '' : n, ...(ll && ll.every(Number.isFinite) ? {ll: ll.map(v => +v.toFixed(5))} : {}), ...(ll && !pin ? {near: 1} : {})}; };
export async function onRequestGet({request}) {
  let u; try { u = new URL(new URL(request.url).searchParams.get('u') || ''); } catch (_) { return reply({error: 'bad link'}, 400); }
  try {
    for (let i = 0; i < 4 && SHORT(u); i++) { const r = await fetch(u.origin + u.pathname, {redirect: 'manual'}), l = r.headers.get('location'); if (!l) return reply({error: 'not found'}, 404); u = new URL(l, u); }
    if (!LONG(u)) return reply({error: 'bad link'}, 400);
    const o = parse(u); return o.ll || o.n ? reply(o) : reply({error: 'empty'}, 404);
  } catch (_) { return reply({error: 'unavailable'}, 502); }
}
