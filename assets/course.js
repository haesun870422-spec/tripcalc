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
kyoto: `료안지|35.0345|135.7183|temple|Ryoan-ji|돌 열다섯 개를 놓은 모래 정원이 유명해요
도지|34.9804|135.7477|temple|To-ji Kyoto|교토역에서 가까운 높은 오층탑이 있어요
헤이안 신궁|35.0160|135.7824|temple|Heian Shrine|커다란 붉은 도리이와 넓은 마당이 있어요
교토 철도박물관|34.9872|135.7425|museum|Kyoto Railway Museum|옛 기관차와 신칸센을 가까이서 봐요
우지 뵤도인|34.8893|135.8077|temple|Byodoin Temple|10엔 동전에 나오는 절이에요. 녹차 거리와 같이 봐요
기후네 신사|35.1218|135.7629|temple|Kifune Shrine|붉은 등이 늘어선 숲속 돌계단이 예뻐요
교토 고쇼|35.0254|135.7621|palace|Kyoto Imperial Palace|옛 왕궁과 넓은 공원이에요
나라 공원|34.6851|135.8430|park|Nara Park|사슴이 돌아다니는 공원이에요. 전철로 한 시간쯤`,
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
ishigaki: `우간자키 등대|24.4527|124.0758|view|Uganzaki Lighthouse|바다로 지는 노을이 유명한 서쪽 끝 등대예요
바나 공원 전망대|24.3700|124.1640|view|Banna Park Ishigaki|시내와 바다가 내려다보이고 밤엔 별을 봐요
이시가키 야이마 마을|24.4043|124.1449|theme|Ishigaki Yaima Village|옛 붉은 기와집과 다람쥐원숭이를 봐요
요네하라 야자수 숲|24.4440|124.1958|nature|Yonehara Palm Grove|키 큰 야에야마 야자수가 모인 숲이에요
후사키 해변|24.3655|124.1180|beach|Fusaki Beach|시내에서 가까운 노을 해변이에요
시라호 해변|24.3585|124.2500|beach|Shiraho Beach|푸른 산호로 알려진 조용한 해변이에요
이리오모테섬 하루 투어|24.2720|123.8800|boat|Iriomote Ohara Port|맹그로브 강과 정글을 봐요. 배로 40~50분, 하루를 다 써요
환상의 섬 스노클링|24.3480|124.0010|boat|Hamajima Phantom Island Ishigaki|물이 빠지면 나타나는 모래섬이에요. 반나절 투어로 가요`,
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
const KN = {sight: ['temple', 'palace', 'museum', 'view', 'walk', 'church', 'festival'], sea: ['beach', 'boat', 'nature', 'park', 'spa'], eat: ['food', 'cafe', 'market', 'shop', 'night'], fun: ['theme']};
const FN = [['', '전체'], ['sight', '볼거리'], ['sea', '바다·자연'], ['eat', '맛집·쇼핑·밤'], ['fun', '테마파크']];
/* 하루를 거의 다 쓰는 곳은 세 곳만큼으로 쳐요 */
const BIG = /이리오모테|디즈니|유니버설 스튜디오|오션파크|바나힐|빈원더스|추라우미|아유타야|나라 공원|가마쿠라|시밀란|피피 돈|제임스본드|비에이|노보리베츠|발리카삭|섬 2~3곳|오슬롭|겐팅|우전|담넌사두억|미선|바투르|야나가와|모지코/, wt = p => BIG.test(p.name) ? 3 : 1;
const km = (a, b) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos((a[0] + b[0]) / 2 * r), y = (b[0] - a[0]) * r; return Math.hypot(x, y) * 6371; };
/* 가까운 순서로 한 줄로 잇고(가장 짧아지게 다듬고), 하루 분량으로 잘라요 */
const line = P => { if (P.length < 3) return [...P]; let best = null, bl = 1e9; const len = o => o.reduce((s, p, i) => i ? s + km(o[i - 1].ll, p.ll) : 0, 0);
  for (const st of P) { const left = P.filter(p => p !== st), o = [st]; while (left.length) { const l = o[o.length - 1]; let j = 0; left.forEach((p, i) => { if (km(l.ll, p.ll) < km(l.ll, left[j].ll)) j = i; }); o.push(left.splice(j, 1)[0]); }
    for (let ok = 1; ok;) { ok = 0; for (let i = 0; i < o.length - 1; i++) for (let j = i + 1; j < o.length; j++) { const n = [...o.slice(0, i), ...o.slice(i, j + 1).reverse(), ...o.slice(j + 1)]; if (len(n) < len(o) - 1e-6) { o.splice(0, o.length, ...n); ok = 1; } } }
    if (len(o) < bl) { bl = len(o); best = o; } } return best; };
/* 직접 넣은 장소는 위치가 없을 수도 있어요 */
const gap = (a, b) => a && b && a.ll && b.ll ? km(a.ll, b.ll) : null;
const KL = {food: '음식점', cafe: '카페', night: '밤에 가는 곳', shop: '쇼핑', market: '시장', temple: '절·신사·성당', palace: '성·궁', museum: '박물관', theme: '테마파크', view: '볼거리', park: '공원', nature: '자연', beach: '해변', spa: '온천·스파', boat: '배', hotel: '숙소', train: '역', airport: '공항', walk: '가 볼 곳', church: '성당', festival: '축제'};
const guess = s => (([[/카페|커피|디저트|빙수|coffee|cafe/i, 'cafe'], [/라멘|라면|스시|초밥|식당|맛집|우동|소바|국수|쌀국수|고기|갈비|딤섬|훠궈|버거|피자|돈카츠|돈까스|텐동|덮밥|이자카야|레스토랑|브런치|뷔페|ramen|sushi|restaurant/i, 'food'], [/야시장|야경|바$|펍|클럽|루프탑/, 'night'], [/시장|market/i, 'market'], [/백화점|아울렛|쇼핑|몰$|마트|돈키호테|면세/, 'shop'], [/신사$|사원|성당|절$/, 'temple'], [/박물관|미술관|museum/i, 'museum'], [/해변|비치|beach/i, 'beach'], [/공원|정원|park/i, 'park'], [/온천|스파|마사지|spa/i, 'spa'], [/전망대|타워|tower/i, 'view'], [/호텔|숙소|리조트|hotel/i, 'hotel']].find(([r]) => r.test(s)) || [0, 'walk'])[1]);
TC.arrange = (P, D) => { D = Math.max(1, D); const o = line(P), n = o.length; if (!n) return Array.from({length: D}, () => []);
  const ds = o.map((p, i) => i ? km(o[i - 1].ll, p.ll) : 0), ws = o.map(wt), avg = ws.reduce((a, b) => a + b, 0) / D, lam = Math.min(4, Math.max(.6, [...ds].sort((a, b) => a - b)[n >> 1] * .8)), k = Math.min(D, n);
  const F = Array.from({length: k + 1}, () => Array(n + 1).fill(1e9)), B = F.map(r => r.map(() => 0)); F[0][0] = 0;
  for (let d = 1; d <= k; d++) for (let e = d; e <= n; e++) { let c = 0, w = 0; for (let s = e - 1; s >= d - 1; s--) { w += ws[s]; if (s < e - 1) c += ds[s + 1]; const v = F[d - 1][s] + c + lam * (w - avg) ** 2; if (v < F[d][e]) { F[d][e] = v; B[d][e] = s; } } }
  const R = []; for (let d = k, e = n; d > 0; d--) { const s = B[d][e]; R.unshift(o.slice(s, e)); e = s; }
  /* 밤에 갈 곳은 그날 마지막으로 */
  const night = p => p.k === 'night' ? 1 : 0; R.forEach(r => r.sort((a, b) => night(a) - night(b))); while (R.length < D) R.push([]); return R; };
