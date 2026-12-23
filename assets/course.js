/* 내 코스 만들기: 가고 싶은 곳을 고르면 가까운 곳끼리 묶어 날짜별로 짜 줘요. 고른 건 이 기기에만 저장돼요.
   EX = 추천 코스에 없는 장소. 한 줄에 "이름|위도|경도|종류|구글 지도 검색어|한 줄 설명". 위치는 지도 표시용 어림값이에요. */
{
const EX = {
osaka: `오사카 해유관|34.6545|135.4290|theme|Osaka Aquarium Kaiyukan|고래상어가 헤엄치는 큰 수족관이에요
헵파이브 관람차|34.7040|135.5002|view|HEP FIVE Ferris Wheel|우메다 쇼핑몰 위의 빨간 관람차예요
아베노 하루카스|34.6458|135.5140|view|Abeno Harukas|높이 300m 전망대에서 시내를 내려다봐요
나카자키초 카페거리|34.7069|135.5050|walk|Nakazakicho Osaka|오래된 집을 고친 카페와 소품 가게 동네예요
스미요시 대사|34.6124|135.4929|temple|Sumiyoshi Taisha|둥근 붉은 다리가 예쁜 오래된 신사예요
나라 공원|34.6851|135.8430|park|Nara Park|사슴이 돌아다니는 공원이에요. 전철로 한 시간쯤
고베 하버랜드|34.6795|135.1835|night|Kobe Harborland|바다 옆 쇼핑몰과 항구 야경이 좋아요`,
tokyo: `우에노 공원|35.7156|139.7745|park|Ueno Park|박물관과 동물원이 모인 큰 공원이에요
도쿄 디즈니랜드|35.6329|139.8804|theme|Tokyo Disneyland|하루를 통째로 쓰는 테마파크예요
신주쿠 교엔|35.6852|139.7101|park|Shinjuku Gyoen|잔디밭과 온실이 있는 넓은 정원이에요
시모키타자와|35.6613|139.6680|shop|Shimokitazawa|구제 옷 가게와 카페가 많은 동네예요
기치조지 이노카시라 공원|35.6997|139.5735|park|Inokashira Park|호수에서 오리배를 타는 동네 공원이에요
요코하마 미나토미라이|35.4553|139.6325|night|Minatomirai Yokohama|바다와 관람차 야경이 예쁜 옆 도시예요
가마쿠라 대불|35.3168|139.5357|temple|Kamakura Great Buddha|야외에 앉은 큰 불상이에요. 당일치기로 좋아요`,
fukuoka: `라라포트 후쿠오카|33.5650|130.4400|shop|LaLaport Fukuoka|실물 크기 건담이 서 있는 쇼핑몰이에요
마린월드 우미노나카미치|33.6625|130.3610|theme|Marine World Uminonakamichi|돌고래 쇼를 볼 수 있는 바닷가 수족관이에요
야나가와 뱃놀이|33.1610|130.4110|boat|Yanagawa Boat Ride|물길을 따라 나룻배를 타요
모지코 레트로|33.9450|130.9620|walk|Mojiko Retro|옛 항구 건물이 남은 동네예요
난조인 와불|33.6180|130.5730|temple|Nanzoin Temple|길이 41m의 누워 있는 불상이 있어요
이토시마 사쿠라이 후타미가우라|33.6385|130.1965|beach|Sakurai Futamigaura|바다 위 하얀 도리이와 노을이 유명해요`,
sapporo: `모이와야마 전망대|43.0217|141.3226|view|Mt. Moiwa Ropeway|케이블카로 올라가 시내 야경을 봐요
시로이 코이비토 파크|43.0886|141.2716|theme|Shiroi Koibito Park|과자 공장을 구경하고 만들기 체험도 해요
홋카이도 신궁|43.0545|141.3078|temple|Hokkaido Shrine|숲에 둘러싸인 조용한 신사예요
삿포로 맥주원 징기스칸|43.0715|141.3690|food|Sapporo Beer Garden|양고기 구이와 맥주를 같이 먹어요
비에이 청의 호수|43.4937|142.6140|nature|Shirogane Blue Pond|물빛이 파란 호수예요. 하루 투어로 많이 가요
노보리베츠 지옥계곡|42.4980|141.1470|nature|Noboribetsu Jigokudani|김이 솟는 온천 골짜기예요
원조 라멘 골목|43.0550|141.3535|food|Ganso Sapporo Ramen Yokocho|미소 라멘집이 모인 좁은 골목이에요`,
miyakojima: `이라부 대교|24.7800|125.2570|view|Irabu Bridge|바다 위를 3.5km쯤 달리는 다리예요
사와다 해변|24.8260|125.1650|beach|Sawada Beach Irabu|얕은 바다에 큰 바위가 흩어져 있어요
도리이케|24.8180|125.1370|nature|Toriike Shimojishima|바닷물이 고인 깊고 푸른 연못 두 개예요
도이츠 문화촌|24.7300|125.3270|theme|Ueno German Culture Village|바닷가에 지은 독일식 성이 있어요
미야코지마 해중공원|24.8520|125.2660|theme|Miyakojima Kaichu Koen|바닷속 창으로 물고기를 봐요`,
taipei: `화산1914 문창원구|25.0441|121.5294|walk|Huashan 1914 Creative Park|옛 양조장을 고친 전시와 카페 공간이에요
샹산 등산로|25.0272|121.5712|view|Xiangshan Trail|타이베이 101이 정면으로 보이는 야경 자리예요
디화제|25.0560|121.5098|market|Dihua Street|말린 과일과 차를 파는 옛 거리예요
베이터우 온천|25.1366|121.5065|spa|Beitou Hot Spring|지하철로 가는 온천 동네예요
마오콩 곤돌라|24.9960|121.5760|view|Maokong Gondola|차밭 언덕까지 케이블카로 올라가요
라오허제 야시장|25.0509|121.5775|night|Raohe Street Night Market|후추빵 줄이 긴 야시장이에요
타이베이 동물원|24.9983|121.5810|theme|Taipei Zoo|판다가 있는 큰 동물원이에요`,
bangkok: `짐 톰슨의 집|13.7492|100.5283|museum|Jim Thompson House|나무로 지은 태국 전통 집을 구경해요
룸피니 공원|13.7307|100.5418|park|Lumphini Park|큰 도마뱀이 사는 도심 공원이에요
차이나타운 야오와랏|13.7409|100.5085|night|Yaowarat Road|밤에 길거리 음식이 늘어서요
아유타야|14.3532|100.5689|palace|Ayutthaya Historical Park|옛 왕국의 절터예요. 하루 투어로 많이 가요
킹파워 마하나콘 전망대|13.7234|100.5283|view|King Power Mahanakhon|바닥이 유리인 옥상 전망대예요
터미널 21 아속|13.7376|100.5604|shop|Terminal 21 Asok|층마다 다른 나라처럼 꾸민 쇼핑몰이에요
방카차오|13.6900|100.5650|nature|Bang Kachao|강 건너 초록 섬에서 자전거를 타요`,
nhatrang: `나트랑 해변|12.2380|109.1970|beach|Nha Trang Beach|시내 바로 앞 긴 모래 해변이에요
바호 폭포|12.3800|109.1330|nature|Ba Ho Waterfalls|바위를 타고 올라가 물놀이해요
혼쫑 곶|12.2720|109.2060|view|Hon Chong Promontory|둥근 바위가 쌓인 바닷가 전망 자리예요
롱비치 (바이다이)|12.0700|109.1950|beach|Bai Dai Beach Cam Ranh|공항 가는 길에 있는 넓은 해변이에요
나트랑 해양학 박물관|12.2070|109.2140|museum|Oceanographic Museum Nha Trang|바다 생물과 큰 고래 뼈를 봐요
원숭이 섬|12.3630|109.2280|boat|Monkey Island Nha Trang|배 타고 들어가 원숭이를 만나요`,
singapore: `싱가포르 동물원|1.4043|103.7930|theme|Singapore Zoo|우리 없이 가까이서 동물을 봐요
나이트 사파리|1.4022|103.7880|night|Night Safari Singapore|밤에만 여는 동물원이에요
보타닉 가든|1.3138|103.8159|park|Singapore Botanic Gardens|산책하기 좋은 세계유산 정원이에요
마리나 베이 샌즈 스카이파크|1.2834|103.8607|view|Marina Bay Sands SkyPark|배 모양 옥상에서 시내를 내려다봐요
오차드 로드|1.3040|103.8318|shop|Orchard Road|쇼핑몰이 줄지어 선 큰길이에요
티옹바루|1.2850|103.8320|walk|Tiong Bahru|옛 아파트와 빵집, 책방이 있는 동네예요`,
hongkong: `홍콩 디즈니랜드|22.3130|114.0413|theme|Hong Kong Disneyland|지하철로 바로 가는 테마파크예요
오션파크|22.2467|114.1757|theme|Ocean Park Hong Kong|바다 옆 놀이공원과 수족관이에요
침사추이 스타의 거리|22.2930|114.1740|view|Avenue of Stars Hong Kong|항구 건너 빌딩 숲이 보이는 산책길이에요
스탠리 마켓|22.2185|114.2130|market|Stanley Market|바닷가 마을 시장이에요
타이쿤|22.2818|114.1541|museum|Tai Kwun Hong Kong|옛 경찰서를 고친 전시 공간이에요
드래곤스 백|22.2350|114.2420|nature|Dragon's Back Hong Kong|바다를 보며 걷는 능선 길이에요`,
shanghai: `상하이 디즈니랜드|31.1440|121.6570|theme|Shanghai Disneyland|하루를 통째로 쓰는 테마파크예요
상하이 박물관|31.2285|121.4753|museum|Shanghai Museum|청동기와 도자기가 많은 박물관이에요
동방명주|31.2397|121.4998|view|Oriental Pearl Tower|동그란 구슬 모양 전망탑이에요
치바오 옛거리|31.1550|121.3530|walk|Qibao Ancient Town|지하철로 가는 작은 물가 마을이에요
M50 예술단지|31.2480|121.4490|museum|M50 Creative Park|공장을 고친 미술 작업실 거리예요
우전 수향마을|30.7430|120.4900|boat|Wuzhen Water Town|물길을 따라 지은 옛 마을이에요. 당일 투어로 가요`,
qingdao: `샤오위산 공원|36.0600|120.3320|view|Xiaoyushan Park Qingdao|붉은 지붕과 바다가 한눈에 보여요
독일 총독 관저|36.0640|120.3310|museum|Qingdao German Governor's Residence|독일 시대에 지은 큰 저택이에요
칭다오 해저세계|36.0540|120.3400|theme|Qingdao Underwater World|바다 터널이 있는 수족관이에요
스라오런 해수욕장|36.0930|120.4680|beach|Shilaoren Beach|모래사장이 긴 동쪽 해변이에요
중산로|36.0660|120.3160|shop|Zhongshan Road Qingdao|오래된 가게가 남은 옛 번화가예요`,
cebu: `모알보알 정어리 떼|9.9480|123.3670|nature|Moalboal Sardine Run|해변 바로 앞에서 정어리 떼를 봐요
시라오 가든|10.3990|123.8690|park|Sirao Flower Garden|산 위의 알록달록한 꽃밭이에요
레아 신전|10.3700|123.8700|view|Temple of Leah Cebu|시내가 내려다보이는 큰 신전 모양 건물이에요
SM 시사이드 시티|10.2820|123.8810|shop|SM Seaside City Cebu|바닷가 큰 쇼핑몰이에요
막탄 뉴타운 해변|10.3080|124.0110|beach|Mactan Newtown Beach|리조트에 안 묵어도 갈 수 있는 해변이에요
카르본 시장|10.2920|123.8990|market|Carbon Market Cebu|현지 사람들이 장 보는 큰 시장이에요`,
bohol: `버진 아일랜드|9.5190|123.6780|boat|Virgin Island Bohol|썰물 때 하얀 모랫길이 드러나요
로복 강 반딧불이|9.6330|124.0300|night|Loboc River Firefly|밤에 배를 타고 반딧불이를 봐요
두말루안 비치|9.5560|123.8060|beach|Dumaluan Beach|알로나보다 조용한 긴 해변이에요
초콜릿 힐스 사륜차|9.7990|124.1680|theme|Chocolate Hills ATV|언덕 사이를 사륜차로 달려요
팡라오 식당 거리|9.5490|123.7700|food|Panglao Restaurants Alona|바다 보며 밥 먹는 식당이 모여 있어요`,
kualalumpur: `메르데카 118 주변|3.1410|101.7000|view|Merdeka 118|세계에서 손꼽히게 높은 새 빌딩이에요
KL 타워|3.1528|101.7038|view|KL Tower|숲 언덕 위 전망탑이에요
KL 버드파크|3.1430|101.6885|theme|KL Bird Park|새들이 풀려 있는 큰 새장 공원이에요
천후궁|3.1217|101.6870|temple|Thean Hou Temple|붉은 등이 가득한 중국 사원이에요
푸트라자야 핑크 모스크|2.9361|101.6890|temple|Putra Mosque|호숫가의 분홍색 모스크예요
겐팅 하이랜드|3.4230|101.7930|theme|Genting Highlands|케이블카로 가는 산 위 놀이공원이에요`,
phuket: `카타 비치|7.8200|98.2980|beach|Kata Beach|빠통보다 조용하고 가족이 많아요
제임스본드 섬|8.2740|98.5010|boat|James Bond Island|바다에 솟은 바위섬을 도는 하루 투어예요
시밀란 군도|8.6530|97.6410|boat|Similan Islands|물이 맑은 섬이에요. 우기에는 문을 닫아요
푸껫 엘리펀트 생추어리|8.0370|98.3900|nature|Phuket Elephant Sanctuary|타지 않고 코끼리를 보는 곳이에요
센트럴 푸껫|7.8910|98.3680|shop|Central Phuket|비 오는 날 가기 좋은 쇼핑몰이에요
까론 비치|7.8430|98.2940|beach|Karon Beach|모래가 고운 긴 해변이에요`,
bali: `꾸따 비치|-8.7180|115.1690|beach|Kuta Beach|서핑을 처음 배우기 좋은 해변이에요
따나롯 사원|-8.6212|115.0868|temple|Tanah Lot|바다 바위 위에 선 사원이에요
울룬 다누 브라딴 사원|-8.2752|115.1668|temple|Ulun Danu Beratan|호수에 떠 있는 듯한 사원이에요
바투르산 일출|-8.2420|115.3750|nature|Mount Batur|새벽에 올라 해돋이를 봐요
띠르따 엠풀|-8.4153|115.3153|temple|Tirta Empul|샘물로 몸을 씻는 의식을 하는 사원이에요
짱구 해변|-8.6590|115.1300|beach|Canggu Beach|카페와 서퍼가 많은 동네 해변이에요
누사두아 워터스포츠|-8.7760|115.2220|boat|Tanjung Benoa Watersports|바나나보트와 패러세일링을 해요`,
danang: `안방 비치|15.9140|108.3405|beach|An Bang Beach|호이안에서 가까운 한가한 해변이에요
코코넛 마을 바구니배|15.8835|108.3790|boat|Bay Mau Coconut Forest|둥근 바구니배를 타고 물길을 돌아요
하이반 고개|16.1890|108.1310|view|Hai Van Pass|바다와 산이 같이 보이는 고갯길이에요
꼰 시장|16.0677|108.2143|market|Con Market Da Nang|현지 간식을 먹기 좋은 시장이에요
사랑의 부두|16.0631|108.2300|night|Love Bridge Da Nang|용다리가 정면으로 보이는 강변이에요
미선 유적지|15.7640|108.1240|temple|My Son Sanctuary|참파 왕국의 붉은 벽돌 사원터예요
누이탄타이 온천|15.9680|108.0190|spa|Nui Than Tai Hot Springs|온천과 물놀이장이 같이 있어요`,
okinawa: `오키나와 월드 옥천동굴|26.1407|127.7492|nature|Okinawa World|종유석이 가득한 긴 동굴이에요
세이화 우타키|26.1732|127.8267|temple|Sefa Utaki|류큐 왕국의 가장 신성한 숲이에요
나고 파인애플 파크|26.6172|127.9692|theme|Nago Pineapple Park|작은 차를 타고 파인애플밭을 돌아요
시키나엔|26.2045|127.7155|park|Shikinaen Garden|류큐 왕가의 별장 정원이에요
파르코시티|26.2615|127.6990|shop|San-A Urasoe West Coast Parco City|바다 옆 큰 쇼핑몰이에요
푸른 동굴 스노클링|26.4440|127.7720|boat|Blue Cave Okinawa Maeda|바다 동굴에서 스노클링해요
가쓰렌 성터|26.3300|127.8787|view|Katsuren Castle|바다가 보이는 언덕 위 성터예요`
};
const KN = {sight: ['temple', 'palace', 'museum', 'view', 'walk', 'church', 'festival'], sea: ['beach', 'boat', 'nature', 'park', 'spa'], eat: ['food', 'market', 'shop', 'night'], fun: ['theme']};
const FN = [['', '전체'], ['sight', '볼거리'], ['sea', '바다·자연'], ['eat', '맛집·쇼핑·밤'], ['fun', '테마파크']];
/* 하루를 거의 다 쓰는 곳은 세 곳만큼으로 쳐요 */
const BIG = /디즈니|유니버설 스튜디오|오션파크|바나힐|빈원더스|추라우미|아유타야|나라 공원|가마쿠라|시밀란|피피 돈|제임스본드|비에이|노보리베츠|발리카삭|섬 2~3곳|오슬롭|겐팅|우전|담넌사두억|미선|바투르|야나가와|모지코/, wt = p => BIG.test(p.name) ? 3 : 1;
const km = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return Math.hypot(x, y) * 6371; };
/* 가까운 순서로 한 줄로 잇고(가장 짧아지게 다듬고), 하루 분량으로 잘라요 */
const line = P => { if (P.length < 3) return [...P]; let best = null, bl = 1e9; const len = o => o.reduce((s, p, i) => i ? s + km(o[i - 1].ll, p.ll) : 0, 0);
  for (const st of P) { const left = P.filter(p => p !== st), o = [st]; while (left.length) { const l = o[o.length - 1]; let j = 0; left.forEach((p, i) => { if (km(l.ll, p.ll) < km(l.ll, left[j].ll)) j = i; }); o.push(left.splice(j, 1)[0]); }
    for (let ok = 1; ok;) { ok = 0; for (let i = 0; i < o.length - 1; i++) for (let j = i + 1; j < o.length; j++) { const n = [...o.slice(0, i), ...o.slice(i, j + 1).reverse(), ...o.slice(j + 1)]; if (len(n) < len(o) - 1e-6) { o.splice(0, o.length, ...n); ok = 1; } } }
    if (len(o) < bl) { bl = len(o); best = o; } } return best; };
