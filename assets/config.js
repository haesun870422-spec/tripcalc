/*
  ★ 운영자가 직접 채우는 곳은 이 파일 하나뿐이에요.
  가입이 끝난 것부터 따옴표 안에 넣고 저장하면, 모든 페이지에 자동으로 반영돼요.
  비워 두면 그 기능은 화면에 안 나와요(깨지지 않아요).
*/
window.SITE = {
  name: "여행계산소",
  url: "https://tripcalc.kr",          // 산 도메인 주소 (끝에 / 없이)
  contactEmail: "hello@tripcalc.kr",   // 문의용 이메일 (애드센스 심사에 필요). 넣으면 사이트 아래쪽과 개인정보처리방침에 나와요

  // 구글 애드센스: "ca-pub-..." 번호. 바꾸면 build.py 를 다시 돌려야 페이지 머리와 ads.txt 에 들어가요
  adsenseClient: "ca-pub-7153192834132393",

  // 제휴 링크: 각 제휴 사이트에서 받은 "내 추적 링크"를 통째로 붙여넣기
  affiliate: {
    flight:  { label: "트립닷컴 항공권", url: "https://kr.trip.com/flights/?Allianceid=11812046&SID=338953119&trip_sub1=&trip_sub3=D22539778" },   // 승인된 트립닷컴 항공권 제휴 링크(partners.tripcomFlight 와 같은 주소)
    hotel:   { label: "트립닷컴 호텔",   url: "https://kr.trip.com/hotels/?Allianceid=11812046&SID=338953119&trip_sub1=&trip_sub3=D22539778" },   // 승인된 트립닷컴 호텔 제휴 링크(partners.tripcomHotel 과 같은 주소)
    rentcar: { label: "렌터카 예약",        url: "" },   // 예: 마이리얼트립·클룩 제휴 링크
    esim:    { label: "일본 eSIM (클룩)",   url: "https://www.klook.com/ko/activity/109393-japan-esim-high-speed-internet-qr-code-voucher/?aid=150510" },
    tour:    { label: "현지 투어·입장권 (클룩)", url: "https://www.klook.com/ko/?aid=150510" }
  },

  // 맞춤 여행 짜기의 준비판 링크: 승인받은 제휴 링크를 따옴표 안에 넣으면 '제휴' 표시와 함께 바뀌어요. 비워 두면 그냥 그 사이트가 열려요
  partners: {
    skyscanner: "", tripcomFlight: "https://kr.trip.com/flights/?Allianceid=11812046&SID=338953119&trip_sub1=&trip_sub3=D22539778", tripcomHotel: "https://kr.trip.com/hotels/?Allianceid=11812046&SID=338953119&trip_sub1=&trip_sub3=D22539778", agoda: "", kkday: "", maaltalk: "",
    // 쿠팡 파트너스: 물건별 링크 (https://link.coupang.com/... )
    coupang: { "충전 케이블": "https://link.coupang.com/a/jOQLLtfTR6", "볼펜": "https://link.coupang.com/a/jOQTq46h1E", "이어폰": "https://link.coupang.com/a/jOQIrV9TdQ", "수영복": "https://link.coupang.com/a/jOQHTPuB1U", "모자와 선글라스": "https://link.coupang.com/a/jOQHeYrNHo", "면도기": "https://link.coupang.com/a/jOQQPbpOIS", "고데기": "https://link.coupang.com/a/jOQRl1zGo0", "지퍼백": "https://link.coupang.com/a/jOQLc0Vgvk", "보조배터리": "https://link.coupang.com/a/jGQ4RTIGiW", "여행용 어댑터": "https://link.coupang.com/a/jGQ8N2axrg", "멀티 충전기": "https://link.coupang.com/a/jGRenB3cLQ", "세면도구": "https://link.coupang.com/a/jGRgIygiCi", "소분 용기": "https://link.coupang.com/a/jOQJZ9BMPI", "일회용품": "https://link.coupang.com/a/jOQKJ2Zcw8", "자외선 차단제": "https://link.coupang.com/a/jOQGq8V9xY", "목베개": "https://link.coupang.com/a/jGRk7Dpd1M", "압축팩": "https://link.coupang.com/a/jGRiYn0Heu", "손저울": "https://link.coupang.com/a/jGRm5R79OK", "보조 가방": "https://link.coupang.com/a/jGRpzb2J1E", "우산": "https://link.coupang.com/a/jOQIX6dXY4", "방수팩": "https://link.coupang.com/a/jOQNlQ9OQC", "자물쇠": "https://link.coupang.com/a/jOQOY5eI20", "슬리퍼": "https://link.coupang.com/a/jGRrF7FhQG", "안대와 귀마개": "https://link.coupang.com/a/jOQJwkcxeC", "동전 지갑": "https://link.coupang.com/a/jOQOrbdezk", "모기 기피제": "https://link.coupang.com/a/jOQPp275a0", "샤워기 필터": "https://link.coupang.com/a/jOQPSMw44G", "핫팩": "https://link.coupang.com/a/jOQQkQPLye", "휴대용 선풍기": "https://link.coupang.com/a/jOQMdHq1sG", "삼각대": "https://link.coupang.com/a/jOQNUPxVka", "압박 양말": "https://link.coupang.com/a/jOQRUEMtiu", "여행용 세제": "https://link.coupang.com/a/jOQMQxMw6C", "미끄럼 방지 덧신": "https://link.coupang.com/a/jOQSZRsjDw", "접이식 의자": "https://link.coupang.com/a/jOQSrfuwq4", "캐리어": "https://link.coupang.com/a/jGQA3WUwwK" }
  }
};