/* 도시마다 한국에서 가는 공항. [코드, 이름, 위도, 경도, 구글 지도 이름] */
const AP = {tokyo: [['NRT', '나리타공항', 35.772, 140.3929, 'Narita International Airport'], ['HND', '하네다공항', 35.5494, 139.7798, 'Haneda Airport']], osaka: [['KIX', '간사이공항', 34.432, 135.2304, 'Kansai International Airport']], kyoto: [['KIX', '간사이공항', 34.432, 135.2304, 'Kansai International Airport']], fukuoka: [['FUK', '후쿠오카공항', 33.5859, 130.4507, 'Fukuoka Airport']],
  sapporo: [['CTS', '신치토세공항', 42.7752, 141.6923, 'New Chitose Airport']], ishigaki: [['ISG', '신이시가키공항', 24.3964, 124.245, 'New Ishigaki Airport']], miyakojima: [['SHI', '시모지시마공항', 24.8267, 125.1447, 'Shimojishima Airport'], ['MMY', '미야코공항', 24.7828, 125.295, 'Miyako Airport']], okinawa: [['OKA', '나하공항', 26.1958, 127.6459, 'Naha Airport']],
  shanghai: [['PVG', '푸둥공항', 31.1443, 121.8083, 'Shanghai Pudong International Airport'], ['SHA', '훙차오공항', 31.1979, 121.3363, 'Shanghai Hongqiao International Airport']], qingdao: [['TAO', '칭다오공항', 36.3619, 120.0883, 'Qingdao Jiaodong International Airport']], hongkong: [['HKG', '홍콩공항', 22.308, 113.9185, 'Hong Kong International Airport']],
  taipei: [['TPE', '타오위안공항', 25.0797, 121.2342, 'Taoyuan International Airport'], ['TSA', '쑹산공항', 25.0697, 121.5525, 'Taipei Songshan Airport']], singapore: [['SIN', '창이공항', 1.3644, 103.9915, 'Singapore Changi Airport']], kualalumpur: [['KUL', '쿠알라룸푸르공항', 2.7456, 101.7099, 'Kuala Lumpur International Airport']],
  cebu: [['CEB', '세부공항', 10.3075, 123.9794, 'Mactan-Cebu International Airport']], bohol: [['TAG', '보홀 팡라오공항', 9.5665, 123.7728, 'Bohol-Panglao International Airport']], bali: [['DPS', '발리공항', -8.7482, 115.1672, 'Ngurah Rai International Airport']], bangkok: [['BKK', '수완나품공항', 13.69, 100.7501, 'Suvarnabhumi Airport'], ['DMK', '돈므앙공항', 13.9126, 100.6068, 'Don Mueang International Airport']],
  phuket: [['HKT', '푸껫공항', 8.1132, 98.3169, 'Phuket International Airport']], nhatrang: [['CXR', '깜라인공항', 11.9982, 109.2194, 'Cam Ranh International Airport']], danang: [['DAD', '다낭공항', 16.0439, 108.1994, 'Da Nang International Airport']]};
const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), dec = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));