TC.arrange = (P, D) => { D = Math.max(1, D); const o = line(P), n = o.length; if (!n) return Array.from({length: D}, () => []);
  const ds = o.map((p, i) => i ? km(o[i - 1].ll, p.ll) : 0), ws = o.map(wt), avg = ws.reduce((a, b) => a + b, 0) / D, lam = Math.min(4, Math.max(.6, [...ds].sort((a, b) => a - b)[n >> 1] * .8)), k = Math.min(D, n);
  const F = Array.from({length: k + 1}, () => Array(n + 1).fill(1e9)), B = F.map(r => r.map(() => 0)); F[0][0] = 0;
  for (let d = 1; d <= k; d++) for (let e = d; e <= n; e++) { let c = 0, w = 0; for (let s = e - 1; s >= d - 1; s--) { w += ws[s]; if (s < e - 1) c += ds[s + 1]; const v = F[d - 1][s] + c + lam * (w - avg) ** 2; if (v < F[d][e]) { F[d][e] = v; B[d][e] = s; } } }
  const R = []; for (let d = k, e = n; d > 0; d--) { const s = B[d][e]; R.unshift(o.slice(s, e)); e = s; }
  /* 밤에 갈 곳은 그날 마지막으로 */
  const night = p => p.k === 'night' ? 1 : 0; R.forEach(r => r.sort((a, b) => night(a) - night(b))); while (R.length < D) R.push([]); return R; };
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), dec = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));

