/* 예약 버튼 누른 횟수 세기: 버튼을 누르면 site.js가 /c/회사/누른쪽 을 보이지 않게 한 번 열어요.
   그 기록은 지금 쓰는 Cloudflare 방문 분석에 /c/... 주소로 쌓여요. 누가 눌렀는지는 남기지 않아요. */
const HTML = '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>c</title></head><body>'
  + '<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"a1df706e3a1b45e7805af6333a3ad721"}\'></script></body></html>';
export function onRequestGet({request}) {
  const ok = /^\/c\/[a-z]+(-free)?\/[a-z0-9_\-/]{1,80}$/.test(new URL(request.url).pathname);
  return new Response(ok ? HTML : 'not found', {status: ok ? 200 : 404, headers: {'content-type': ok ? 'text/html; charset=utf-8' : 'text/plain', 'cache-control': 'public, max-age=3600', 'x-robots-tag': 'noindex, nofollow'}});
}