document.addEventListener('DOMContentLoaded', () => {
  const city = (location.pathname.match(/\/guide\/([a-z]+)/) || [])[1], C = TC.CITY.find(c => c[1] === city), main = document.querySelector('main'); if (!C || !main) return;
  const plans = [...main.querySelectorAll('.plan')], tabs = main.querySelector('.tabs'), E = TC.esc, KEY = 'tc_my_' + city;
  /* 장소 모으기: 추천 코스에 나온 곳 + 더 있는 곳 */
  const PL = [], seen = new Set(), add = p => { if (seen.has(p.q) || seen.has(p.name)) return; seen.add(p.q); seen.add(p.name); PL.push(p); }, base = [];
  plans.forEach(pl => { const j = pl.querySelector('.rm-data'); if (!j) return; const D = JSON.parse(j.textContent).days; base.push({pl, D});
    D.forEach(d => d.pts.forEach(p => { if (/^(hotel|train)$/.test(p.k) || /체크인|체크아웃|출발|복귀|숙소|터미널/.test(p.name)) return; const s = document.querySelector('#' + CSS.escape(p.id) + ' .s>p'); add({name: p.name, ll: p.ll, k: p.k, q: p.q, d: s ? s.textContent.split(/(?<=[요다]\.)\s/)[0] : '', rec: 1}); })); });
  (EX[city] || '').split('\n').filter(Boolean).forEach(l => { const [name, a, b, k, q, d] = l.split('|'); add({name, ll: [+a, +b], k, q, d: d + '.'}); });
  const okOwn = o => { const R = {}; if (o && typeof o === 'object') Object.entries(o).slice(0, 40).forEach(([q, p]) => { if (q[0] !== '+' || q.length > 80 || !p || typeof p.name !== 'string' || !p.name.trim()) return; const l = Array.isArray(p.ll) && p.ll.length === 2 && p.ll.every(Number.isFinite) && Math.abs(p.ll[0]) < 85 && Math.abs(p.ll[1]) <= 180 ? p.ll : null; R[q] = {name: p.name.slice(0, 40), ll: l, k: Object.hasOwn(KL, p.k) ? p.k : 'walk', d: String(p.d || '').slice(0, 80)}; }); return R; };
  const reg = o => Object.entries(okOwn(o)).forEach(([q, p]) => { const i = PL.findIndex(x => x.q === q), n = {...p, q, own: 1, g: p.ll ? p.ll.join() : `${p.name} ${C[0]}`}; if (i < 0) PL.unshift(n); else PL[i] = n; });
  reg(TC.store.get(KEY, {}).own);
  const by = q => PL.find(p => p.q === q), ico = k => `<span class="pk pk-${k}" aria-hidden="true"><svg><use href="#pk-${k}"/></svg></span>`;
  const okDays = d => Array.isArray(d) && d.length > 0 && d.length <= 7 && d.every(Array.isArray) ? d.map(x => x.map(String).filter(by)) : null;
  const n0 = Math.max(1, Math.min(5, base[0] ? (base.find(b => !b.pl.hidden) || base[0]).D.filter(d => d.pts.length).length : 3));
  let M = {n: n0, sel: [], days: null, ...TC.store.get(KEY, {})}, view = 'pick', f = '', shared = false; M.sel = M.sel.filter(by); M.days = okDays(M.days);
  /* 공항과 호텔: 하루의 시작과 끝. 공항은 안 고르면 첫 번째 공항, '' 이면 빼기 */
  const okHt = h => h && typeof h.name === 'string' && Array.isArray(h.ll) && h.ll.length === 2 && h.ll.every(Number.isFinite) && Math.abs(h.ll[0]) < 85 && Math.abs(h.ll[1]) <= 180 ? {name: h.name.slice(0, 60), ll: h.ll} : null; M.ht = okHt(M.ht);
  const air = () => { if (M.ap === '') return null; const a = AP[city].find(x => x[0] === M.ap) || AP[city][0]; return {name: a[1], ll: [a[2], a[3]], g: a[4], k: 'airport', b: 'a'}; }, hot = () => M.ht && {name: M.ht.name, ll: M.ht.ll, g: M.ht.ll.join(), k: 'hotel', b: 'h'};
  const ends = i => { const a = air(), h = hot(), n = M.days.length - 1; return [[i === 0 && a, h].filter(Boolean), [i === n && a || h].filter(Boolean)]; };
  const save = () => { if (shared) return; const used = new Set([...M.sel, ...(M.days || []).flat()]); M.own = Object.fromEntries(PL.filter(p => p.own && used.has(p.q)).map(p => [p.q, {name: p.name, ll: p.ll, k: p.k, d: p.d}])); M.nm = Object.fromEntries([...new Set([...M.sel, ...(M.days || []).flat()])].map(q => [q, [by(q).name, by(q).d]])); TC.store.set(KEY, M); };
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
<button type="button" class="cm-add" data-add="-1">＋ 여기 없는 곳 찾아서 넣기</button>
<div class="cm-bar"><span aria-live="polite">${M.sel.length ? `<b>${M.sel.length}곳</b> 골랐어요` : '아직 안 골랐어요'}</span><button type="button" class="btn" data-go${M.sel.length ? '' : ' disabled'}>날짜별로 짜기</button></div>`;
  const dist = d => d < 1 ? Math.max(100, Math.round(d * 10) * 100) + 'm' : (d < 10 ? d.toFixed(1) : Math.round(d)) + 'km';
  const ADD = i => `<button type="button" class="cm-add" data-add="${i}">＋ ${i + 1}일차에 장소 추가</button>`;
  const dayV = (d, i) => { const P = d.map(by), [S0, E0] = ends(i), way = (a, b) => { const g = gap(a, b); return g === null ? '거리는 구글 지도에서 확인하세요' : `직선거리 ${dist(g)}${g < 1.2 ? ', 걸어갈 만해요' : ''}`; }, idle = !P.length && i > 0 && i < M.days.length - 1,
      row = (p, t, a) => `<li class="cm-b">${a ? `<p class="cm-m">${way(a, p)}</p>` : ''}<div><i class="no"><svg aria-hidden="true"><use href="#pk-${p.k}"/></svg></i><span><b>${E(p.name)}</b><small>${t}</small></span></div></li>`,
      top = idle ? '' : S0.map((p, j) => row(p, p.b === 'a' ? '도착' : S0.length > 1 ? '짐 맡기기' : '여기서 출발', S0[j - 1])).join(''), end = idle ? '' : E0.map(p => row(p, p.b === 'a' ? '집으로' : '돌아와서 쉬기', P[P.length - 1] || S0[S0.length - 1])).join(''), A = [...S0, ...P, ...E0].filter((p, j, l) => !j || p.b !== 'h' || l[j - 1].b !== 'h');
    const L = P.reduce((s, p, j) => s + (gap(P[j - 1], p) || 0), 0), big = P.find(p => wt(p) > 1), w = big && P.length > 3 ? `${E(big.name)}에서 시간을 많이 써요. 다른 곳은 두 곳까지만 넣는 게 좋아요.` : P.length > 5 ? '조금 빠듯해요. 한두 곳은 다른 날로 옮겨 보세요.' : L > 60 ? '이동이 길어요. 아침 일찍 나서는 게 좋아요.' : '';
    return `<article class="day cm-d"><div class="cm-h"><h3>${i + 1}일차</h3><span>${P.length ? P.length + '곳' : '쉬는 날'}</span></div>${w ? `<p class="cm-w">${w}</p>` : ''}${P.length || top ? `<ol>${top}${P.map((p, j) => `<li id="my-${i + 1}-${j + 1}">${j || S0.length ? `<p class="cm-m">${way(P[j - 1] || S0[S0.length - 1], p)}</p>` : ''}<div><i class="no">${j + 1}</i><span><b>${E(p.name)}</b><small>${E(p.d)}${p.ll ? '' : `${p.d ? ' ' : ''}지도에는 안 보여요.`}</small></span><span class="cm-x">${M.days.length > 1 ? `<select data-to="${i},${j}" aria-label="${E(p.name)} 날짜 바꾸기">${M.days.map((x, k) => `<option value="${k}"${k === i ? ' selected' : ''}>${k + 1}일차${k === i ? '' : `로 옮기기 (${x.length ? x.length + '곳' : '비어 있음'})`}</option>`).join('')}</select>` : ''}<button type="button" data-mv="${i},${j},-1" aria-label="${E(p.name)} 앞으로"${j ? '' : ' disabled'}>↑</button><button type="button" data-mv="${i},${j},1" aria-label="${E(p.name)} 뒤로"${j === P.length - 1 ? ' disabled' : ''}>↓</button><button type="button" data-rm="${i},${j}" aria-label="${E(p.name)} 빼기">✕</button></span></div></li>`).join('')}${end}</ol>${ADD(i)}${A.length > 1 ? `<a class="cm-g" href="https://www.google.com/maps/dir/${A.map(p => encodeURIComponent(p.g || p.q)).join('/')}" target="_blank" rel="noopener">구글 지도로 길찾기</a>` : ''}` : '<p class="note">아직 넣은 곳이 없어요. 쉬어도 되고, 장소를 추가해도 돼요.</p>' + ADD(i)}</article>`; };
  const pack = () => { const o = Object.fromEntries(M.days.flat().map(by).filter(p => p.own).map(p => [p.q, {name: p.name, ll: p.ll, k: p.k, d: p.d}])); return enc(Object.keys(o).length ? {d: M.days, o} : M.days); };
  const mapV = () => `<div class="rmap" data-day="0"><div class="rm-chips" role="group" aria-label="날짜 고르기"><button type="button" data-d="0">전체</button>${M.days.map((_, i) => `<button type="button" data-d="${i + 1}">${i + 1}일차</button>`).join('')}</div><div class="rm-box" role="img" aria-label="내 코스 지도"><div class="rm-tiles"></div><svg class="rm-svg" aria-hidden="true"></svg><div class="rm-marks"></div><a class="rm-osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></div><script type="application/json" class="rm-data">${JSON.stringify({days: M.days.map((d, i) => ({label: i + 1 + '일차', pts: ((x, [s, e]) => !x.length && i > 0 && i < M.days.length - 1 ? [] : [...s, ...x, ...e])(d.map((q, j) => { const p = by(q); return {n: j + 1, name: p.name, ll: p.ll, k: p.k, q: p.g || p.q, id: `my-${i + 1}-${j + 1}`}; }).filter(p => p.ll), ends(i))}))}).replace(/</g, '\\u003c')}</script></div>`;
  const baseV = () => `<div class="cm-k"><label><span>공항</span><select data-ap>${AP[city].map(a => `<option value="${a[0]}"${air() && air().name === a[1] ? ' selected' : ''}>${a[1]}</option>`).join('')}<option value=""${air() ? '' : ' selected'}>공항 빼고 보기</option></select></label><div><span>호텔</span><button type="button" data-ht${M.ht ? '' : ' class="no-h"'}>${M.ht ? E(M.ht.name) : '＋ 지도에서 고르기'}</button></div></div>`;
  const planV = () => `${shared ? '<p class="cm-n"><b>친구가 보낸 코스예요.</b> 고치면 내 코스로 저장돼요.</p>' : ''}<h2>${shared ? '친구가 짠' : '내'} ${E(C[0])} 코스</h2><p class="note">날짜를 누르면 다른 날로 옮기고, ↑ ↓ 로 순서를 바꾸고, ✕ 로 빼요.</p>${baseV()}${mapV()}
${M.days.map(dayV).join('')}
<div class="cm-a">${shared ? '' : '<a class="btn" href="../trip">내 계획표에서 보기</a>'}<button type="button" class="btn-ghost" data-back>장소 더 고르기</button><button type="button" class="btn-ghost" data-send>친구에게 보내기</button><button type="button" class="btn-ghost" data-re>가까운 순으로 다시 짜기</button></div><p class="note" role="status" id="cm-s"></p><p class="note">지도 위치는 어림값이에요. 문 여는 시간은 떠나기 전에 구글 지도에서 확인하세요.</p>`;
  const draw = day => { box.innerHTML = view === 'plan' && M.days ? planV() : pickV(); const r = box.querySelector('.rmap'); if (r) { TC.rmap(r); r.querySelector(`[data-d="${day || 0}"]`).click(); } };
  /* 친구 코스를 고치기 시작하면 내 코스가 돼요. 이미 짠 게 있으면 먼저 물어봐요 */
  const had = () => { const o = TC.store.get(KEY, {}); return okDays(o.days) && o.days.flat().length > 0; };
  const own = () => { if (!shared) return true; if (had() && !confirm('전에 짠 내 코스가 있어요. 지우고 이 친구 코스로 바꿀까요?')) return false; shared = false; const o = TC.store.get(KEY, {}); M.ht = okHt(o.ht); M.ap = o.ap; history.replaceState(null, '', location.pathname); return true; };
  const least = () => M.days.reduce((b, d, i) => d.length < M.days[b].length ? i : b, 0);
  /* 하루 안의 순서: 호텔(공항)에서 나와 돌아가는 길이 가장 짧게. 7곳까지 모두 견줘 봐요. 밤에 갈 곳은 맨 뒤 */
  const tour = (d, i) => { const [s, e] = ends(i), P = d.map(by), N = P.filter(p => p.k === 'night' || !p.ll), R = P.filter(p => p.k !== 'night' && p.ll); if (!s.length && !e.length || R.length < 2 || R.length > 7) return d; const Z = N.find(p => p.ll) || e[0]; let best = null, bv = 1e9;
    const go = (a, left, v, o) => { if (v >= bv) return; if (!left.length) { const t = v + (Z ? gap(a, Z) : 0); if (t < bv) { bv = t; best = o; } return; } left.forEach((p, j) => go(p, left.filter((_, k) => k !== j), v + (a ? gap(a, p) : 0), [...o, p])); }; go(s[s.length - 1], R, 0, []); return [...(best || R), ...N].map(p => p.q); };
  const build = () => { const was = M.days || [], L = M.sel.map(by), no = L.filter(p => !p.ll); M.days = TC.arrange(L.filter(p => p.ll), M.n).map(d => d.map(p => p.q)); no.forEach(p => { const i = was.findIndex(d => d.includes(p.q)); M.days[i >= 0 && i < M.days.length ? i : least()].push(p.q); }); M.days = M.days.map(tour); };
  /* 그날 동선이 가장 덜 돌아가는 자리에 끼워 넣어요. 밤에 갈 곳은 맨 뒤 */
  const fit = (q, i) => { const p = by(q), d = M.days[i]; let e = d.length; if (p.k !== 'night') while (e && by(d[e - 1]).k === 'night') e--; const [S0, E0] = ends(i); let bj = e, bv = 1e9; if (p.ll && p.k !== 'night') for (let j = 0; j <= e; j++) { const a = by(d[j - 1]) || S0[S0.length - 1], b = by(d[j]) || E0[0], x = gap(a, p), y = gap(p, b); if (x === null && y === null) continue; const v = (x || 0) + (y || 0) - (gap(a, b) || 0); if (v < bv + 1e-6) { bv = v; bj = j; } } d.splice(bj, 0, q); };
  /* 이미 짠 코스에 더하거나 뺐을 때: 고친 순서는 두고, 새로 고른 곳만 가장 가까운 날에 넣어요 */
  const merge = () => { if (!M.days || M.days.length !== M.n) return build(); M.days = M.days.map(d => d.filter(q => M.sel.includes(q))); const have = new Set(M.days.flat());
    M.sel.filter(q => !have.has(q)).forEach(q => { const p = by(q); if (!p.ll) { M.days[least()].push(q); return; } let bi = -1, bd = 1e9; M.days.forEach((d, i) => { const g = d.map(x => gap(by(x), p)).filter(x => x !== null), v = g.length ? Math.min(...g) + d.length * .6 : 6 + d.length; if (v < bd) { bd = v; bi = i; } }); M.days[bi].push(q); }); };
  const start = i => { if (had() && !confirm('전에 짠 내 코스가 있어요. 지우고 이 추천 코스로 다시 시작할까요?')) return; shared = false; const b = base[i]; M.days = b.D.map(d => d.pts.map(p => p.q).filter(by)).filter(d => d.length).map(d => [...new Set(d)]); const s = new Set(); M.days = M.days.map(d => d.filter(q => !s.has(q) && s.add(q))); M.sel = M.days.flat(); M.n = Math.min(5, M.days.length); view = 'plan'; save(); mode(1); top(); };

  /* 장소 추가 창: 가까운 곳 추천 + 이름으로 찾기. 음식점인지 관광지인지는 묻지 않고 지도와 이름에서 알아내요 */
  const sheet = i => {
    const d = document.createElement('dialog'), here = () => i < 0 ? M.sel : M.days[i], S0 = i < 0 ? [] : [...M.days[i]]; let q = '', cat = '', res = null, msg = ''; d.className = 'fxd cm-sh'; d.setAttribute('aria-labelledby', 'cs-t');
    d.innerHTML = `<div class="cs-h"><h2 id="cs-t">${i < 0 ? '장소 찾아서 넣기' : `${i + 1}일차에 추가`}</h2><button type="button" class="btn" data-ok>완료</button></div><form class="cs-f"><input type="search" enterkeyhint="search" autocomplete="off" maxlength="40" placeholder="가게나 장소 이름" aria-label="장소 이름"><button type="submit" class="btn-ghost">찾기</button></form><div class="cs-b"></div>`; document.body.append(d);
    const inp = d.querySelector('input'), out = d.querySelector('.cs-b');
    const rk = r => `+${r.n}@${r.ll.map(v => v.toFixed(4)).join()}`;
    const near = p => { let b = null; S0.forEach(x => { const o = by(x), g = o.q === p.q ? null : gap(o, p); if (g !== null && (!b || g < b[0])) b = [g, o.name]; }); return b; };
    const row = (p, sub, at) => { const on = here().includes(p.q), o = i < 0 || on ? -1 : M.days.findIndex(x => x.includes(p.q)); return `<button type="button" ${at} aria-pressed="${on}">${ico(p.k)}<span><b>${E(p.name)}</b><small>${o >= 0 ? `<em>${o + 1}일차에 있어요. 누르면 옮겨요</em>` : sub}</small></span><i aria-hidden="true"></i></button>`; };
    const list = () => { const s = q.trim().toLowerCase().replace(/\s/g, ''), hit = p => (p.name + p.d + p.q).toLowerCase().replace(/\s/g, '').includes(s);
      let L = PL.filter(p => s ? hit(p) && !(res && res.some(r => rk(r) === p.q)) : (!cat || KN[cat].includes(p.k)) && (i < 0 ? p.own : !S0.includes(p.q) && (here().includes(p.q) || !M.days.some(x => x.includes(p.q))))).map(p => [p, near(p)]); if (S0.length) L.sort((a, b) => (a[1] ? a[1][0] : 1e6) - (b[1] ? b[1][0] : 1e6));
      const last = i < 0 ? null : [...M.days[i]].reverse().map(by).find(p => p.ll), nm = q.trim();
      out.innerHTML = (s || i < 0 ? '' : `<div class="cm-c cm-f" role="group" aria-label="종류">${FN.filter(([k]) => !k || PL.some(p => KN[k].includes(p.k))).map(([k, t]) => `<button type="button" data-c="${k}" aria-pressed="${k === cat}">${t}</button>`).join('')}</div>`)
        + (L.length ? `<p class="cs-l">${s ? '우리 목록에서' : i < 0 ? '직접 넣은 곳' : S0.length ? `${i + 1}일차 장소에서 가까운 순서예요` : '추천 장소예요'}</p><div class="cm-p">${L.slice(0, s ? 8 : 14).map(([p, n]) => row(p, `${n ? `<u>${E(n[1])}에서 ${dist(n[0])}</u>` : ''}${E(p.d)}`, `data-p="${E(p.q)}"`)).join('')}</div>` : i < 0 && !s ? '<p class="note">가게나 장소 이름을 쓰고 "찾기"를 누르세요.</p>' : '')
        + (msg ? `<p class="cs-l" role="status">${msg}</p>` : '') + (res && res.length ? `<div class="cm-p">${res.map((r, j) => row({q: rk(r), name: r.n, k: r.k}, `${r.g ? `<u>${E(r.g[1])}에서 ${dist(r.g[0])}</u>` : ''}${KL[r.k]}${r.a ? ', ' + E(r.a) : ''}`, `data-r="${j}"`)).join('')}</div>` : '')
        + (s ? `<div class="cs-w">${res === null ? `<button type="button" class="btn" data-go>'${E(nm)}' 지도에서 찾기</button>` : ''}<button type="button" class="btn-ghost" data-name>'${E(nm)}' 이름만 넣기</button></div>` : '')
        + (last ? `<a class="cs-g" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('맛집 ' + (last.own ? last.name : last.q))}" target="_blank" rel="noopener">${E(last.name)} 근처 맛집을 구글 지도에서 보기</a><p class="note">마음에 드는 가게가 있으면 이름을 복사해 와서 위에 붙여 넣으세요.</p>` : '')
        + (res ? '<p class="note">장소 자료 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a></p>' : ''); };
    const tog = k => { if (here().includes(k)) { if (i >= 0) M.days[i] = M.days[i].filter(x => x !== k); M.sel = M.sel.filter(x => x !== k); } else { if (i >= 0) { M.days = M.days.map(x => x.filter(y => y !== k)); fit(k, i); } if (!M.sel.includes(k)) M.sel.push(k); } save(); };
    const find = async () => { const nm = q.trim(); if (nm.length < 2) return; msg = '지도에서 찾고 있어요'; res = []; list(); inp.blur(); let r; try { const x = await fetch(`../api/place?v=2&c=${city}&q=${encodeURIComponent(nm)}`); r = await x.json(); if (x.status === 429) r = {busy: 1}; } catch (_) { r = {}; } if (q.trim() !== nm) return;
      res = Array.isArray(r.r) ? r.r.filter(x => x && typeof x.n === 'string' && Array.isArray(x.ll) && Object.hasOwn(KL, x.k)).map(x => ({...x, g: near({ll: x.ll, q: ''})})).sort((a, b) => (a.g ? a.g[0] : 0) - (b.g ? b.g[0] : 0)) : null; msg = res === null ? (r.busy ? '지금 찾는 사람이 많아요. 잠시 뒤에 다시 눌러 주세요.' : '지금은 지도에서 찾을 수 없어요. 이름만 넣어도 돼요.') : res.length ? '지도에서 찾은 곳' : '지도에서 못 찾았어요. 영어나 현지 이름으로 찾으면 더 잘 나와요. 이름만 넣어도 돼요.'; list(); };
    d.querySelector('form').addEventListener('submit', e => { e.preventDefault(); find(); });
    inp.addEventListener('input', () => { q = inp.value; res = null; msg = ''; list(); });
    d.addEventListener('click', e => { if (e.target === d) return d.close(); const b = e.target.closest('button'); if (!b || b.type === 'submit') return; const D = b.dataset, y = d.scrollTop;
      if (D.ok !== undefined) return d.close(); if (D.go !== undefined) return find(); if (D.c !== undefined) { cat = D.c; list(); return; }
      let k = D.p; if (D.r !== undefined) { const r = res[+D.r]; k = rk(r); if (!here().includes(k)) reg({[k]: {name: r.n, ll: r.ll, k: r.k, d: KL[r.k] + '.'}}); } if (D.name !== undefined) { const nm = q.trim(); k = '+' + nm; const g = guess(nm); if (!by(k)) reg({[k]: {name: nm, ll: null, k: g, d: g === 'walk' ? '' : KL[g] + '.'}}); if (!here().includes(k)) tog(k); inp.value = q = ''; res = null; msg = `'${E(nm)}' 넣었어요.`; list(); d.scrollTop = 0; return; }
      if (!k) return; tog(k); const o = out.scrollTop; list(); out.scrollTop = o; d.scrollTop = y; out.querySelector(D.r !== undefined ? `[data-r="${D.r}"]` : `[data-p="${CSS.escape(k)}"]`)?.focus({preventScroll: true}); });
    d.addEventListener('close', () => { d.remove(); const y = scrollY; draw(i + 1); scrollTo(0, y); box.querySelector(`[data-add="${i}"]`)?.focus({preventScroll: true}); });
    list(); TC.show(d); };

  /* 호텔 위치: 지도를 움직여 핀을 맞추고 정해요. 이름·주소로 찾거나 구글 지도 공유 링크를 붙여 넣으면 지도가 그 자리로 가요 */
  const hotel = () => { const d = document.createElement('dialog'), cn = air() || {ll: [AP[city][0][2], AP[city][0][3]]}, near = l => gap({ll: l}, cn) <= 200, S = M.sel.map(by).filter(p => p && p.ll && near(p.ll));
    let res = [], msg = '', asked = null, name = M.ht ? M.ht.name : '', spot = M.ht ? M.ht.ll : null, busy = 0;
    d.className = 'fxd cm-sh cm-hs'; d.setAttribute('aria-labelledby', 'ch-t');
    d.innerHTML = `<div class="cs-h"><h2 id="ch-t">호텔 위치</h2><button type="button" class="btn-ghost" data-x>닫기</button></div><form class="cs-f"><input type="search" enterkeyhint="search" autocomplete="off" maxlength="1500" placeholder="호텔 이름, 주소, 구글 링크" aria-label="호텔 이름, 주소, 구글 지도 링크"><button type="submit" class="btn">찾기</button></form>
<div class="cs-b"><div class="hs-r"></div><details class="hs-g"><summary>구글 지도에서 골라 오기</summary><ol><li><a class="btn-ghost" data-gm target="_blank" rel="noopener">구글 지도 열기</a><span>호텔을 찾아서 누르세요.</span></li><li><span>호텔 화면에서 <b>공유</b>를 누르고 <b>링크 복사</b>를 누르세요.</span></li><li><button type="button" class="btn-ghost" data-paste>복사한 링크 넣기</button><span>여기로 돌아와서 누르세요.</span></li></ol></details>
<p class="hs-m">지도를 움직여 <b>핀을 호텔에</b> 맞추세요</p><div class="pm" role="application" aria-label="호텔 위치를 고르는 지도. 화살표 키로 움직이고 더하기, 빼기 키로 크기를 바꿔요"></div><button type="button" class="btn-ghost hs-n" data-near>핀 근처 호텔 이름 보기</button><p class="note">호텔 위치는 이 기기에만 저장되고, 친구에게 보내는 코스에는 안 들어가요.</p></div>
<div class="hs-b"><p class="hs-s" aria-live="polite"></p>${M.ht ? '<button type="button" class="btn-ghost" data-del>호텔 빼기</button>' : ''}<button type="button" class="btn" data-ok>이 위치로 정하기</button></div>`; document.body.append(d);
    const $ = q => d.querySelector(q), inp = $('input'), out = $('.hs-r'), mean = k => S.reduce((a, p) => a + p.ll[k], 0) / S.length, gm = () => { $('[data-gm]').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(inp.value.trim() && !/^https?:/.test(inp.value.trim()) ? inp.value.trim() : (TC.CITY.find(c => c[1] === city) || ['', ''])[0] + ' 호텔'); };
    const list = () => { out.innerHTML = (msg ? `<p class="cs-l" role="status">${msg}</p>` : '') + (res.length ? `<div class="cm-p">${res.map((r, j) => `<button type="button" data-r="${j}" aria-pressed="${!!spot && r.ll.join() === spot.join()}">${ico(r.k || 'walk')}<span><b>${E(r.n)}</b><small>${E(r.a || '')}</small></span><i aria-hidden="true"></i></button>`).join('')}</div>` : ''); $('.hs-s').innerHTML = name && spot && !/ 근처$/.test(name) ? `${ico('hotel')}<b>${E(name)}</b>` : ''; $('.hs-g').hidden = res.length > 0; gm(); };
    const put = h => { M.ht = okHt(h); save(); d.close(); const y = scrollY; draw(); scrollTo(0, y); box.querySelector('[data-ht]')?.focus({preventScroll: true}); if (M.ht && M.days.some(x => x.length > 1)) { const was = JSON.stringify(M.days), nx = M.days.map(tour); if (JSON.stringify(nx) !== was) { M.days = nx; save(); draw(); scrollTo(0, y); const now = JSON.stringify(M.days); toast('호텔에서 덜 돌아가게 순서를 바꿨어요', () => { if (JSON.stringify(M.days) !== now) return; const y2 = scrollY; M.days = JSON.parse(was); save(); if (view === 'plan') { draw(1); scrollTo(0, y2); } }); } } };
    TC.show(d);
    const map = TC.pinmap($('.pm'), spot || (S.length ? [mean(0), mean(1)] : cn.ll), spot ? 16 : 12, S, (l, z, end) => { if (end && spot && name && gap({ll: spot}, {ll: l}) > .15) { name = ''; list(); } }), show = (l, n, zz) => { spot = l; name = n; map.go(l, zz); $('.hs-g').open = false; requestAnimationFrame(() => $('.pm').scrollIntoView({block: 'nearest'})); };
    const good = '맞으면 아래 “이 위치로 정하기”를 누르세요', pickR = r => { if (r.k === 'hotel' || r.e) { res = []; msg = ''; show(r.ll, r.n, 17); return list(); } show(r.ll, r.n + ' 근처', 16); around(r.ll, inp.value.trim()); };
    /* 핀 근처에서 호텔 이름을 먼저, 없으면 상호를 찾아 줘요 */
    const far = m => m < 1000 ? m + 'm' : (m / 1000).toFixed(1) + 'km', around = async (l, q, ok) => { const me = ++busy; res = []; msg = '근처 호텔 이름을 찾고 있어요'; list(); let r; try { r = await (await fetch(`../api/place?v=2&c=${city}&near=${l.join()}&q=${encodeURIComponent(q.slice(0, 200))}`)).json(); } catch (_) { r = {}; } if (me !== busy || !d.open) return; asked = l;
      res = Array.isArray(r.r) ? r.r.filter(x => x && typeof x.n === 'string' && Array.isArray(x.ll)).map(x => ({...x, e: 1, a: (x.m ? '주소가 같아요, ' : '') + '핀에서 ' + far(x.d) + (x.k === 'hotel' ? '' : ', 호텔이 아닌 곳')})) : [];
      if (res[0] && res[0].m && !(res[1] && res[1].m)) { const x = res[0]; res = []; msg = '주소가 같은 호텔을 찾았어요'.replace('호텔', x.k === 'hotel' ? '호텔' : '곳'); show(x.ll, x.n, 17); return list(); }
      if (!res.length && ok) return ok();
      msg = !Array.isArray(r.r) ? '지금은 이름을 찾을 수 없어요. 핀만 맞추고 정해도 돼요.' : !res.length ? '근처에 이름이 나온 곳이 없어요. 핀을 맞추고 정하세요.' : res.some(x => x.k === 'hotel') ? '묵는 호텔을 누르세요. 없으면 핀만 맞추고 정해도 돼요' : '근처에 호텔은 안 보여요. 맞는 이름이 있으면 누르세요'; list(); requestAnimationFrame(() => requestAnimationFrame(() => { $('.cs-b').scrollTop = 0; })); };
    const short = t => { const m = t.match(/([^,\d−-]*(?:hotel|inn|hostel|호텔|ホテル|旅館|酒店)[^,]*)$/i); return (m ? m[1] : t.length <= 40 && !/\d{3}/.test(t) ? t : '').trim().slice(0, 60); };
    const find = async q => { const me = ++busy; res = []; msg = '지도에서 찾고 있어요'; list(); let r; try { const x = await fetch(`../api/place?v=2&h=1&c=${city}&q=${encodeURIComponent(q.slice(0, 120))}`); r = await x.json(); if (x.status === 429) r = {busy: 1}; } catch (_) { r = {}; } if (me !== busy || !d.open) return;
      res = Array.isArray(r.r) ? r.r.filter(x => x && typeof x.n === 'string' && Array.isArray(x.ll)).sort((a, b) => (b.k === 'hotel') - (a.k === 'hotel')) : [];
      if (res.length === 1) return pickR(res[0]);
      msg = !Array.isArray(r.r) ? r.busy ? '지금 찾는 사람이 많아요. 잠시 뒤에 다시 누르거나, 아래 지도에서 고르세요.' : '지금은 이름으로 찾을 수 없어요. 아래 지도에서 고르세요.' : !res.length ? '이 이름은 지도에 없어요. 아래 지도에서 핀을 맞추거나, 구글 지도에서 골라 오세요.' : '맞는 곳을 누르세요';
      if (!res.length) { name = short(q); $('.hs-g').open = true; } list(); };
    const link = async t => { const me = ++busy; res = []; msg = '링크를 읽고 있어요'; list(); let o; try { o = await (await fetch('../api/maplink?u=' + encodeURIComponent(t))).json(); } catch (_) { o = {}; } if (me !== busy || !d.open) return; const n = short(o.n || '');
      if (Array.isArray(o.ll) && near(o.ll)) { show(o.ll, n || '내 호텔', o.near ? 15 : 17); msg = o.near ? `${n ? E(n) + ' ' : ''}근처로 옮겼어요. 핀이 맞는지 보고 정하세요` : `${n ? '찾았어요: ' + E(n) : '찾았어요'}. 맞으면 아래 “이 위치로 정하기”를 누르세요`; list(); if (!n) around(o.ll, o.n || ''); }
      else if (o.ll) { msg = '이 도시에서 너무 먼 곳이에요. 링크를 다시 확인하세요.'; list(); } else if (o.n) { inp.value = n || o.n; find(inp.value); } else { msg = '이 링크로는 위치를 읽을 수 없어요. 아래 지도에서 핀을 맞춰 주세요.'; list(); } };
    const run = () => { const t = inp.value.trim(), u = t.match(/https?:\/\/\S+/), xy = t.match(/^\(?(-?\d{1,2}\.\d+)[,\s]+(-?\d{1,3}\.\d+)\)?$/); if (t.length < 2) return; inp.blur(); if (u) return link(u[0]); if (xy) { const l = [+xy[1], +xy[2]]; if (near(l)) { show(l, '내 호텔', 17); msg = '맞으면 아래 “이 위치로 정하기”를 누르세요'; } else msg = '이 도시에서 너무 먼 곳이에요. 위치를 다시 확인하세요.'; res = []; list(); return near(l) ? around(l, '') : 0; } find(t); };
    $('form').addEventListener('submit', e => { e.preventDefault(); run(); }); inp.addEventListener('input', gm);
    d.addEventListener('click', async e => { const b = e.target.closest('button'), D = b ? b.dataset : {}; if (e.target === d || D.x !== undefined) return d.close(); if (!b) return;
      if (D.del !== undefined) return put(null); if (D.r) return pickR(res[+D.r]);
      if (D.paste !== undefined) { let t = ''; try { t = await navigator.clipboard.readText(); } catch (_) {} if (/https?:\/\/\S+/.test(t)) { inp.value = t.trim(); run(); } else { msg = t ? '복사한 것이 링크가 아니에요. 구글 지도에서 링크를 복사해 주세요.' : '맨 위 칸을 길게 눌러 붙여 넣고 “찾기”를 누르세요.'; list(); } }
      if (D.near !== undefined) return around(map.get(), '');
      if (D.ok !== undefined) { const l = map.get(), same = (a, k) => a && gap({ll: a}, {ll: l}) < k, own = name && name !== '내 호텔' && !/ 근처$/.test(name) && (!spot || same(spot, .15)), end = () => put({name: own ? name : same(spot, .3) && / 근처$/.test(name) ? name : '내 호텔', ll: l});
        /* 이름을 모르면 한 번만 근처 호텔을 보여 주고, 다시 누르면 핀 위치 그대로 정해요 */
        if (own || same(asked, .06)) end(); else around(l, '', end); } });
    d.addEventListener('close', () => d.remove()); list(); };

  seg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (+b.dataset.m) view = M.days && M.sel.length ? 'plan' : 'pick'; mode(+b.dataset.m); });
  box.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b || b.closest('.rmap')) return; document.querySelector('.cm-t')?.remove(); const D = b.dataset, y = scrollY;
    if (D.ht !== undefined) { if (own()) hotel(); }
    else if (D.add !== undefined) { if (own()) sheet(+D.add); }
    else if (D.n) { if (!own()) return; M.n = +D.n; save(); draw(); scrollTo(0, y); box.querySelector(`[data-n="${M.n}"]`).focus({preventScroll: true}); }
    else if (D.f !== undefined) { f = D.f; draw(); scrollTo(0, y); }
    else if (D.q) { if (!own()) return; const i = M.sel.indexOf(D.q); if (i < 0) M.sel.push(D.q); else M.sel.splice(i, 1); save(); b.setAttribute('aria-pressed', String(i < 0)); box.querySelector('.cm-bar span').innerHTML = M.sel.length ? `<b>${M.sel.length}곳</b> 골랐어요` : '아직 안 골랐어요'; box.querySelector('[data-go]').disabled = !M.sel.length; }
    else if (D.go !== undefined) { if (!own()) return; merge(); view = 'plan'; save(); draw(); top(); }
    else if (D.back !== undefined) { view = 'pick'; draw(); top(); }
    else if (D.re !== undefined) { if (!own()) return; build(); save(); draw(); top(); }
    else if (D.mv) { if (!own()) return; const [i, j, s] = D.mv.split(',').map(Number), d = M.days[i], q = d.splice(j, 1)[0]; d.splice(j + s, 0, q); save(); draw(i + 1); scrollTo(0, y); const g = box.querySelector(`[data-mv="${i},${j + s},${s}"]`); if (g && !g.disabled) g.focus({preventScroll: true}); }
    else if (D.rm) { if (!own()) return; const [i, j] = D.rm.split(',').map(Number), q = M.days[i].splice(j, 1)[0]; M.sel = M.sel.filter(x => x !== q); save(); if (!M.sel.length) { M.days = null; view = 'pick'; } draw(M.days ? i + 1 : 0); scrollTo(0, y); }
    else if (D.send !== undefined) { const title = `${C[0]} ${M.days.length}일 코스`, s = box.querySelector('#cm-s');
      if (navigator.share) { try { await navigator.share({title, text: title + ' 어때?', url: location.origin + location.pathname + '#my=' + pack()}); return; } catch (x) { if (x.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(title + '\n' + location.origin + location.pathname + '#my=' + pack()); s.textContent = '링크를 복사했어요. 카톡에 붙여 넣으세요.'; } catch (x) { s.textContent = '복사가 막혔어요.'; } } });
  /* 날짜 바꾸기: 고른 날의 가장 덜 돌아가는 자리에 넣고, 잘못 눌렀으면 되돌릴 수 있어요 */
  const toast = (t, undo) => { document.querySelector('.cm-t')?.remove(); const n = document.createElement('div'); n.className = 'cm-t'; n.setAttribute('role', 'status'); document.body.append(n); n.innerHTML = `<span>${E(t)}</span><button type="button">되돌리기</button>`; const end = setTimeout(() => n.remove(), 6000); n.lastChild.addEventListener('click', () => { clearTimeout(end); n.remove(); undo(); }); };
  box.addEventListener('change', e => { const ap = e.target.closest('[data-ap]'); if (ap) { const y = scrollY, v = ap.value; if (!own()) return draw(); M.ap = v; save(); draw(); scrollTo(0, y); box.querySelector('[data-ap]').focus({preventScroll: true}); return; } const s = e.target.closest('select[data-to]'); if (!s) return; const y = scrollY, [i, j] = s.dataset.to.split(',').map(Number), to = +s.value; if (to === i) return; if (!own()) { s.value = i; return; }
    const was = JSON.stringify(M.days), q = M.days[i].splice(j, 1)[0]; fit(q, to); save(); draw(to + 1); scrollTo(0, y); const now = JSON.stringify(M.days);
    toast(`${to + 1}일차로 옮겼어요`, () => { if (JSON.stringify(M.days) !== now) return; const y2 = scrollY; M.days = JSON.parse(was); save(); if (view === 'plan') { draw(i + 1); scrollTo(0, y2); } }); });
  base.forEach((b, i) => { const at = b.pl.querySelector('.plan-intro') || b.pl.querySelector('h2'), n = document.createElement('p'); n.className = 'cm-e'; n.innerHTML = '<button type="button" class="btn">이 코스 내 마음대로 고치기</button>'; n.firstChild.addEventListener('click', () => start(i)); at.after(n); });
  const h = location.hash; let m = 0;
  if (h === '#pick') m = 1; else if (h === '#my' && M.days) { m = 1; view = 'plan'; }
  else if (h.startsWith('#my=')) try { const x = dec(h.slice(4)), pk = !Array.isArray(x) && x; if (pk) { const mine = new Set(PL.map(p => p.q)); reg(Object.fromEntries(Object.entries(pk.o || {}).filter(([q]) => !mine.has(q)))); } const d = okDays(pk ? pk.d : x); if (d && d.flat().length) { shared = true; M = {n: Math.min(5, d.length), sel: d.flat(), days: d}; view = 'plan'; m = 1; } } catch (_) {}
  setTimeout(() => { mode(m); if (h === '#edit') { history.replaceState(null, '', location.pathname + location.search); start(Math.max(0, base.findIndex(b => b.pl.id === tabOn()))); } });
});
}