document.addEventListener('DOMContentLoaded', () => {
  const city = (location.pathname.match(/\/guide\/([a-z]+)/) || [])[1], C = TC.CITY.find(c => c[1] === city), main = document.querySelector('main'); if (!C || !main) return;
  const plans = [...main.querySelectorAll('.plan')], tabs = main.querySelector('.tabs'), E = TC.esc, KEY = 'tc_my_' + city;
  /* 장소 모으기: 추천 코스에 나온 곳 + 더 있는 곳 */
  const PL = [], seen = new Set(), add = p => { if (seen.has(p.q) || seen.has(p.name)) return; seen.add(p.q); seen.add(p.name); PL.push(p); }, base = [];
  plans.forEach(pl => { const j = pl.querySelector('.rm-data'); if (!j) return; const D = JSON.parse(j.textContent).days; base.push({pl, D});
    D.forEach(d => d.pts.forEach(p => { if (/^(hotel|train)$/.test(p.k) || /체크인|체크아웃|출발|복귀|숙소|터미널/.test(p.name)) return; const s = document.querySelector('#' + CSS.escape(p.id) + ' .s>p'); add({name: p.name, ll: p.ll, k: p.k, q: p.q, d: s ? s.textContent.split(/(?<=[요다]\.)\s/)[0] : '', rec: 1}); })); });
  (EX[city] || '').split('\n').filter(Boolean).forEach(l => { const [name, a, b, k, q, d] = l.split('|'); add({name, ll: [+a, +b], k, q, d: d + '.'}); });
  const by = q => PL.find(p => p.q === q), ico = k => `<span class="pk pk-${k}" aria-hidden="true"><svg><use href="#pk-${k}"/></svg></span>`;
  const okDays = d => Array.isArray(d) && d.length > 0 && d.length <= 7 && d.every(Array.isArray) ? d.map(x => x.map(String).filter(by)) : null;
  const n0 = Math.max(1, Math.min(5, base[0] ? base[0].D.filter(d => d.pts.length).length : 3));
  let M = {n: n0, sel: [], days: null, ...TC.store.get(KEY, {})}, view = 'pick', f = '', shared = false; M.sel = M.sel.filter(by); M.days = okDays(M.days);
  const save = () => { if (shared) return; M.nm = Object.fromEntries([...new Set([...M.sel, ...(M.days || []).flat()])].map(q => [q, [by(q).name, by(q).d]])); TC.store.set(KEY, M); };
  if (M.days && !M.nm) save();

  const seg = document.createElement('div'); seg.className = 'seg cm-seg'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', '코스 보는 방법');
  seg.innerHTML = '<button type="button" data-m="0">추천 코스</button><button type="button" data-m="1">내가 고르기</button>';
  const box = document.createElement('section'); box.id = 'mine'; box.hidden = true; box.setAttribute('aria-label', '내 코스 만들기'); main.prepend(seg, box);
  const tabOn = tabs ? () => { const s = tabs.querySelector('[aria-selected=true]'); return s && s.getAttribute('aria-controls'); } : () => plans[0]?.id;
  const mode = m => { seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.m === m))); box.hidden = !m; if (tabs) tabs.hidden = !!m; const on = tabOn(); plans.forEach(p => p.hidden = !!m || p.id !== on); main.classList.toggle('mine-on', !!m); if (m) draw(); };
  const top = () => seg.scrollIntoView({block: 'start', behavior: 'instant'});

  const pickV = () => `<h2>며칠 놀 거예요?</h2><div class="cm-c" role="group" aria-label="며칠">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-pressed="${n === M.n}">${n}일</button>`).join('')}</div>
