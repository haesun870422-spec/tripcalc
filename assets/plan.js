{
const AID="150510";
const CO={"japan": {"n": "일본", "tz": "시차 없음", "entry": "무비자 90일. 출발 전에 Visit Japan Web으로 입국 심사·세관 QR을 만들어 두면 빨라요.", "sos": [["경찰", "110"], ["구급·화재", "119"]], "money": ["엔화는 은행 앱으로 미리 환전하면 우대율을 받을 수 있어요. 공항 환전소는 환율이 가장 나빠요.", "트래블카드(트래블월렛, 트래블로그 등)를 챙기면 세븐일레븐 세븐은행 ATM에서 엔화를 뽑을 수 있어요. ATM 수수료는 카드와 ATM마다 달라요.", "카드 결제가 많이 늘었지만 작은 식당, 신사, 시골 버스는 아직 현금만 받는 곳이 있어요. 1만 엔 정도는 현금으로 들고 다니세요.", "동전이 금방 쌓여요. 편의점이나 교통카드 충전에 먼저 쓰세요."], "plug": "100V라 납작한 11자 플러그(돼지코)가 필요해요"}, "china": {"n": "중국", "tz": "한국보다 1시간 느려요", "entry": "한국 여권은 2028년 말까지 30일 무비자예요.", "sos": [["경찰", "110"], ["구급", "120"], ["화재", "119"]], "money": ["중국은 현금을 거의 안 써요. 알리페이와 위챗페이에 해외 카드를 연결해 두면 가게, 식당, 지하철까지 QR로 내요.", "카드 연결과 본인 인증은 한국에서 미리 끝내세요. 현지 와이파이나 유심으로는 인증 문자가 늦게 올 수 있어요.", "비상용으로 위안화 현금을 조금 챙기세요. 100위안 지폐는 작은 가게에서 거스름돈이 없을 수 있어요."], "plug": "220V지만 콘센트 모양이 섞여 있어 멀티 어댑터가 편해요"}, "vietnam": {"n": "베트남", "tz": "한국보다 2시간 느려요", "entry": "한국 여권은 45일까지 무비자예요. 더 머물려면 전자비자가 필요해요.", "sos": [["경찰", "113"], ["구급", "115"], ["화재", "114"]], "money": ["한국에서 동으로 바로 바꾸면 손해예요. 달러를 가져가 현지 은행이나 허가받은 환전소에서 바꾸거나, 트래블카드로 ATM에서 뽑으세요.", "허가 없는 금은방 환전은 2026년부터 처벌 대상이에요. 환율이 좋아도 공식 환전소를 쓰세요.", "동은 0이 많아서 헷갈려요. 10,000동과 100,000동, 20,000동과 200,000동 지폐를 구분해서 내세요."], "plug": "한국 플러그가 대부분 맞아요. 헐거울 때를 위해 멀티 어댑터가 있으면 좋아요"}, "indonesia": {"n": "인도네시아", "tz": "발리는 한국보다 1시간 느려요", "entry": "도착비자(VOA) 50만 루피아. 발리는 관광세 15만 루피아(Love Bali 앱)와 All Indonesia 입국신고(도착 3일 전부터)를 따로 해요.", "sos": [["통합 긴급", "112"], ["경찰", "110"], ["구급", "118"]], "money": ["BI 인가 표시가 있는 공식 환전소(Authorized Money Changer)만 쓰세요. 환율이 유난히 좋은 길거리 환전소는 셀 때 속이는 일이 많아요.", "ATM은 은행 지점 안에 있는 기계를 쓰면 카드 복제 위험이 적어요.", "루피아는 0이 많아요. 100,000루피아(빨간 지폐)와 10,000루피아를 헷갈리지 마세요."], "plug": "한국 플러그가 대부분 맞아요"}, "thailand": {"n": "태국", "tz": "한국보다 2시간 느려요", "entry": "한국 여권은 비자면제협정으로 90일 무비자예요. 도착 3일 전부터 태국 디지털 입국카드(TDAC)를 무료로 내야 해요. 입국세 부과 방침이 발표돼 있으니 출발 전에 시행 여부를 확인하세요.", "sos": [["관광경찰", "1155"], ["경찰", "191"], ["구급", "1669"]], "money": ["방콕에선 슈퍼리치(SuperRich) 같은 사설 환전소 환율이 좋아요. 원화보다 달러나 바트로 바꿔 가는 게 유리할 때가 많아요.", "태국 ATM은 해외 카드로 뽑으면 한 번에 200~250바트 수수료가 붙어요. 조금씩 여러 번보다 한 번에 넉넉히 뽑으세요.", "1,000바트 지폐는 노점에서 거스름돈이 없을 수 있어요. 편의점에서 먼저 깨 두세요.", "택시는 미터를 켜 달라고 하거나 그랩·볼트로 부르면 요금이 미리 정해져요."], "plug": "한국 플러그가 대부분 맞아요. 헐거울 때를 위해 멀티 어댑터가 있으면 좋아요"}, "philippines": {"n": "필리핀", "tz": "한국보다 1시간 느려요", "entry": "한국 여권은 30일 무비자예요. 도착 3일 전부터 eTravel을 등록하고 QR을 저장해 가세요.", "sos": [["긴급", "911"]], "money": ["페소는 현지에서 달러를 바꾸는 게 유리해요. 깨끗한 100달러 신권이 환율을 제일 잘 받아요.", "쇼핑몰 안 환전소가 안전하고 환율도 괜찮아요. 공항 환전은 첫날 쓸 만큼만 하세요.", "필리핀 ATM은 한 번에 250페소 안팎 수수료가 붙고 한도도 낮아요.", "호핑 투어 해양보호구역 입장료와 팁은 현금으로 내요. 작은 단위 지폐를 챙기세요."], "plug": "220V지만 납작한 11자 콘센트가 많아 돼지코를 챙기세요"}, "malaysia": {"n": "말레이시아", "tz": "한국보다 1시간 느려요", "entry": "한국 여권은 90일 무비자예요. 도착 3일 이내에 말레이시아 디지털 입국카드(MDAC)를 내야 해요.", "sos": [["긴급", "999"]], "money": ["쇼핑몰 안 공인 환전소(Money Changer) 환율이 은행보다 좋은 편이에요.", "카드와 Touch 'n Go 결제가 흔해요. 야시장과 작은 식당만 현금을 챙기세요.", "그랩으로 차를 부르면 요금이 미리 정해져 택시 흥정이 필요 없어요."], "plug": "네모난 핀 3개짜리 영국식(G형) 어댑터가 필요해요"}, "singapore": {"n": "싱가포르", "tz": "한국보다 1시간 느려요", "entry": "한국 여권은 90일 무비자예요. 도착 3일 이내에 SG Arrival Card(무료)를 내야 해요.", "sos": [["경찰", "999"], ["구급·화재", "995"]], "money": ["싱가포르는 거의 모든 곳이 카드나 간편결제예요. 현금은 호커센터 일부에서만 필요해요.", "MRT와 버스는 해외 비접촉 카드(Visa, Mastercard)로 바로 찍고 타요. 해외 카드는 소액 이용 수수료가 붙을 수 있어요.", "물가가 높아서 환전은 조금만 하고 트래블카드 결제를 중심으로 쓰는 게 편해요."], "plug": "네모난 핀 3개짜리 영국식(G형) 어댑터가 필요해요"}, "hongkong": {"n": "홍콩", "tz": "한국보다 1시간 느려요", "entry": "한국 여권은 90일 무비자예요.", "sos": [["긴급", "999"]], "money": ["옥토퍼스 카드 하나면 지하철, 트램, 스타페리, 편의점까지 다 돼요. 아이폰은 Octopus for Tourists 앱으로 지갑에 넣을 수 있어요.", "침사추이 청킹맨션 안 환전소들이 환율이 좋기로 유명해요. 여러 곳을 비교하고 바꾸세요.", "작은 식당과 노점은 현금만 받는 곳이 아직 있어요."], "plug": "네모난 핀 3개짜리 영국식(G형) 어댑터가 필요해요"}, "taiwan": {"n": "대만", "tz": "한국보다 1시간 느려요", "entry": "한국 여권은 90일 무비자예요. 도착 3일 이내에 온라인 입국신고서(무료)를 내야 해요.", "sos": [["경찰", "110"], ["구급·화재", "119"]], "money": ["야시장과 작은 가게는 현금 위주예요. 대만달러 현금을 넉넉히 챙기세요.", "트래블카드로 공항이나 편의점 ATM에서 대만달러를 뽑을 수 있어요.", "이지카드(悠遊卡)를 사면 지하철, 버스, 편의점에서 다 써요."], "plug": "110V라 납작한 11자 플러그(돼지코)가 필요해요"}},DE=[{"id": "fukuoka", "code": "FUK", "n": "후쿠오카", "fly": "1:20", "c": "japan", "cost": true, "k": "https://www.klook.com/ko/destination/c5209-fukuoka/1-things-to-do/?aid=150510", "p": [2, 3, 4]}, {"id": "osaka", "code": "KIX", "n": "오사카", "fly": "1:50", "c": "japan", "cost": true, "k": "https://www.klook.com/ko/destination/c29-osaka/1-things-to-do/?aid=150510", "p": [2, 3, 4]}, {"id": "kyoto", "code": "KIX", "n": "교토", "fly": "1:50", "c": "japan", "cost": false, "k": "https://www.klook.com/ko/destination/c30-kyoto/1-things-to-do/?aid=150510", "p": [2, 3, 4]}, {"id": "tokyo", "code": "NRT", "n": "도쿄", "fly": "2:20", "c": "japan", "cost": true, "k": "https://www.klook.com/ko/destination/c28-tokyo/1-things-to-do/?aid=150510", "p": [2, 3, 4]}, {"id": "okinawa", "code": "OKA", "n": "오키나와", "fly": "2:20", "c": "japan", "cost": true, "k": "https://www.klook.com/ko/destination/c6484-okinawa/1-things-to-do/?aid=150510", "p": [2, 3, 4]}, {"id": "ishigaki", "code": "ISG", "n": "이시가키", "fly": "2:45", "c": "japan", "cost": true, "k": "https://www.klook.com/ko/destination/p60271840-ishigaki-island/1-things-to-do/?aid=150510", "p": [3, 4]}, {"id": "miyakojima", "code": "SHI", "n": "미야코지마", "fly": "2:35", "c": "japan", "cost": true, "k": "", "p": [3, 4]}, {"id": "sapporo", "code": "CTS", "n": "삿포로", "fly": "2:50", "c": "japan", "cost": true, "k": "", "p": [3, 4]}, {"id": "qingdao", "code": "TAO", "n": "칭다오", "fly": "1:40", "c": "china", "cost": false, "k": "", "p": [2, 3, 4]}, {"id": "shanghai", "code": "PVG", "n": "상하이", "fly": "2:10", "c": "china", "cost": false, "k": "", "p": [2, 3, 4]}, {"id": "taipei", "code": "TPE", "n": "타이베이", "fly": "2:30", "c": "taiwan", "cost": true, "k": "https://www.klook.com/ko/destination/c19-taipei/1-things-to-do/?aid=150510", "p": [2, 3, 4]}, {"id": "hongkong", "code": "HKG", "n": "홍콩", "fly": "3:40", "c": "hongkong", "cost": false, "k": "https://www.klook.com/ko/destination/c2-hong-kong/1-things-to-do/?aid=150510", "p": [3, 4]}, {"id": "cebu", "code": "CEB", "n": "세부", "fly": "4:40", "c": "philippines", "cost": false, "k": "", "p": [4, 5]}, {"id": "bohol", "code": "TAG", "n": "보홀", "fly": "4:50", "c": "philippines", "cost": false, "k": "", "p": [4, 5]}, {"id": "danang", "code": "DAD", "n": "다낭", "fly": "4:40", "c": "vietnam", "cost": true, "k": "https://www.klook.com/ko/destination/c74-da-nang/1-things-to-do/?aid=150510", "p": [4, 5]}, {"id": "nhatrang", "code": "CXR", "n": "나트랑", "fly": "5:00", "c": "vietnam", "cost": true, "k": "https://www.klook.com/ko/destination/c208-nha-trang/1-things-to-do/?aid=150510", "p": [4, 5]}, {"id": "bangkok", "code": "BKK", "n": "방콕", "fly": "5:50", "c": "thailand", "cost": true, "k": "https://www.klook.com/ko/destination/c4-bangkok/1-things-to-do/?aid=150510", "p": [3, 4]}, {"id": "singapore", "code": "SIN", "n": "싱가포르", "fly": "6:20", "c": "singapore", "cost": true, "k": "https://www.klook.com/ko/destination/c6-singapore/1-things-to-do/?aid=150510", "p": [3, 4]}, {"id": "phuket", "code": "HKT", "n": "푸껫", "fly": "6:30", "c": "thailand", "cost": false, "k": "", "p": [4, 5]}, {"id": "kualalumpur", "code": "KUL", "n": "쿠알라룸푸르", "fly": "6:30", "c": "malaysia", "cost": false, "k": "https://www.klook.com/ko/destination/c49-kuala-lumpur/1-things-to-do/?aid=150510", "p": [3, 4]}, {"id": "bali", "code": "DPS", "n": "발리", "fly": "7:00", "c": "indonesia", "cost": false, "k": "", "p": [4, 5, 6]}],$=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const AP=[['ICN','인천'],['GMP','김포'],['PUS','김해'],['TAE','대구'],['CJJ','청주'],['CJU','제주'],['MWX','무안']];
const W={solo:'혼자',parent:'부모님과',friend:'친구와',love:'연인과',kid:'아이와'};
// 쿠팡에서 찾을 물건: 이름과 검색어 (config.js 의 partners.coupang 과 이름이 같아요)
const SHOP={'충전 케이블':'고속 충전 케이블','볼펜':'볼펜','이어폰':'이어폰','수영복':'수영복','모자와 선글라스':'여행 모자','면도기':'여행용 면도기','고데기':'프리볼트 고데기','지퍼백':'여행용 지퍼백','보조배터리':'보조배터리 10000mAh','여행용 어댑터':'해외여행용 멀티 어댑터','멀티 충전기':'여행용 멀티 충전기','세면도구':'여행용 세면도구 세트','소분 용기':'여행용 소분 용기 100ml','일회용품':'여행용 일회용품 세트','자외선 차단제':'여행용 선크림','목베개':'여행용 목베개','압축팩':'여행용 압축팩','손저울':'캐리어 손저울','보조 가방':'접이식 여행 보조가방','우산':'초경량 접이식 우산','방수팩':'휴대폰 방수팩','자물쇠':'TSA 캐리어 자물쇠','슬리퍼':'휴대용 접이식 슬리퍼','안대와 귀마개':'수면안대 귀마개 세트','동전 지갑':'동전 지갑','모기 기피제':'휴대용 모기 기피제','샤워기 필터':'여행용 샤워기 필터','핫팩':'핫팩','휴대용 선풍기':'휴대용 선풍기','삼각대':'휴대폰 미니 삼각대','압박 양말':'비행기 압박 양말','여행용 세제':'여행용 세탁 세제','미끄럼 방지 덧신':'신발 아이젠 미끄럼 방지','접이식 의자':'초경량 휴대용 접이식 의자','캐리어':'기내용 캐리어'};
// k: 저장 이름, t: 종류(one 하나 고르기, many 여러 개, num 숫자, text, area, date, time, sel), if: 보일 조건
const Q=[
['누구와','함께 가는 사람에 따라 물어볼 것이 달라져요.',[
 {k:'who',l:'누구와 가세요?',t:'one',o:Object.entries(W)},
 {k:'n',l:'모두 몇 명이에요?',t:'num',min:1,max:12,d:2,if:s=>s.who!=='solo'},
 {k:'age',l:'나이대',t:'many',o:['20대','30대','40대','50대','60대','70대 이상']},
 {k:'solo',l:'혼자 여행, 어떤 게 중요해요?',t:'many',o:['1인 식사 편한 곳','밤에 안전한 동네','현지인·여행자 만나기','조용히 쉬기','사진 찍어 줄 사람'],if:s=>s.who==='solo'},
 {k:'parent',l:'부모님과, 챙길 것은요?',t:'many',o:['오래 못 걸으세요','계단이 힘드세요','휠체어 필요','한식이 가끔 필요','화장실 자주','낮잠·휴식 필요','효도 사진 남기기'],if:s=>s.who==='parent'},
 {k:'friend',l:'친구와, 어떻게 놀아요?',t:'many',o:['먹방','술·밤 문화','쇼핑','액티비티','인생샷','따로 또 같이','비용은 똑같이 나누기'],if:s=>s.who==='friend'},
 {k:'love',l:'연인과, 어떤 분위기예요?',t:'many',o:['기념일','야경','분위기 좋은 식당','커플 사진','온천·스파','여유로운 아침','깜짝 이벤트'],if:s=>s.who==='love'},
 {k:'kid',l:'아이와, 챙길 것은요?',t:'many',o:['유모차','낮잠 시간','놀이터·동물원','아기 의자 있는 식당','기저귀 갈 곳','물놀이'],if:s=>s.who==='kid'}]],
['어디로','비행기 시간은 마지막에 물어볼게요.',[
 {k:'home',l:'출발하는 동네',t:'text',p:'예: 수원 영통'},
 {k:'from',l:'출발 공항',t:'sel',o:AP.map(a=>[a[0],a[1]+' '+a[0]])},
 {k:'to',l:'목적지',t:'sel',o:[...DE.map(d=>[d.id,d.n+', '+CO[d.c].n]),['etc','다른 곳 (직접 입력)']]},
 {k:'toEtc',l:'목적지 직접 입력',t:'text',p:'예: 이탈리아 로마',if:s=>s.to==='etc'},
 {two:[{k:'d1',l:'가는 날',t:'date'},{k:'d2',l:'오는 날',t:'date'}]}]],
['여행자','건강이나 몸 상태는 일정에 큰 영향을 줘요. 적기 싫은 건 비워 두세요.',[
 {k:'exp',l:'해외여행 경험',t:'one',o:['처음이에요','몇 번 가 봤어요','자주 가요']},
 {k:'pass',l:'여권 만료일 (가장 빨리 끝나는 사람)',t:'date',h:'여권 번호는 적지 마세요. 날짜만 있으면 돼요.'},
 {k:'lang',l:'현지에서 쓸 수 있는 말',t:'many',o:['한국어만','영어 조금','영어 잘함','일본어','중국어']},
 {k:'walk',l:'하루에 걸을 수 있는 정도',t:'one',o:['30분쯤','1~2시간','하루 종일도 좋아요']},
 {k:'sp',l:'특이사항',t:'many',o:['매일 먹는 약','임신 중','멀미','고소공포증','물 무서움','더위 약함','추위 약함','흡연','문신 있음','코골이로 방 따로']},
 {k:'spt',l:'더 알려 줄 것',t:'area',p:'예: 어머니가 무릎 수술을 하셨어요. 둘째 날이 생신이에요.'}]],
['취향','많이 고를수록 내 여행에 가까워져요.',[
 {k:'like',l:'하고 싶은 것',t:'many',o:['유명 관광지','맛집','카페','자연·바다','온천·스파','쇼핑','박물관·미술관','테마파크','전통 거리','야경','골목 산책','공연·스포츠','애니·캐릭터','휴양']},
 {k:'no',l:'하기 싫은 것',t:'many',o:['줄 서기','새벽 기상','많이 걷기','붐비는 곳','쇼핑','긴 이동','비싼 입장료']},
 {k:'pace',l:'여행 속도',t:'one',o:['느긋하게 하루 1~2곳','적당히 3~4곳','꽉 채워서']},
 {k:'stay',l:'숙소',t:'many',o:['역 가까운 곳','조용한 곳','가성비','고급 호텔','온천 숙소','에어비앤비','침대 따로','조식 포함','대욕장']},
 {k:'bud',l:'1인 예산 (항공권 포함, 만 원)',t:'text',num:1,p:'예: 90'},
 {k:'must',l:'꼭 가고 싶은 곳',t:'area',p:'예: 유니버설 스튜디오, 스시 오마카세'}]],
['음식','알레르기는 꼭 적어 주세요. 직원에게 보여 줄 문장도 만들어요.',[
 {k:'diet',l:'나는 어느 쪽?',t:'many',o:['뭐든 잘 먹어요','고기파','해산물파','채식','비건','할랄','면·국물파','매운맛','디저트','술 좋아함']},
 {k:'alg',l:'알레르기',t:'many',o:['새우·게','조개','생선','달걀','우유','밀','땅콩·견과','메밀','콩']},
 {k:'hate',l:'가리는 음식',t:'many',o:['날생선','내장','돼지고기','소고기','양고기','고수','향신료','매운 것','짠 것','낫토']},
 {k:'eat',l:'식사 방식',t:'many',o:['유명 맛집은 예약','현지인 가는 집','간단히 때우기','한 끼는 고급으로','야시장·길거리','카드 되는 곳']}]],
['공항 길','집에서 몇 시에 나가야 하는지 계산해요.',[
 {k:'go',l:'공항까지 가는 방법',t:'one',o:['자가용','공항버스','전철·기차','택시','누가 태워 줘요']},
 {k:'gom',l:'집에서 공항까지 걸리는 시간 (분)',t:'num',min:10,max:360,step:10,d:90},
 {k:'back',l:'집에 돌아오는 방법',t:'one',o:['자가용','공항버스','전철·기차','택시','누가 태우러 와요']},
 {k:'loc',l:'현지 공항에서 숙소까지',t:'one',o:['가장 싼 방법','가장 편한 방법','미리 픽업 예약','현지에서 정할게요']},
 {k:'air',l:'공항에서 할 것',t:'many',o:['면세점','라운지','환전 찾기','유심 찾기','밥 먹기','휠체어 도움']}]],
['돈과 통신','카드만 믿어도 되는 나라인지 알려 드려요.',[
 {k:'cash',l:'환전',t:'one',o:['은행 앱에서 미리','공항에서','현지 ATM','현지 환전소','거의 안 할래요']},
 {k:'card',l:'가진 카드',t:'many',o:['트래블카드','신용카드','체크카드','비접촉 카드','애플페이·삼성페이']},
 {k:'net',l:'인터넷',t:'one',o:['eSIM','유심','로밍','포켓 와이파이','아직 몰라요']},
 {k:'ins',l:'여행자 보험',t:'one',o:['들었어요','들 예정','안 들래요']}]],
['짐','캐리어에 따라 못 가져가는 물건이 달라져요.',[
 {k:'bag',l:'캐리어',t:'one',o:['기내용만','부치는 짐만','기내용과 부치는 짐','배낭만']},
 {k:'kg',l:'부치는 짐 무게 제한 (kg)',t:'text',num:1,p:'항공권에 적혀 있어요. 예: 15',if:s=>/부치는/.test(s.bag||'')},
 {k:'item',l:'가져갈 물건',t:'many',o:['보조배터리','노트북','카메라','드론','전자담배','고데기','면도기','화장품 큰 통','우산','수영복','유모차','골프채']},
 {k:'buy',l:'현지에서 살 것',t:'many',o:['술','화장품','과자','의류','전자제품','약','거의 안 사요']},
 {k:'wash',l:'빨래',t:'one',o:['안 할래요','중간에 한 번','숙소에서 매일']}]],
['예약과 시간','아직 못 한 건 내 준비표에 링크와 함께 모아 드려요.',[
 {k:'tk',l:'항공권은요?',t:'one',o:['예약했어요','아직이에요']},
 {note:s=>s.tk==='아직이에요'?'타고 싶은 시간을 대충 넣어도 돼요. 나중에 표를 사면 고치세요.':'모두 그 나라 현지 시간이에요. 항공권에 적힌 그대로 넣으세요.'},
 {two:[{k:'f1',l:'가는 편, 한국 출발',t:'time'},{k:'f1a',l:'현지 도착',t:'time'}]},
 {two:[{k:'f2',l:'오는 편, 현지 출발',t:'time'},{k:'f2a',l:'한국 도착',t:'time'}]},
 {note:()=>'<span id="est"></span>'},
 {two:[{k:'no1',l:'가는 편 이름',t:'text',p:'예: KE787'},{k:'no2',l:'오는 편 이름',t:'text',p:'예: KE788'}],if:s=>s.tk==='예약했어요'},
 {k:'tkw',l:'어떤 항공권이 좋아요?',t:'many',o:['무조건 싼 표','직항만','아침 출발','오후 출발','늦게 돌아오기','마일리지 항공사','좌석 넓은 게 중요'],if:s=>s.tk==='아직이에요'},
 {k:'ht',l:'숙소는요?',t:'one',o:['예약했어요','아직이에요']},
 {k:'hn',l:'숙소 이름',t:'text',p:'예: 하카타역 근처 호텔',if:s=>s.ht==='예약했어요'},
 {k:'act',l:'입장권이나 투어는요?',t:'one',o:['예약했어요','아직이에요','안 할래요']},
 {k:'nt',l:'유심이나 eSIM은요?',t:'one',o:['준비했어요','아직이에요'],if:s=>s.net!=='로밍'},
 {k:'mny',l:'환전과 카드는요?',t:'one',o:['준비했어요','아직이에요']}]]];
const EX0={who:'parent',n:3,age:['40대','70대 이상'],parent:['오래 못 걸으세요','낮잠·휴식 필요','효도 사진 남기기'],home:'수원 영통',from:'ICN',to:'fukuoka',d1:'2027-03-11',d2:'2027-03-13',tk:'예약했어요',f1:'09:30',f1a:'11:00',f2:'16:00',f2a:'17:30',exp:'몇 번 가 봤어요',pass:'2027-08-20',lang:['영어 조금'],walk:'1~2시간',sp:['매일 먹는 약'],spt:'어머니 무릎이 안 좋아서 계단은 피하고 싶어요.',like:['맛집','온천·스파','자연·바다'],no:['줄 서기','새벽 기상'],pace:'느긋하게 하루 1~2곳',stay:['역 가까운 곳','온천 숙소'],bud:'90',diet:['고기파','면·국물파'],alg:['새우·게'],hate:['날생선'],eat:['유명 맛집은 예약'],go:'공항버스',gom:90,back:'공항버스',loc:'가장 편한 방법',air:['휠체어 도움'],cash:'은행 앱에서 미리',card:['트래블카드','신용카드'],net:'eSIM',ins:'들 예정',bag:'기내용과 부치는 짐',kg:'15',item:['보조배터리','우산'],ht:'아직이에요',act:'아직이에요',nt:'아직이에요',mny:'준비했어요',buy:['과자','약'],wash:'안 할래요'};
// 예시 날짜는 늘 두 달쯤 뒤로 맞춰요
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const EX=()=>({...structuredClone(EX0),d1:iso(60),d2:iso(62),pass:iso(200)});
let S={},step=0,last=0,ex=false,tick={},kind='ai',sure=false,rs=0,pre={},bk=null,ok=false;
const flat=q=>q.filter(f=>!f.note).flatMap(f=>f.two?f.two.map(x=>({...x,if:f.if})):[f]),dst=()=>DE.find(d=>d.id===S.to),cty=()=>dst()&&CO[dst().c],toN=()=>S.to==='etc'?(S.toEtc||'목적지'):(dst()?.n||'목적지');
const has=(k,v)=>(S[k]||[]).includes(v),L=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},DW='일월화수목금토',fd=s=>{if(!s)return'';const d=L(s);return`${d.getMonth()+1}월 ${d.getDate()}일(${DW[d.getDay()]})`};
const lenD=()=>+(/(\d)일/.exec(S.len||'')||[])[1]||0,red=()=>TC.RED[S.to]||0,nl=n=>`${n>red()?n-red():n}박 ${n+1}일`,nights=()=>S.d1&&S.d2?Math.round((L(S.d2)-L(S.d1))/864e5):null;
const tm=(t,m)=>{if(!t)return null;let[a,b]=t.split(':').map(Number),x=a*60+b+m,p='';if(x<0){x+=1440;p='전날 '}else if(x>=1440){x-=1440;p='다음 날 '}return p+String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
// 도착 시간을 비워 두면 비행 시간과 시차로 어림해요
const fly=()=>{const d=dst();if(!d)return null;const[h,m]=d.fly.split(':').map(Number);return h*60+m},tz=()=>+((cty()?.tz.match(/(\d)시간 느/)||[0,0])[1])*60;
const a1=()=>S.f1a||(S.f1&&fly()!==null?tm(S.f1,fly()-tz()):null),a2=()=>S.f2a||(S.f2&&fly()!==null?tm(S.f2,fly()+tz()):null);
const leave=()=>S.f1?tm(S.f1,-180-(S.gom??90)):null;
const estT=()=>{const x=[];if(S.f1&&!S.f1a&&a1())x.push(`현지 도착은 ${a1()}쯤`);if(S.f2&&!S.f2a&&a2())x.push(`한국 도착은 ${a2()}쯤`);return(x.length?`비워 둔 ${x.join(', ')}으로 계산해요. `:'')+(leave()?`집에서는 <b>${leave()}</b>에 나가면 돼요.`:'')};
// 고른 내용은 그대로 저장하고, 취향·음식은 따로 기억했다가 다음 여행의 기본값으로 넣어요. 예시 값은 기억하지 않아요
const TS=['취향','음식'],TK=Q.filter(q=>TS.includes(q[0])).flatMap(q=>flat(q[2])).map(f=>f.k).filter(k=>!['bud','must'].includes(k)),on=v=>Array.isArray(v)?v.length>0:v!=null&&v!=='',
 taste=()=>Object.fromEntries(TK.filter(k=>on(S[k])).map(k=>[k,S[k]])),begun=()=>Object.keys(S).some(k=>k!=='b'&&on(S[k])&&(!TK.includes(k)||!Object.keys(pre).length));
const save=()=>{TC.store.set('tc_plan',{S,ex,tick,pre,at:step,bk:rs===2?bk:null});if(!ex&&TK.some(k=>k in S))TC.store.set('tc_taste',taste());ok=TC.store.get('tc_plan',null)?.at===step;$('sv').hidden=!ok||ex||!begun()};
const fresh=()=>{S=TC.store.get('tc_taste',null)||{};S={...S};pre={};TS.forEach(n=>{if(flat(Q.find(q=>q[0]===n)[2]).some(f=>TK.includes(f.k)&&on(S[f.k])))pre[n]=1});ex=false;tick={};step=last=0};
const far=()=>Q.reduce((m,q,i)=>flat(q[2]).some(f=>on(S[f.k]))?i:m,0);
// 지난번 여행 이어서 하기(1), 새로 시작한 뒤 되돌리기(2)
const rsH=()=>{const h=$('rs');h.hidden=!rs;h.innerHTML=rs===1?`<b>지난번에 고르던 여행이 있어요</b><p>${[S.who&&W[S.who],S.to&&S.to!=='etc'&&toN()].filter(Boolean).map(E).join(', ')}${far()?(S.who||(S.to&&S.to!=='etc')?', ':'')+Q[far()][0]+'까지 골랐어요.':' 가는 여행이에요.'}</p><div><button type="button" id="rgo">이어서 하기</button><button type="button" id="rnew">새로 시작</button></div>`:rs===2?`<b>새 여행을 시작했어요</b><p>${Object.keys(pre).length?'지난번에 고른 취향은 넣어 뒀어요.':S.who||S.to?'방금 고른 조건으로 열었어요.':'처음부터 골라 주세요.'}</p><div><button type="button" id="rback">지난 여행으로 되돌리기</button></div>`:''};
// 취향 카드: 지난번 값을 그대로 쓸지 고르기
const preH=q=>{const o=flat(q[2]).filter(f=>TK.includes(f.k)&&on(S[f.k]));return`<p class="pz-lead">지난번에 고른 ${q[0]}을 넣어 뒀어요.</p><div class="tst"><b>내 ${q[0]}</b>${o.map(f=>`<p>${f.l}</p><ul>${[].concat(S[f.k]).map(v=>`<li>${E((f.o||[]).map(x=>[].concat(x)).find(x=>x[0]===v)?.at(-1)??v)}</li>`).join('')}</ul>`).join('')}<div><button type="button" class="btn" id="tk1">그대로 쓰기</button><button type="button" class="btn-ghost" id="tk2">바꾸기</button></div></div>`+q[2].filter(f=>f.k&&!TK.includes(f.k)&&(!f.if||f.if(S))).map(fld).join('')};
// 폰의 뒤로 가기를 누르면 사이트를 나가지 않고 이전 단계로
const go=n=>{if(n===step)return;step=n;history.pushState({s:n},'')};
function pass(){document.querySelector('.pl-pass').hidden=!(S.to&&S.d1&&S.from);$('pf').textContent=S.from||'···';$('pfn').textContent=(AP.find(a=>a[0]===S.from)||['','출발지'])[1];$('pt').textContent=S.to==='etc'?'✈':dst()?.code||'···';$('ptn').textContent=toN();const n=nights();$('pd').textContent=n>=0&&n!==null?`${fd(S.d1)}, ${nl(n)}`:S.len?S.len+', 날짜는 아직':'아직 안 정함';$('pw').textContent=(W[S.who]||'아직')+(S.who&&S.who!=='solo'?` ${S.n??2}명`:'');$('pb').textContent=S.bag||'아직';$('pl_').textContent=leave()||'비행기 시간 필요'}
const fld=f=>{if(f.note)return`<p class="pz-lead" style="margin-top:14px">${f.note(S)}</p>`;if(f.two)return`<div class="two">${f.two.map(fld).join('')}</div>`;const v=S[f.k],h=f.h?`<p class="h">${f.h}</p>`:'',o=(f.o||[]).map(x=>Array.isArray(x)?x:[x,x]);
 if(f.t==='one'||f.t==='many')return`<fieldset class="f"><legend>${f.l}</legend><div class="ch">${o.map(([a,b])=>`<button type="button" data-k="${f.k}" data-t="${f.t}" data-v="${a}" aria-pressed="${f.t==='one'?v===a:(v||[]).includes(a)}">${b}</button>`).join('')}</div>${h}</fieldset>`;
 if(f.t==='num')return`<div class="f"><label>${f.l}</label><div class="pz-st"><button type="button" data-n="${f.k}" data-d="-1" aria-label="줄이기">−</button><output>${v??f.d}</output><button type="button" data-n="${f.k}" data-d="1" aria-label="늘리기">+</button></div>${h}</div>`;
 const at=`id="q-${f.k}" data-i="${f.k}"`;return`<div class="f"><label for="q-${f.k}">${f.l}</label>${f.t==='sel'?`<select ${at}><option value="">고르세요</option>${o.map(([a,b])=>`<option value="${a}"${v===a?' selected':''}>${b}</option>`).join('')}</select>`:f.t==='area'?`<textarea ${at} placeholder="${f.p||''}">${E(v)}</textarea>`:`<input ${at} type="${f.t}" ${f.num?'inputmode="numeric"':''} placeholder="${f.p||''}" value="${E(v)}">`}${h}</div>`};
const ops=(L,v)=>L.map(([a,b])=>`<option value="${a}"${String(a)===String(v)?' selected':''}>${b}</option>`).join('');
const nn=()=>{const n=nights();return n!==null&&n>red()?n-red():+(/^(\d+)박/.exec(S.len||'')||[])[1]||''};
const P4=[1,2,3,4];
const quick=()=>{const v=nn(),w=S.who==='solo'?1:S.who==='kid'&&(S.n??3)===3?'kid':S.n||'',pw=w===''?'':String(w),po=moreP||(pw!==''&&!P4.map(String).includes(pw)),pb=(a,b)=>`<button type="button" data-p="${a}" aria-pressed="${pw===String(a)}">${b}</button>`,pt=P4.map(x=>pb(x,x+'명')).join(''),px=[5,6,7,8].map(x=>pb(x,x+'명')).join('')+pb('kid','어른 2명, 아이 1명')+(typeof w==='number'&&w>8?pb(w,w+'명'):'');
 return`<div class="qk"><label class="qk-city">어디로<select data-q="to">${ops([['','고르세요'],...DE.map(d=>[d.id,d.n]),...(S.to==='etc'?[['etc',E(toN())]]:[])],S.to||'')}</select></label><div class="qk-people"><span class="qk-l" id="qk-pl">몇 명</span><div class="qk-pg" role="group" aria-labelledby="qk-pl">${pt}<button type="button" class="qk-md" data-pm="1" aria-expanded="${po}" aria-controls="qk-px">${po?'접기 ▴':'더 선택 ▾'}</button></div><div class="qk-px" id="qk-px"${po?'':' hidden'}>${px}</div><select data-q="p" aria-label="몇 명" hidden>${ops([['','고르세요'],...TC.WHO,...(typeof w==='number'&&w>8?[[w,w+'명']]:[])],w)}</select></div><label class="qk-date">가는 날<input type="date" data-q="d1" value="${S.d1||''}"></label><label class="qk-days">며칠<select data-q="n">${ops([['','고르세요'],...[1,2,3,4,5,6,7,8,9,10].map(n=>[n,`${n}박 ${n+1+red()}일`]),...(v>10?[[v,nl(v+red())]]:[])],v)}</select></label></div><button type="button" class="sw-b" data-s="${ex?0:last}">비행기 시간, 음식, 건강까지 맞추기</button>`};
function draw(){pass();rsH();$('ex').hidden=!(ex||(!step&&!Object.keys(S).length));$('ex').innerHTML=ex?'<span>예시로 채워 둔 값이에요.</span><button type="button" id="clear">비우고 내 여행 넣기</button>':'<span>어떻게 나오는지 먼저 볼까요?</span><button type="button" id="demo">예시로 채우기</button>';const end=step===Q.length;if(!end)last=step;$('sw').innerHTML=end?quick():`<button type="button" class="sw-b" data-s="${Q.length}">← 준비물로 돌아가기</button>`;$('nav').hidden=end;$('nav').innerHTML=Q.map(q=>q[0]).map((t,i)=>`<button type="button" data-s="${i}"${i===step?' aria-current="step"':''}>${t}</button>`).join('');$('res').hidden=!end;$('form').hidden=end;
 if(end)result();else{const q=Q[step];$('form').innerHTML=`<h2>${q[0]}</h2>`+(pre[q[0]]?preH(q):`<p class="pz-lead">${step?q[1]:'아는 것만 고르세요. 준비할 것, 짐, AI에게 줄 일정 글을 준비물 화면에 모아 드려요.'}</p>`+q[2].filter(f=>!f.if||f.if(S)).map(fld).join(''))+`<div class="pz-go">${step?'<button type="button" class="btn-ghost" data-s="'+(step-1)+'">이전</button>':'<span></span>'}<button type="button" class="btn" data-s="${step+1}">${step===Q.length-1?'준비물 보기':'다음'}</button></div>`;est()}save()}
function est(){if($('est'))$('est').innerHTML=estT()}
function alerts(){const a=[],n=nights(),add=(b,t)=>a.push([b,t]);
 if(n!==null&&n<0)add('날짜 확인','오는 날이 가는 날보다 빨라요.');
 if(S.pass&&S.d2){const x=L(S.d2);x.setMonth(x.getMonth()+6);if(L(S.pass)<L(S.d2))add('여권 만료','여행 중에 여권이 끝나요. 새로 발급받아야 해요.');else if(L(S.pass)<x)add('여권 기간',`돌아오는 날부터 6개월이 안 남아요(${S.pass.slice(0,4)}년 ${fd(S.pass)} 만료). 6개월 이상을 요구하는 나라가 많으니 항공사에 확인하거나 미리 바꾸세요.`)}
 if((S.alg||[]).length)add('알레르기',S.alg.join(', ')+'. 식당에서 주문 전에 꼭 말하고, 약도 챙기세요.');
 if(S.bag==='기내용만'||S.bag==='배낭만'){if(has('item','화장품 큰 통'))add('액체 제한','100ml가 넘는 통은 기내에 못 들고 타요. 작은 통에 옮기거나 짐을 부치세요.');if(has('buy','술'))add('술 구매','시내에서 산 술은 짐을 부쳐야 가져올 수 있어요. 기내용만 있다면 공항 면세점에서 사세요.')}
 if(has('item','보조배터리'))add('보조배터리','부치는 짐에 넣으면 안 돼요. 2027년 1월 1일 탑승분부터 한 개에 100Wh(약 27,000mAh) 이하만, 한 사람이 2개까지 들고 타고, 기내에서 충전하거나 선반에 올려 두면 안 돼요.');
 if(has('item','전자담배')&&['thailand','singapore','hongkong','taiwan','vietnam'].includes(dst()?.c))add('전자담배','이 나라는 전자담배를 강하게 규제해요. 두고 가는 게 안전해요.');
 if(has('item','드론'))add('드론','나라마다 신고나 허가가 필요해요. 배터리는 들고 타세요.');
 if(has('sp','임신 중'))add('임신 중','주수에 따라 진단서를 요구하는 항공사가 있어요. 의사와 항공사에 먼저 물어보세요.');
 if(has('sp','문신 있음')&&(has('like','온천·스파')||has('stay','대욕장'))&&dst()?.c==='japan')add('온천과 문신','일본 온천은 문신이 있으면 못 들어가는 곳이 많아요. 가족탕이나 객실 온천을 고르세요.');
 if(has('parent','휠체어 필요')||has('air','휠체어 도움'))add('휠체어','항공사에 미리 신청하세요. 늦어도 출발 2~3일 전에는 전화하는 게 좋아요.');
 if(S.ins==='안 들래요')add('여행자 보험','해외 병원비는 비싸요. 짧은 여행이라도 다시 생각해 보세요.');
 if(S.f2&&/^다음|^2[23]/.test(a2()||'')&&a2()>='22:30'&&/버스|전철/.test(S.back||''))add('늦은 도착','짐을 찾고 나오면 버스나 전철이 끊길 수 있어요. 막차를 확인하세요.');return a}
function trip(){const r=[],o=[],g=S.gom??90;if(S.f1){r.push(['전날','온라인 체크인','좌석을 고르고 모바일 탑승권을 저장해요. 터미널도 확인하세요.']);r.push([tm(S.f1,-180-g),'집에서 출발',`${S.home?S.home+'에서 ':''}${S.go||'공항까지'} 약 ${g}분. ${({'자가용':'장기 주차장을 미리 예약하고, 주차 자리 찾는 시간 20~30분을 더 잡으세요.','공항버스':'첫차 시간과 예약제인지 확인하세요.','전철·기차':'첫차 시간을 확인하고, 이른 비행기면 다른 방법도 생각해 두세요.','택시':'전날 밤에 호출 예약을 해 두세요.'})[S.go]||''}`]);r.push([tm(S.f1,-180),((AP.find(a=>a[0]===S.from)||[])[1]||'한국')+' 공항 도착',(/부치는/.test(S.bag||'')?'짐을 부치고 ':'바로 ')+'보안 검색으로 가요.'+((S.air||[]).length?' 할 일: '+S.air.join(', ')+'.':'')]);r.push([tm(S.f1,-40),'탑승구 도착','면세점 구경은 여기까지예요.']);r.push([S.f1,'출발',S.no1||'']);if(a1())r.push([a1(),toN()+' 도착'+(S.f1a?'':' (예상)'),'입국 심사와 짐 찾기에 1시간쯤 잡으세요. '+(S.loc?'숙소까지: '+S.loc+'.':'')])}
 if(S.f2){o.push([tm(S.f2,-180),'현지 공항 도착',dst()?.c==='japan'?'면세 환급을 받을 물건은 짐을 부치기 전에 세관 확인부터 해요.':'짐을 부치고 보안 검색으로 가요.']);o.push([S.f2,'출발',S.no2||'']);if(a2()){o.push([a2(),'한국 도착'+(S.f2a?'':' (예상)'),'과일과 육포, 소시지 같은 고기 제품은 신고 없이 가져오면 안 돼요.']);o.push([/^다음/.test(a2())?'다음 날 '+tm(a2().slice(-5),60+g):tm(a2(),60+g),'집 도착 예상',`${S.back||'이동'} 약 ${g}분 기준이에요.`])}}return[r,o]}
const MY='내가 추가한 것';
function pack(){const n=nights(),days=n>0?n+1:lenD()||3,co=!/부치는/.test(S.bag||''),c=cty(),k=dst()?.c,A=[],g=(t,...x)=>A.push([t,x.filter(Boolean)]),m=S.d1?L(S.d1).getMonth()+1:0,sea=['vietnam','thailand','philippines','indonesia','malaysia','singapore'].includes(k),cold=has('sp','추위 약함')||(!sea&&k&&k!=='hongkong'&&!['miyakojima','ishigaki'].includes(S.to)&&[12,1,2].includes(m)),hot=has('sp','더위 약함')||sea||(k&&[6,7,8,9].includes(m)),sn=S.to==='sapporo'&&[12,1,2,3].includes(m),water=has('item','수영복')||has('like','휴양')||has('like','자연·바다')&&(sea||['miyakojima','ishigaki'].includes(S.to))||has('kid','물놀이');
 g('들고 탈 가방',['여권, 카드, 현금','카드는 두 장 이상을 나눠서'],['예약 확인서 캡처','항공권, 숙소, 보험. 인터넷이 없어도 보이게'],['휴대폰과 충전 케이블','','충전 케이블'],['보조배터리','개당 100Wh 이하 2개까지, 꼭 들고 타기','보조배터리'],has('sp','매일 먹는 약')&&['매일 먹는 약','이틀 치 더, 약 이름 메모도'],(S.alg||[]).length&&['알레르기 약','의사와 상의해서 준비'],has('sp','멀미')&&['멀미약',''],['볼펜','종이 신고서를 쓸 때','볼펜'],['이어폰','','이어폰'],...['노트북','카메라'].filter(x=>has('item',x)).map(x=>[x,'']),S.who==='kid'&&['간식, 장난감, 기저귀','기내에서 쓸 만큼']);
 g('옷과 신발',[`속옷과 양말 ${S.wash==='안 할래요'||!S.wash?days:Math.ceil(days/2)+1}벌`,S.wash==='중간에 한 번'?'빨래 한 번 기준':''],['갈아입을 옷과 잠옷',''],[cold?'두꺼운 겉옷':'얇은 겉옷',cold?'':'기내와 실내가 추울 수 있어요'],['편한 신발','새 신발은 피하기'],['thailand','indonesia'].includes(k)&&['긴바지나 얇은 숄','사원은 어깨와 무릎을 가려야 해요'],water&&['수영복','','수영복'],S.who==='love'&&['잘 어울리는 옷 한 벌','사진과 저녁 식사용'],hot&&['모자, 선글라스','','모자와 선글라스']);
 g('세면과 건강',['칫솔, 치약, 세면도구','숙소에 없는 곳이 있어요','세면도구'],['화장품과 소분 용기',co?'100ml 이하 통에 담아 1L 지퍼백 하나에':'큰 통은 부치는 짐에','소분 용기'],has('item','면도기')&&['면도기','','면도기'],['안경, 렌즈','쓰는 사람만'],['생리용품','필요한 사람만'],['상비약','감기약, 소화제, 지사제, 밴드'],['자외선 차단제',co?'100ml 이하로':'','자외선 차단제'],['물티슈, 휴지, 마스크','','일회용품'],sea&&['모기 기피제',co?'100ml 이하로':'','모기 기피제']);
 g('전기와 충전',['여행용 어댑터',c?c.plug:'나라에 맞는 모양을 확인','여행용 어댑터'],['멀티 충전기','콘센트가 모자랄 때 하나로 여러 대','멀티 충전기'],has('item','고데기')&&['고데기','전압을 확인하세요','고데기']);
 g('캐리어와 유용한 물건',S.bag!=='배낭만'&&['캐리어','바퀴와 잠금장치를 미리 확인','캐리어'],['압축팩','옷 부피가 줄어요','압축팩'],!co&&['캐리어 손저울','무게 초과 요금을 막아요','손저울'],!co&&['TSA 자물쇠와 이름표','비슷한 캐리어와 헷갈리지 않게','자물쇠'],['접는 보조 가방','돌아올 때 짐이 늘어요','보조 가방'],['지퍼백, 비닐봉지','젖은 옷이나 남은 간식','지퍼백'],['접는 우산','','우산'],['목베개','','목베개'],['안대와 귀마개','비행기와 낯선 방에서','안대와 귀마개'],['접이식 슬리퍼','기내와 숙소에서','슬리퍼'],S.who==='parent'&&['압박 양말','다리가 잘 붓는 분께. 혈관 질환이 있으면 의사에게 먼저','압박 양말'],S.who==='parent'&&has('parent','오래 못 걸으세요')&&['가벼운 접이식 의자','줄 설 때 잠깐 앉기','접이식 의자'],k==='japan'&&['동전 지갑','동전이 금방 쌓여요','동전 지갑'],water&&['휴대폰 방수팩','','방수팩'],['vietnam','philippines','indonesia','thailand'].includes(k)&&['샤워기 필터','숙소 물이 걱정될 때','샤워기 필터'],hot&&['휴대용 선풍기','배터리가 있어 들고 타기','휴대용 선풍기'],cold&&['핫팩','','핫팩'],sn&&['신발 미끄럼 방지 덧신','눈길과 빙판길에서','미끄럼 방지 덧신'],(S.who==='solo'||S.who==='love'||has('friend','인생샷'))&&['휴대폰 미니 삼각대','','삼각대'],S.wash&&S.wash!=='안 할래요'&&['여행용 세제','','여행용 세제'],has('item','유모차')&&['유모차','탑승구에서 맡길 수 있는지 항공사에 확인']);A.push([MY,(S.my||[]).map(x=>[x,''])]);return A}
const ALG={japan:['アレルギーがあります。食べられないもの: ',{'새우·게':'エビ・カニ','조개':'貝類','생선':'魚','달걀':'卵','우유':'牛乳','밀':'小麦','땅콩·견과':'ピーナッツ・ナッツ類','메밀':'そば','콩':'大豆'}],taiwan:['我對以下食物過敏: ',{'새우·게':'蝦、螃蟹','조개':'貝類','생선':'魚','달걀':'雞蛋','우유':'牛奶','밀':'小麥','땅콩·견과':'花生、堅果','메밀':'蕎麥','콩':'大豆'}]};ALG.hongkong=ALG.taiwan;ALG.china=['我对以下食物过敏: ',{'새우·게':'虾、螃蟹','조개':'贝类','생선':'鱼','달걀':'鸡蛋','우유':'牛奶','밀':'小麦','땅콩·견과':'花生、坚果','메밀':'荞麦','콩':'大豆'}];const AEN=['I am allergic to: ',{'새우·게':'shrimp, crab','조개':'shellfish','생선':'fish','달걀':'eggs','우유':'milk','밀':'wheat','땅콩·견과':'peanuts, nuts','메밀':'buckwheat','콩':'soy'}];
const sum=()=>Q.map(q=>{const r=flat(q[2]).filter(f=>f.k!=='pass'&&(!f.if||f.if(S))).map(f=>{let v=S[f.k]??(f.t==='num'?f.d:null);if(v==null||v===''||v.length===0)return'';if(f.k==='who')v=W[v];if(f.k==='to')v=toN()+(cty()?', '+cty().n:'');if(f.k==='from')v=(AP.find(a=>a[0]===v)||[v,v])[1];return`- ${f.l}: ${Array.isArray(v)?v.join(', '):v}`}).filter(Boolean);if(q[0]==='어디로'&&S.len&&nights()===null)r.push('- 기간: '+S.len);return r.length?`[${q[0]}]\n`+r.join('\n'):''}).filter(Boolean).join('\n\n');

// 정리된 글 두 가지: AI에 붙여 넣을 글, 일행에게 보낼 글
const head=()=>{const n=nights();return`${toN()}${n!==null&&n>=0?` ${nl(n)}`:S.len?' '+S.len:''}`};
const aiText=()=>`너는 한국인 여행자를 위한 여행 설계사야. 아래 조건을 하나도 빠뜨리지 말고 날짜별 일정을 짜 줘.

${sum()}${S.f1&&!S.f1a&&a1()?`\n- 계산한 현지 도착: ${a1()}`:''}${S.f2?`\n- 현지 공항에 도착할 시간: ${tm(S.f2,-180)}`:''}

[지켜 줄 것]
- 첫날은 현지 도착 뒤부터, 마지막 날은 비행기 출발 3시간 전에 공항에 도착하도록 짜 줘.
- 여행 속도, 걸을 수 있는 정도, 하기 싫은 것을 지키고, 가까운 곳끼리 묶어 줘.
- 알레르기와 가리는 음식이 주재료인 식당은 넣지 마.
- 식사까지 넣어서 하루 4~7개로, 시간, 장소, 이 사람들에게 맞는 이유, 다음 장소까지 이동 방법을 적어 줘.
- 날마다 힘들 때 줄이는 방법과 비 올 때 대안도 적어 줘.
- 문을 닫은 곳이 없도록 영업시간, 쉬는 날, 요금을 웹에서 확인하고, 확인 못 한 것은 "확인 필요"라고 적어 줘. 지어내지 마.
- 마지막에 먼저 예약할 것을 시기와 함께 정리해 줘.
- 쉬운 한국어로 짧게 써 줘.`;
const txt=()=>kind==='ai'?aiText():allText();
// 제휴 링크가 있으면 그걸, 없으면 그냥 그 가게 화면을 열어요 (assets/config.js 의 partners)
const PT=(window.SITE&&SITE.partners)||{},hs=u=>/^https:\/\//.test(u||''),lk=(k,l,u)=>hs(PT[k])?{l,u:PT[k],a:1}:{l,u,a:0};
const enc=encodeURIComponent,d6=x=>x.slice(2).replace(/-/g,'');
const flightL=()=>[lk('skyscanner','스카이스캐너',S.from&&dst()&&nights()>=0&&nights()!==null?`https://www.skyscanner.co.kr/transport/flights/${S.from.toLowerCase()}/${dst().code.toLowerCase()}/${d6(S.d1)}/${d6(S.d2)}/`:'https://www.skyscanner.co.kr/'),lk('tripcomFlight','트립닷컴','https://kr.trip.com/flights/')];
const hotelL=()=>[lk('agoda','아고다','https://www.agoda.com/ko-kr/'),lk('tripcomHotel','트립닷컴','https://kr.trip.com/hotels/')];
const klookQ=q=>`https://www.klook.com/ko/search/result/?query=${enc(q)}&aid=${AID}`;
const netL=()=>[{l:'클룩 eSIM',u:dst()?.c==='japan'&&hs(window.SITE?.affiliate?.esim?.url)?SITE.affiliate.esim.url:klookQ((cty()?.n||'해외')+' eSIM'),a:1},lk('maaltalk','말톡','https://store.maaltalk.com/')];
const actL=()=>{const n=S.to==='etc'?S.toEtc:dst()?.n;return[{l:'클룩',u:dst()?.k||(n?klookQ(n):`https://www.klook.com/ko/?aid=${AID}`),a:1},lk('kkday','KKday',n?'https://www.kkday.com/ko/product/productlist?keyword='+enc(n):'https://www.kkday.com/ko')]};
const shopU=x=>{const u=PT.coupang&&PT.coupang[x];return hs(u)?{u,a:1}:{u:'https://www.coupang.com/np/search?q='+enc(SHOP[x]),a:0}};
const ENT={japan:['Visit Japan Web','https://www.vjw.digital.go.jp/'],thailand:['TDAC 입국카드','https://tdac.immigration.go.th'],indonesia:['All Indonesia 입국 신고','https://allindonesia.imigrasi.go.id/']};
// 준비판: 끝난 것과 아직인 것
function board(){const c=cty(),n=nights(),half=S.pass&&S.d2?(()=>{const x=L(S.d2);x.setMonth(x.getMonth()+6);return L(S.pass)>=x})():false,when=n>=0&&n!==null?`${fd(S.d1)} ~ ${fd(S.d2)}`:'날짜를 정하면 바로 찾을 수 있어요',R=[];
 const add=(k,n,done,yes,no,l=[])=>{const v=S.b?.[k]??!!done;R.push({k,n,done:v,d:v?yes:no,l:v?[]:l})};
 add('tk','항공권',S.tk==='예약했어요',[S.f1&&`가는 편 ${S.f1}`,S.f2&&`오는 편 ${S.f2}`].filter(Boolean).join(', ')||'예약 완료',when,flightL());
 add('ht','숙소',S.ht==='예약했어요',S.hn||'예약 완료',(S.stay||[]).slice(0,3).join(', ')||'역이나 정류장 가까운 곳이 편해요',hotelL());
 if(S.net==='로밍')add('nt','인터넷',true,'로밍 쓰기. 통신사 앱에서 신청하세요','통신사 앱에서 신청하세요');else add('nt','인터넷',S.nt==='준비했어요',S.net&&S.net!=='아직 몰라요'?S.net:'준비 완료','eSIM이면 내 휴대폰이 되는지 먼저 확인하세요',netL());
 if(S.act!=='안 할래요')add('act','입장권·투어',S.act==='예약했어요','예약 완료','인기 있는 곳은 미리 사야 해요',actL());
 add('mny','환전·카드',S.mny==='준비했어요',(S.card||[]).join(', ')||'준비 완료',S.cash||'은행 앱에서 미리 바꾸면 우대를 받아요',[{l:'오늘 환율 보기',u:'exchange',i:1}]);
 add('pp','여권',half,'기간 넉넉함',S.pass?(alerts().find(x=>/^여권/.test(x[0]))||[0,'남은 기간을 확인하세요'])[1]:'돌아오는 날부터 6개월 넘게 남았는지 보세요');
 if(c)add('ent','입국 준비',false,'확인 완료',c.entry,ENT[dst().c]?[{l:ENT[dst().c][0],u:ENT[dst().c][1]}]:[]);
 if(S.ins!=='안 들래요')add('ins','여행자 보험',S.ins==='들었어요','가입 완료','출발 전에 들어야 해요');
 return R}
const LN=l=>`<a href="${E(l.u)}"${l.i?'':` target="_blank" rel="${l.a?'sponsored ':''}noopener"`}>${E(l.l)}${l.a?'<i>제휴</i>':''}</a>`;
let opB=null,onlyNo=false,opG=null,moreP=false;
const dday=()=>{if(!S.d1)return'';const n=Math.round((L(S.d1)-L(TC.iso(new Date())))/864e5);return n>0?`떠나기 ${n}일 전`:n===0?'오늘 떠나요':''};
const allN=()=>{const R=board(),[n,k]=pkN();return[R.length+n,R.filter(x=>x.done).length+k]};
const topH=()=>{const[n,k]=allN(),d=dday();return`<div class="pt"><b>${n}개 중 ${k}개 끝</b>${d?`<span>${d}</span>`:''}</div><div class="pbr" role="img" aria-label="${n}개 중 ${k}개 끝"><span style="width:${Math.round(k/n*100)}%"></span></div>`};
const boardH=()=>{const R=board(),k=R.filter(x=>x.done).length,o=opB===null?(R.find(x=>!x.done&&x.l.length)||{}).k:opB;return`<h3 class="bh" id="g1">먼저 할 일<small>${k}/${R.length}</small></h3>
 <ul class="bd b2">${R.map(x=>`<li class="${x.done?'ok':''}"><button type="button" class="ck" data-b="${x.k}" data-on="${x.done?1:''}" aria-pressed="${!!x.done}" aria-label="${x.n} 끝냈어요"><span class="mk" aria-hidden="true"></span></button><div><b>${x.n}</b><p>${E(x.d)}</p></div>${x.l.length?`<button type="button" class="op" data-op="${x.k}" aria-expanded="${o===x.k}">${o===x.k?'닫기':x.k==='ent'||x.k==='mny'?'열기':'찾기'}</button>`:''}${x.l.length&&o===x.k?`<div class="lk">${x.l.map(LN).join('')}</div>`:''}</li>`).join('')}</ul>
 ${R.some(x=>x.l.some(y=>y.a))?`<p class="ds"><i>제휴</i> 표시 링크로 예약하면 여행계산소가 수수료를 받아요. 여러분이 내는 가격은 같아요.</p>`:''}`};
const courseH=()=>{const d=dst(),n=nights(),L=d?d.p:[],same=n>0&&L.includes(n+1);return`<a class="crs" href="${d?`guide/${d.id}`:'courses'}"><span><b>${d?`${E(d.n)} 추천 코스`:'해외 코스 모음'}</b><small>${d?`${L.map(x=>nl(x-1)).join(', ')}. ${same?'내 여행과 같은 날수가 있어요.':'날마다 갈 곳과 지도가 있어요.'}`:'도시 21곳의 날짜별 코스와 지도를 볼 수 있어요.'}</small></span><i>코스와 지도 보기</i></a>`};
const allText=()=>{const[go,bk]=trip(),R=board(),c=cty(),o=[`✈️ ${head()}${S.who?`, ${W[S.who]}`:''}`],n=nights();if(n!==null&&n>=0)o.push(`${fd(S.d1)} ~ ${fd(S.d2)}`);
 const tl=(h,x)=>x.length&&o.push(`\n[${h}]`,...x.map(y=>`${y[0]?y[0]+' ':''}${y[1]}`));tl('가는 날',go);tl('오는 날',bk);if(go.length||bk.length)o.push('');
 const y=R.filter(x=>x.done),z=R.filter(x=>!x.done);if(z.length)o.push('[아직 준비할 것]',...z.map(x=>`□ ${x.n}: ${x.d}`));if(y.length)o.push('\n[끝난 것]',...y.map(x=>`✓ ${x.n}: ${x.d}`));
 const med=y=>!/^매일 먹는 약|^알레르기 약/.test(y[0]),pk=pack().map(([t,x])=>[t,x.filter(med)]),no=pk.map(([t,x])=>[t,x.filter(y=>!tick[y[0]])]).filter(x=>x[1].length),ok=pk.flatMap(x=>x[1]).filter(y=>tick[y[0]]);if(no.length)o.push('\n[챙길 짐]',...no.map(([t,x])=>`${t}: ${x.map(y=>y[0]).join(' / ')}`));if(ok.length)o.push('\n[챙긴 짐]',ok.map(y=>y[0]).join(' / '));if(c)o.push(`\n[${c.n} 긴급 전화]\n${c.sos.map(x=>x.join(' ')).join(', ')}, 영사안전콜센터 +82-2-3210-0404`);o.push('\n여행계산소에서 만들었어요: https://tripcalc.kr/plan');return o.join('\n')};
function drawText(){$('kd').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kind===kind));$('out').value=txt();$('txh').textContent=kind==='ai'?'AI에게 일정 맡기기':'일행에게 보내기';$('kdh').textContent=kind==='ai'?'복사해서 쓰던 AI에 붙여 넣으면 취향, 음식, 비행기 시간까지 맞춘 일정을 짜 줘요. 빼고 싶은 내용은 여기서 지우세요.':'공항 가는 시간, 준비 상태, 짐이 들어 있어요. 약, 알레르기, 예산은 넣지 않았어요.';$('go').hidden=kind!=='ai';$('cm').textContent=''}
const pkN=()=>{const x=pack().flatMap(y=>y[1]);return[x.length,x.filter(y=>tick[y[0]]).length]},pkS=()=>{const[n,k]=pkN();return`(나머지 ${n}개 · ${k}개 챙김)`},updPk=()=>{const e=$('pks');if(e)e.textContent=pkS()},cnt=()=>{const[n,k]=pkN();return k===n?`${n}개 모두 챙겼어요`:k?`${n}개 중 ${k}개 챙김, ${n-k}개 남음`:`${n}개 중 0개 챙김`},
 gc=x=>`${x.filter(y=>tick[y[0]]).length}/${x.length}`;
