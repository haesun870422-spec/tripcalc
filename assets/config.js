/*
  ★ 해선님이 직접 채우는 곳은 이 파일 하나뿐이에요.
  가입이 끝난 것부터 따옴표 안에 넣고 저장하면, 모든 페이지에 자동으로 반영돼요.
  비워 두면 그 기능은 화면에 안 나와요(깨지지 않아요).
*/
window.SITE = {
  name: "여행계산소",
  url: "https://tripcalc-1ut.pages.dev",          // 산 도메인 주소 (끝에 / 없이)
  contactEmail: "your-email@example.com",   // 문의용 이메일 (애드센스 심사에 필요)

  // 구글 애드센스: 승인 후 받은 "ca-pub-..." 번호
  adsenseClient: "",

  // 제휴 링크: 각 제휴 사이트에서 받은 "내 추적 링크"를 통째로 붙여넣기
  affiliate: {
    flight:  { label: "항공권 최저가 비교", url: "" },   // 예: 스카이스캐너·트립닷컴 제휴 링크
    hotel:   { label: "숙소 최저가 보기",   url: "" },   // 예: 아고다·트립닷컴 제휴 링크
    rentcar: { label: "렌터카 예약",        url: "" },   // 예: 마이리얼트립·클룩 제휴 링크
    esim:    { label: "일본 eSIM·유심",     url: "" },
    tour:    { label: "현지 투어·입장권",   url: "" }
  }
};