<h2>가고 싶은 곳을 누르세요</h2><p class="note">하루에 3~4곳이 알맞아요. ${M.n}일이면 ${M.n * 3}~${M.n * 4}곳쯤이에요.</p>
<div class="cm-c cm-f" role="group" aria-label="종류">${FN.filter(([k]) => !k || PL.some(p => KN[k].includes(p.k))).map(([k, t]) => `<button type="button" data-f="${k}" aria-pressed="${k === f}">${t}</button>`).join('')}</div>
<div class="cm-p">${PL.filter(p => !f || KN[f].includes(p.k)).map(p => `<button type="button" data-q="${E(p.q)}" aria-pressed="${M.sel.includes(p.q)}">${ico(p.k)}<span><b>${E(p.name)}</b><small>${E(p.d)}</small></span><i aria-hidden="true"></i></button>`).join('')}</div>
<div class="cm-bar"><span aria-live="polite">${M.sel.length ? `<b>${M.sel.length}곳</b> 골랐어요` : '아직 안 골랐어요'}</span><button type="button" class="btn" data-go${M.sel.length ? '' : ' disabled'}>날짜별로 짜기</button></div>`;
  const dist = d => d < 1 ? Math.max(100, Math.round(d * 10) * 100) + 'm' : (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km';
  const dayV = (d, i) => { const P = d.map(by), L = P.reduce((s, p, j) => j ? s + km(P[j - 1].ll, p.ll) : 0, 0), big = P.find(p => wt(p) > 1), w = big && P.length > 3 ? `${E(big.name)}에서 시간을 많이 써요. 다른 곳은 두 곳까지만 넣는 게 좋아요.` : P.length > 5 ? '조금 빠듯해요. 한두 곳은 다른 날로 옮겨 보세요.' : L > 60 ? '이동이 길어요. 아침 일찍 나서는 게 좋아요.' : '';
    return `<article class="day cm-d"><div class="cm-h"><h3>${i + 1}일차</h3><span>${P.length ? P.length + '곳' : '쉬는 날'}</span></div>${w ? `<p class="cm-w">${w}</p>` : ''}${P.length ? `<ol>${P.map((p, j) => `<li id="my-${i + 1}-${j + 1}">${j ? `<p class="cm-m">직선거리 ${dist(km(P[j - 1].ll, p.ll))}${km(P[j - 1].ll, p.ll) < 1.2 ? ', 걸어갈 만해요' : ''}</p>` : ''}<div><i class="no">${j + 1}</i><span><b>${E(p.name)}</b><small>${E(p.d)}</small></span><span class="cm-x"><button type="button" data-mv="${i},${j},-1" aria-label="${E(p.name)} 앞으로"${!i && !j ? ' disabled' : ''}>↑</button><button type="button" data-mv="${i},${j},1" aria-label="${E(p.name)} 뒤로"${i === M.days.length - 1 && j === P.length - 1 ? ' disabled' : ''}>↓</button><button type="button" data-rm="${i},${j}" aria-label="${E(p.name)} 빼기">✕</button></span></div></li>`).join('')}</ol>${P.length > 1 ? `<a class="cm-g" href="https://www.google.com/maps/dir/${P.map(p => encodeURIComponent(p.q)).join('/')}" target="_blank" rel="noopener">구글 지도로 길찾기</a>` : ''}` : '<p class="note">아직 넣은 곳이 없어요. 쉬거나 다른 날에서 옮겨 오세요.</p>'}</article>`; };
  const mapV = () => `<div class="rmap" data-day="0"><div class="rm-chips" role="group" aria-label="날짜 고르기"><button type="button" data-d="0">전체</button>${M.days.map((_, i) => `<button type="button" data-d="${i + 1}">${i + 1}일차</button>`).join('')}</div><div class="rm-box" role="img" aria-label="내 코스 지도"><div class="rm-tiles"></div><svg class="rm-svg" aria-hidden="true"></svg><div class="rm-marks"></div><a class="rm-osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></div><script type="application/json" class="rm-data">${JSON.stringify({days: M.days.map((d, i) => ({label: i + 1 + '일차', pts: d.map((q, j) => { const p = by(q); return {n: j + 1, name: p.name, ll: p.ll, k: p.k, q: p.q, id: `my-${i + 1}-${j + 1}`}; })}))}).replace(/</g, '\\u003c')}</script></div>`;
  const planV = () => `${shared ? '<p class="cm-n"><b>친구가 보낸 코스예요.</b> 고치면 내 코스로 저장돼요.</p>' : ''}<h2>${shared ? '친구가 짠' : '내'} ${E(C[0])} 코스</h2><p class="note">↑ ↓ 를 누르면 순서와 날짜가 바뀌고, ✕ 를 누르면 빠져요.</p>${mapV()}
${M.days.map(dayV).join('')}
<div class="cm-a">${shared ? '' : '<a class="btn" href="../trip">내 계획표에서 보기</a>'}<button type="button" class="btn-ghost" data-back>장소 더 고르기</button><button type="button" class="btn-ghost" data-send>친구에게 보내기</button><button type="button" class="btn-ghost" data-re>가까운 순으로 다시 짜기</button></div><p class="note" role="status" id="cm-s"></p><p class="note">지도 위치는 어림값이에요. 문 여는 시간은 떠나기 전에 구글 지도에서 확인하세요.</p>`;
  const draw = day => { box.innerHTML = view === 'plan' && M.days ? planV() : pickV(); const r = box.querySelector('.rmap'); if (r) { TC.rmap(r); r.querySelector(`[data-d="${day || 0}"]`).click(); } };
  /* 친구 코스를 고치기 시작하면 내 코스가 돼요. 이미 짠 게 있으면 먼저 물어봐요 */
  const had = () => { const o = TC.store.get(KEY, {}); return okDays(o.days) && o.days.flat().length > 0; };
  const own = () => { if (!shared) return true; if (had() && !confirm('전에 짠 내 코스가 있어요. 지우고 이 친구 코스로 바꿀까요?')) return false; shared = false; history.replaceState(null, '', location.pathname); return true; };
  const build = () => { M.days = TC.arrange(M.sel.map(by), M.n).map(d => d.map(p => p.q)); };
  /* 이미 짠 코스에 더하거나 뺐을 때: 고친 순서는 두고, 새로 고른 곳만 가장 가까운 날에 넣어요 */
  const merge = () => { if (!M.days || M.days.length !== M.n) return build(); M.days = M.days.map(d => d.filter(q => M.sel.includes(q))); const have = new Set(M.days.flat());
    M.sel.filter(q => !have.has(q)).forEach(q => { const p = by(q); let bi = -1, bd = 1e9; M.days.forEach((d, i) => { const v = d.length ? Math.min(...d.map(x => km(by(x).ll, p.ll))) + d.length * .6 : 6; if (v < bd) { bd = v; bi = i; } }); M.days[bi].push(q); }); };
  const start = i => { if (had() && !confirm('전에 짠 내 코스가 있어요. 지우고 이 추천 코스로 다시 시작할까요?')) return; shared = false; const b = base[i]; M.days = b.D.map(d => d.pts.map(p => p.q).filter(by)).filter(d => d.length).map(d => [...new Set(d)]); const s = new Set(); M.days = M.days.map(d => d.filter(q => !s.has(q) && s.add(q))); M.sel = M.days.flat(); M.n = Math.min(5, M.days.length); view = 'plan'; save(); mode(1); top(); };

  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (+b.dataset.m) view = M.days && M.sel.length ? 'plan' : 'pick'; mode(+b.dataset.m); });
  box.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b || b.closest('.rmap')) return; const D = b.dataset, y = scrollY;
    if (D.n) { if (!own()) return; M.n = +D.n; save(); draw(); scrollTo(0, y); box.querySelector(`[data-n="${M.n}"]`).focus({preventScroll: true}); }
    else if (D.f !== undefined) { f = D.f; draw(); scrollTo(0, y); }
    else if (D.q) { if (!own()) return; const i = M.sel.indexOf(D.q); if (i < 0) M.sel.push(D.q); else M.sel.splice(i, 1); save(); b.setAttribute('aria-pressed', String(i < 0)); box.querySelector('.cm-bar span').innerHTML = M.sel.length ? `<b>${M.sel.length}곳</b> 골랐어요` : '아직 안 골랐어요'; box.querySelector('[data-go]').disabled = !M.sel.length; }
    else if (D.go !== undefined) { if (!own()) return; merge(); view = 'plan'; save(); draw(); top(); }
    else if (D.back !== undefined) { view = 'pick'; draw(); top(); }
    else if (D.re !== undefined) { if (!own()) return; build(); save(); draw(); top(); }
    else if (D.mv) { if (!own()) return; const [i, j, s] = D.mv.split(',').map(Number), d = M.days[i], q = d.splice(j, 1)[0], t = j + s; let di = i; if (t < 0) { di = i - 1; M.days[di].push(q); } else if (t > d.length) { di = i + 1; M.days[di].unshift(q); } else d.splice(t, 0, q); save(); draw(di + 1); scrollTo(0, y); const jj = M.days[di].indexOf(q), g = box.querySelector(`[data-mv="${di},${jj},${s}"]`); if (g && !g.disabled) g.focus({preventScroll: true}); }
    else if (D.rm) { if (!own()) return; const [i, j] = D.rm.split(',').map(Number), q = M.days[i].splice(j, 1)[0]; M.sel = M.sel.filter(x => x !== q); save(); if (!M.sel.length) { M.days = null; view = 'pick'; } draw(M.days ? i + 1 : 0); scrollTo(0, y); }
    else if (D.send !== undefined) { const title = `${C[0]} ${M.days.length}일 코스`, s = box.querySelector('#cm-s');
      if (navigator.share) { try { await navigator.share({title, text: title + ' 어때?', url: location.origin + location.pathname + '#my=' + enc(M.days)}); return; } catch (x) { if (x.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(title + '\n' + location.origin + location.pathname + '#my=' + enc(M.days)); s.textContent = '링크를 복사했어요. 카톡에 붙여 넣으세요.'; } catch (x) { s.textContent = '복사가 막혔어요.'; } } });
  base.forEach((b, i) => { const at = b.pl.querySelector('.plan-intro') || b.pl.querySelector('h2'), n = document.createElement('p'); n.className = 'cm-e'; n.innerHTML = '<button type="button" class="btn-ghost">이 코스에서 빼고 더하기</button>'; n.firstChild.addEventListener('click', () => start(i)); at.after(n); });
  const h = location.hash; let m = 0;
  if (h === '#pick') m = 1; else if (h === '#my' && M.days) { m = 1; view = 'plan'; }
  else if (h.startsWith('#my=')) try { const d = okDays(dec(h.slice(4))); if (d && d.flat().length) { shared = true; M = {n: Math.min(5, d.length), sel: d.flat(), days: d}; view = 'plan'; m = 1; } } catch (_) {}
  setTimeout(() => mode(m));
});
}