const packH=()=>{const cp=Object.values(PT.coupang||{}).some(hs),[n,k]=pkN(),G=pack(),first=G.findIndex(([,x])=>x.some(y=>!tick[y[0]]));if(opG===null)opG=new Set([first<0?0:first]);
 return`<h3 class="bh" id="pkd">짐 싸기<small id="pkc" aria-live="polite">${k}/${n}</small></h3><div class="ch pf"><button type="button" data-only="0" aria-pressed="${!onlyNo}">전체</button><button type="button" data-only="1" aria-pressed="${onlyNo}">안 챙긴 것만</button></div>
 ${G.map(([t,x],i)=>{const y=onlyNo?x.filter(z=>!tick[z[0]]):x,mine=t===MY;return onlyNo&&!y.length&&!mine?'':`<details class="pg" data-g="${i}"${opG.has(i)?' open':''}><summary><b>${t}</b><span id="pg${i}">${gc(x)}</span></summary><ul class="pz-pk">${y.map(([b,s,q])=>{const u=q&&shopU(q);return`<li><label><input type="checkbox" data-c="${E(b)}"${tick[b]?' checked':''}><span>${E(b)}${s?`<small>${E(s)}</small>`:''}</span></label>${mine?`<button type="button" class="by" data-del="${E(b)}" aria-label="${E(b)} 지우기">지우기</button>`:u?`<a class="by" href="${E(u.u)}" target="_blank" rel="${u.a?'sponsored ':''}noopener" aria-label="${E(b)} 쿠팡에서 구하기">구하기</a>`:''}</li>`}).join('')}</ul>${mine?'<form class="my" id="myf"><input id="myi" maxlength="40" aria-label="챙길 것 추가" placeholder="예: 어머니 안약, 드론"><button type="submit" class="btn-ghost">추가</button></form>':''}</details>`}).join('')}
 <p class="ds">"구하기"는 쿠팡에서 찾아요.${cp?' 이 페이지는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.':''}</p>`};
function result(){const a=alerts().filter(x=>!/^여권/.test(x[0])),c=cty(),d=dst(),al=(S.alg||[]).length?(ALG[d?.c]||AEN):null;
 $('res').innerHTML=`<div id="tp">${topH()}</div>
 ${a.length?`<ul class="al">${a.map(([b,t])=>`<li><b>${E(b)}</b> ${E(t)}</li>`).join('')}</ul>`:''}
 <div id="bd">${boardH()}</div>
 <details class="fold pl-x" id="pkbx" open><summary><span class="pl-xs"><b>더 챙기기</b> <small id="pks">${pkS()}</small></span></summary><div id="pkb">${packH()}</div></details>
 ${d&&!ex?`<a class="go-all" href="trip"><span><b>내 여행 계획표</b><small>일정, 경비, 준비물을 표 하나로. 엑셀로도 저장돼요</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg></a>`:''}
 <div class="mo"><h3>더 필요하면</h3>
 <details class="fold"><summary>일정 짜기, 일행에게 보내기</summary><div>${courseH()}
 <section class="tx" aria-labelledby="txh"><h3 id="txh"></h3><div class="ch" id="kd"><button type="button" data-kind="ai">AI에게 줄 글</button><button type="button" data-kind="all">일행에게 보낼 글</button></div><p id="kdh"></p>
 <textarea id="out" aria-label="정리된 글" spellcheck="false"></textarea><div class="tb"><button type="button" class="btn" id="copy">글 복사하기</button>${navigator.share?'<button type="button" class="btn-ghost" id="share">카톡 등으로 보내기</button>':''}</div><p id="cm" aria-live="polite"></p>
 <p id="go">복사한 뒤 열기: <a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a>, <a href="https://gemini.google.com/app" target="_blank" rel="noopener">제미나이</a>, <a href="https://claude.ai/new" target="_blank" rel="noopener">클로드</a></p></section></div></details>
 ${al?`<details class="fold" open><summary>알레르기, 식당에서 보여 주세요</summary><div><p class="nt">${E(al[0]+S.alg.map(x=>al[1][x]).join(', '))}</p></div></details>`:''}
 ${c?`<details class="fold"><summary>${c.n} 돈 쓰는 법</summary><div><ul class="bl">${c.money.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div></details>`:''}
 <details class="fold"><summary>급할 때 전화</summary><div><ul class="bl">${(c?c.sos:[]).map(([b,t])=>`<li>${b}: <a href="tel:${t}"><b>${t}</b></a></li>`).join('')}<li>영사안전콜센터 (24시간): <a href="tel:+82232100404"><b>+82-2-3210-0404</b></a></li></ul></div></details>
 <p class="wp"><button type="button" id="wipe">모두 지우고 새로 시작</button></p></div>`;drawText()}
const wipe=()=>{S={};pre={};rs=0;bk=null;ex=false;tick={};go(0);last=0;TC.store.set('tc_taste',null);draw();top_()},top_=()=>{$('sw').scrollIntoView({block:'start',behavior:'instant'});if(rs)$('pl').scrollIntoView({block:'start',behavior:'instant'});const c=$('nav').querySelector('[aria-current]');if(c)$('nav').scrollLeft=c.offsetLeft-$('nav').clientWidth/2+c.offsetWidth/2};
if($('pl')){
$('pl').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id!=='wipe')sure=false;
 if(b.id==='rgo'){rs=0;draw();top_()}
 else if(b.id==='rnew'){bk={S,tick,pre,step};fresh();rs=2;draw();top_()}
 else if(b.id==='rback'){({S,tick,pre,step}=bk);bk=null;rs=0;draw();top_()}
 else if(b.id==='tk1'){delete pre[Q[step][0]];rs=0;go(step+1);draw();top_()}
 else if(b.id==='tk2'){delete pre[Q[step][0]];rs=0;draw();$('form').querySelector('.ch button')?.focus({preventScroll:true})}
 else if(d.s!==undefined){rs=0;go(+d.s);draw();top_()}
 else if(d.op){const cur=b.getAttribute('aria-expanded')==='true';opB=cur?'':d.op;$('bd').innerHTML=boardH();$('bd').querySelector(`[data-op="${d.op}"]`)?.focus({preventScroll:true})}
 else if(d.only){onlyNo=d.only==='1';if(onlyNo)opG=new Set(pack().map((_,i)=>i));$('pkb').innerHTML=packH();$('pkb').querySelector('[data-only][aria-pressed=true]').focus({preventScroll:true})}
 else if(d.del){S.my=S.my.filter(x=>x!==d.del);delete tick[d.del];save();$('pkb').innerHTML=packH();updPk();$('tp').innerHTML=topH();drawText()}
 else if(d.b){S.b={...S.b,[d.b]:!d.on};save();$('bd').innerHTML=boardH();$('tp').innerHTML=topH();drawText();$('bd').querySelector(`[data-b="${d.b}"]`)?.focus({preventScroll:true})}
 else if(d.pm){const m=$('qk-px');moreP=m.hidden;m.hidden=!moreP;b.setAttribute('aria-expanded',String(moreP));b.textContent=moreP?'접기 ▴':'더 선택 ▾'}
 else if(d.p!==undefined){const q=$('sw').querySelector('[data-q="p"]');if(q){q.value=d.p;q.dispatchEvent(new Event('change',{bubbles:true}));$('sw').querySelector(`[data-p="${d.p}"]`)?.focus({preventScroll:true})}}
 else if(d.k){rs=0;if(S.b)delete S.b[d.k==='pass'?'pp':d.k==='net'?'nt':d.k];if(d.t==='one')S[d.k]=S[d.k]===d.v?null:d.v;else{const a=S[d.k]||[];S[d.k]=a.includes(d.v)?a.filter(x=>x!==d.v):[...a,d.v]}draw();$('form').querySelector(`[data-k="${d.k}"][data-v="${CSS.escape(d.v)}"]`)?.focus({preventScroll:true})}
 else if(d.n){const f=flat(Q.flatMap(q=>q[2])).find(x=>x.k===d.n),s=f.step||1;S[d.n]=Math.min(f.max,Math.max(f.min,(S[d.n]??f.d)+s*d.d));draw();$('form').querySelector(`[data-n="${d.n}"][data-d="${d.d}"]`)?.focus({preventScroll:true})}
 else if(d.j)$(d.j).scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 else if(b.id==='clear'){go(0);fresh();draw();top_()}
 else if(b.id==='demo'){S=EX();ex=true;draw()}
 else if(b.id==='wipe'){if(sure)wipe();else{sure=true;b.textContent='정말 지울까요? 한 번 더 누르세요'}}
 else if(d.kind){kind=d.kind;drawText()}
 else if(b.id==='copy'){const o=$('out'),ok=()=>{$('cm').textContent=kind==='ai'?'복사했어요. 쓰던 AI를 열고 붙여 넣으세요.':'복사했어요. 카톡에 붙여 넣으세요.'};const old=()=>{o.focus();o.select();let y=false;try{y=document.execCommand('copy')}catch{}y?ok():$('cm').textContent='글을 길게 눌러 직접 복사해 주세요.'};navigator.clipboard?navigator.clipboard.writeText(o.value).then(ok,old):old()}
 else if(b.id==='share')navigator.share({text:$('out').value}).catch(()=>{})});
$('pl').addEventListener('toggle',e=>{const g=e.target.dataset?.g;if(g!==undefined&&opG)e.target.open?opG.add(+g):opG.delete(+g)},true);
$('pl').addEventListener('submit',e=>{e.preventDefault();const v=$('myi').value.trim();if(!v)return;if(!pack().some(([,x])=>x.some(y=>y[0]===v)))S.my=[...(S.my||[]),v];save();$('pkb').innerHTML=packH();updPk();$('tp').innerHTML=topH();drawText();$('myi').focus({preventScroll:true})});
/* 위쪽 네 칸: 고르는 즉시 목록이 바뀌고, 첫 화면과 계획표에도 같이 들어가요 */
const sig=()=>JSON.stringify([S.to,S.d1,S.d2,S.len,S.who,S.n]),sync=()=>{if(ex||!S.to||S.to==='etc')return;const t=TC.store.get('tc_trip',{}),w=S.who==='solo'?1:S.who==='kid'&&(S.n??3)===3?'kid':S.n;TC.store.set('tc_trip',{...t,c:S.to,...(nn()?{n:nn()}:{}),...(w?{p:w}:{}),d:S.d1||''})};
let sg=sig();const chk=()=>{const x=sig();if(x!==sg){sg=x;sync()}};['click','input','change'].forEach(v=>$('pl').addEventListener(v,()=>setTimeout(chk)));
$('pl').addEventListener('change',e=>{const k=e.target.dataset.q,v=e.target.value;if(!k)return;const n=nn();if(ex){fresh();step=Q.length}
 if(k==='to'){S.to=v;opB=null}if(k==='p'){if(v==='kid'){S.who='kid';S.n=3}else if(v==='1')S.who='solo';else{S.n=+v||undefined;if(S.who==='solo'||S.who==='kid')delete S.who}}
 if(k==='d1')S.d1=v;const m=k==='n'?+v:n;if(m){S.len=`${m}박 ${m+1+red()}일`;if(S.d1)S.d2=TC.addDay(S.d1,m+red())}if(!S.d1||!m)delete S.d2;rs=0;opG=null;draw();$('sw').querySelector(`[data-q="${k}"]`).focus({preventScroll:true})});
$('pl').addEventListener('input',e=>{const t=e.target;if(t.dataset.i){S[t.dataset.i]=t.value;if(t.dataset.i==='d1'&&t.value&&!S.d2&&lenD()){const d=L(t.value);d.setDate(d.getDate()+lenD()-1);S.d2=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;const o=$('form').querySelector('[data-i=d2]');if(o)o.value=S.d2}pass();est();save()}if(t.dataset.c!==undefined){tick[t.dataset.c]=t.checked;save();$('tp').innerHTML=topH();pack().forEach(([,x],i)=>{$('pg'+i).textContent=gc(x)});{const[n,k]=pkN();$('pkc').textContent=`${k}/${n}`}updPk();$('out').value=txt()}});
$('pl').addEventListener('change',e=>{if(e.target.dataset.i==='to')draw()});
const old=TC.store.get('tc_plan',null);if(old&&old.S){S=old.S;ex=!!old.ex;tick=old.tick||{};pre=old.pre||{}}
const qs=new URLSearchParams(location.search),want=qs.get('to'),wh=qs.get('who');let jump=false;
const lm=/^(\d)-(\d)$/.exec(qs.get('len')||''),inn={};
if(W[wh])inn.who=wh;if(DE.some(d=>d.id===want))inn.to=want;
if(old&&!ex&&begun()){step=Math.min(Q.length,Math.max(0,old.at??far()));last=Math.min(step,Q.length-1);rs=1}
if(old?.bk?.S){bk=old.bk;rs=2}
// 메뉴에서 처음 들어온 사람은 질문보다 준비표를 먼저 봐요
if(!old||(!begun()&&!ex)){step=Q.length;const t=TC.store.get('tc_trip',{});if(DE.some(d=>d.id===t.c)){S.to=t.c;const m=+t.n||3;S.len=`${m}박 ${m+1+red()}일`;if(t.d){S.d1=t.d;S.d2=TC.addDay(t.d,m+red())}if(t.p==='kid'){S.who='kid';S.n=3}else if(+t.p===1)S.who='solo';else S.n=+t.p||2}}
// 다른 페이지에서 누구와, 어디로를 고르고 왔을 때. 짜던 여행과 다르면 새 여행으로 열고, 되돌릴 수 있게 둬요
if(Object.keys(inn).length){jump=true;const go=qs.get('go')==='pack',dif=Object.keys(inn).some(k=>S[k]&&S[k]!==inn[k]);
 if(ex||!begun())fresh();else if(dif){bk={S,tick,pre,step};fresh();rs=2}
 if(Object.keys(inn).some(k=>S[k]!==inn[k])&&rs!==2){rs=0;step=0}
 Object.assign(S,inn);if(lm&&!S.d1)S.len=`${lm[1]}박 ${lm[2]}일`;if(go){step=Q.length;if(rs===1)rs=0}}

sg=sig();history.scrollRestoration='manual';history.replaceState({s:step},'',location.pathname);draw();if(rs||jump)requestAnimationFrame(()=>$('pl').scrollIntoView({block:'start',behavior:'instant'}));
addEventListener('popstate',e=>{if(e.state?.s===undefined)return;step=e.state.s;rs=0;draw();top_()});
}
/* 계획표(trip.html)에 넘겨줄 것: 할 일, 짐, 비행기 시간표, 긴급 전화 */
TC.planData=T=>{if(T.plan){S=structuredClone(T.plan.S);tick=T.plan.tick||{}}else{S={to:T.c,len:`${T.n}박 ${T.days}일`};tick={};if(T.p==='kid'){S.who='kid';S.n=3}else if(T.p===1)S.who='solo';else S.n=T.p}if(T.d1){S.d1=T.d1;S.d2=T.d2}
 const[go,back]=trip(),c=cty();return{board:board().map(x=>[x.n,x.d,!!x.done]),pack:pack().filter(x=>x[1].length).map(([g,x])=>[g,x.map(y=>[y[0],y[1]||'',!!tick[y[0]]])]),go,back,sos:c?c.sos:[],entry:c?c.entry:'',hotel:S.hn||'',who:W[S.who]||'',flight:[S.no1,S.no2]}};
}
