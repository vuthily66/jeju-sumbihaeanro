// 구좌 숨비해안로 안내 데이터 (제주시 구좌읍 김녕해수욕장 ~ 종달 두문포 교차로, 약 24.77km 해안 도로)
// 2025년 11월 13일 국토교통부 '대한민국 관광도로' 첫 지정 6곳 가운데 하나 (제주시 신청). 이름은 해녀의 '숨비소리'와 해안로를 합친 것.
// 출처: 정책브리핑(korea.kr) 2025.11.13, 제주MBC·미디어제주·뉴스N제주 등 언론 기사, 제주해녀박물관·세계유산본부 누리집 — README 참고
// ⚠️ 운영 전 현지 안내판·제주시 자료로 내용과 좌표를 반드시 확인하세요.
// lat/lng: 해녀박물관만 비짓제주 좌표이고, 나머지는 모두 지도에서 어림한 '대략 위치'(approx: true)입니다 (오차 수백 m 가능).
//   현장 GPS나 지도 앱으로 확인해 좌표를 고친 뒤 approx 를 지우세요. 스탬프 판정도 그 뒤에야 정확해집니다.
// side: true = 해안로에서 조금 들어가는 '근처 들르기' 명소 (만장굴)
// 분류 id 는 화면 색(app.css 의 .cat-*)을 그대로 쓰려고 예전 id 를 재사용합니다:
//   culture=해녀문화 · fortress=역사 · gov=오름·자연유산 · house=마을·포구·시장 · nature=해변

window.VILLAGE = {
  name: '숨비해안로', // 앱(서비스) 이름
  address: '제주특별자치도 제주시 구좌읍 (김녕해수욕장 ~ 종달 두문포 교차로)',
  center: { lat: 33.527, lng: 126.835 }, // 도로 중심 근사값 (지도 중심 · '도로 근처에 있나' 판정용)
  radius: 9000, // center 에서 이 거리(m) 안이면 '숨비해안로 안'으로 봄 (24.77km 도로 + 만장굴을 다 덮도록)
  origin: { lat: 33.5577, lng: 126.7592 }, // 출발점 = 김녕해수욕장. 멀리 있을 때 길찾기·거리 계산의 기준
  summary:
    '제주시 구좌읍 김녕해수욕장에서 종달리 두문포 교차로까지, 바다를 따라 이어지는 약 24.77km의 해안 도로입니다. ' +
    '2025년 11월 국토교통부가 처음 지정한 \'대한민국 관광도로\' 여섯 곳 가운데 하나로, 해녀가 물 위로 올라와 내쉬는 숨비소리에서 이름을 따왔습니다. ' +
    '에메랄드빛 해변과 해녀 마을, 바닷가 오일장을 차나 자전거로 잇고, 마음에 드는 구간은 걸어서 둘러보세요.',
};

window.CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'nature', label: '해변' },
  { id: 'culture', label: '해녀문화' },
  { id: 'house', label: '마을·포구·시장' },
  { id: 'fortress', label: '역사' },
  { id: 'gov', label: '오름·자연유산' },
];

// 서쪽(김녕) → 동쪽(종달) 순서. 마지막 만장굴은 근처 들르기
window.SPOTS = [
  {
    // 출처: 제주시 보도(2018, 김녕항 '아름다운 어항' 사업), 제주일보·제주매일 기사 (2022 개관, 해녀·바릇잡이 체험)
    id: 'gimnyeongport',
    name: '김녕수산문화복합센터',
    category: 'culture',
    emoji: '🐚',
    short: '김녕항의 해녀 체험·수상레저 센터',
    narration:
      '김녕항에 자리한 김녕수산문화복합센터입니다. 제주시가 김녕항을 아름다운 어항으로 가꾸는 사업으로 지은 2층 건물로, 2022년에 문을 열었습니다. ' +
      '전시실과 카페, 탈의실과 샤워실을 갖추고, 김녕 어촌계가 해녀 체험과 바릇잡이, 낚시 같은 바다 체험을 운영합니다. ' +
      '해녀가 많은 김녕 바다를 직접 만나 보고 싶다면, 이곳에서 체험 일정을 확인해 보세요.',
    detail: '김녕항의 수상레저·체험 시설(2층, 전시실·카페·탈의실·샤워실). 해녀 체험·바릇잡이 등 체험은 일정과 물때에 따라 달라지니 방문 전 확인하세요.',
    duration: 30,
    lat: 33.5585, lng: 126.7505, approx: true,
    video: 'video/gimnyeong-fishery-center.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 센터 영상
  },
  {
    id: 'gimnyeong',
    name: '김녕해수욕장',
    category: 'nature',
    emoji: '🏖️',
    short: '숨비해안로가 시작되는 하얀 모래와 에메랄드 바다',
    narration:
      '숨비해안로의 출발점, 김녕해수욕장입니다. 성세기해변이라고도 부릅니다. 조개껍질이 부서져 생긴 하얀 모래와 검은 현무암, 얕은 에메랄드빛 바다가 함께 어우러집니다. ' +
      '김녕은 예부터 해녀가 많은 마을입니다. 물때가 맞으면 테왁을 띄우고 물질하는 해녀들을 볼 수도 있습니다. ' +
      '여기서부터 종달리까지 약 25킬로미터, 바다를 왼쪽 어깨에 두고 동쪽으로 달려 보세요.',
    detail: '숨비해안로의 서쪽 시작점입니다. 넓은 백사장과 얕은 바다로 여름 물놀이와 캠핑에 좋고, 주변에 해녀 마을이 있습니다.',
    duration: 40,
    lat: 33.5577, lng: 126.7592, approx: true,
    video: 'video/gimnyeong-beach.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 김녕해수욕장 영상
  },
  {
    id: 'woljeong',
    name: '월정리해변',
    category: 'nature',
    emoji: '🌙',
    short: '달이 머무는 바닷가, 카페 거리와 풍차가 있는 해변',
    narration:
      '월정리해변입니다. 월정은 달 월, 물가 정 자를 써서 \'달이 머무는 바닷가\'라는 뜻으로 풀이합니다. ' +
      '물빛이 고와 바닷가를 따라 카페와 가게가 줄지어 들어섰고, 수평선 쪽으로는 하얀 풍력발전기가 천천히 돌아갑니다. ' +
      '물이 빠지면 모래 위로 검은 현무암이 드러나니, 맨발로 걸을 때는 바위를 조심하세요.',
    detail: '고운 모래와 투명한 바다, 해안 카페 거리로 유명한 해변입니다. 주차 공간이 좁아 주말에는 붐빕니다.',
    duration: 40,
    lat: 33.5563, lng: 126.7958, approx: true,
    video: 'video/woljeong-beach.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 월정리 영상
  },
  {
    id: 'haengwon',
    name: '행원 풍력발전단지·포구',
    category: 'house',
    emoji: '🌬️',
    short: '바닷바람을 전기로 바꾸는 풍차 마을과 옛 포구',
    narration:
      '바람 많은 제주, 그 바람을 가장 먼저 전기로 바꾼 곳 가운데 하나가 이곳 행원리입니다. 해안을 따라 커다란 풍력발전기들이 줄지어 서 있습니다. ' +
      '행원 포구는 조선의 광해군이 1637년 제주로 유배 올 때 배를 댄 곳으로 전해지며, 포구 근처에 이를 알리는 비석이 있습니다. ' +
      '바람의 방향을 따라 돌아가는 날개를 보며, 섬사람들에게 바람이 어떤 존재였을지 떠올려 보세요.',
    detail: '해안을 따라 풍력발전기가 늘어선 마을입니다. 광해군이 유배 와서 처음 닿은 곳으로 전해지는 포구가 있습니다.',
    duration: 20,
    lat: 33.5527, lng: 126.8045, approx: true,
  },
  {
    id: 'pyeongdae',
    name: '평대해변',
    category: 'nature',
    emoji: '🥕',
    short: '당근 밭과 맞닿은 조용하고 얕은 바다',
    narration:
      '평대해변입니다. 이름처럼 평평한 바닷가에 물이 얕고 잔잔해, 붐비는 해변을 피해 쉬어 가기 좋습니다. ' +
      '길 건너 마을 쪽으로 눈을 돌리면 검은 돌담 사이로 밭이 이어집니다. 구좌는 화산재가 섞인 흙에서 자라는 당근으로 이름난 곳입니다. ' +
      '겨울이면 당근 수확이 한창이니, 마을 가게에서 당근 주스 한 잔을 맛보세요.',
    detail: '물이 얕고 사람이 적은 해변입니다. 구좌 당근 밭과 돌담이 해안 가까이까지 이어집니다.',
    duration: 20,
    lat: 33.5337, lng: 126.8374, approx: true,
    video: 'video/pyeongdae-beach.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 평대리 해변 영상
  },
  {
    id: 'sehwa',
    name: '세화해수욕장',
    category: 'nature',
    emoji: '🌊',
    short: '하얀 모래와 옥빛 바다, 해녀 마을 앞 작은 해변',
    narration:
      '세화해수욕장입니다. 크지 않은 백사장 앞으로 옥빛 바다가 펼쳐지고, 물이 얕아 발을 담그고 쉬어 가기 좋습니다. ' +
      '세화리는 해녀가 많은 마을입니다. 바다 쪽으로 주황색 테왁이 떠 있다면 물질하는 해녀들이니, 멀리서 조용히 지켜봐 주세요. ' +
      '바로 옆에는 닷새마다 서는 세화민속오일장이, 언덕 위에는 제주해녀박물관이 있습니다.',
    detail: '아담한 백사장과 얕은 옥빛 바다가 있는 해변입니다. 바로 옆에 세화민속오일장, 가까이에 제주해녀박물관이 있습니다.',
    duration: 30,
    lat: 33.5254, lng: 126.8597, approx: true,
    video: 'video/sehwa-beach.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 세화해수욕장 영상
  },
  {
    id: 'sehwamarket',
    name: '세화민속오일장',
    category: 'house',
    emoji: '🧺',
    short: '해변 앞에 닷새마다 서는 바닷가 장터',
    narration:
      '세화민속오일장입니다. 장은 날짜 끝자리가 5와 0인 날, 닷새마다 바닷가 바로 앞에서 열립니다. ' +
      '1932년 1월, 하도리와 세화리 해녀들이 일제의 수탈에 맞서 행진한 곳이 바로 이 세화 장터였습니다. 우리나라에서 가장 큰 여성 항일운동, 제주해녀항일운동입니다. ' +
      '장날이라면 해녀들이 잡은 해산물과 구좌 당근, 제주 먹거리를 구경해 보세요.',
    detail: '날짜 끝자리가 5·0인 날(5·10·15·20·25·30일) 열리는 오일장입니다. 오전에 가야 구경거리가 많습니다. 1932년 해녀항일운동의 시위 장소였습니다.',
    duration: 40,
    lat: 33.5262, lng: 126.8575, approx: true,
    video: 'video/sehwa-market.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 오일장 영상
  },
  {
    id: 'museum',
    name: '제주해녀박물관',
    category: 'culture',
    emoji: '🤿',
    short: '숨비해안로의 이름이 된 해녀의 삶과 이야기',
    narration:
      '제주해녀박물관입니다. 숨비해안로라는 이름은 물질을 마친 해녀가 물 위로 올라와 참았던 숨을 휘파람처럼 내쉬는 소리, 숨비소리에서 왔습니다. ' +
      '2006년에 문을 연 이 박물관에는 해녀의 역사와 생활, 신앙과 공동체 문화가 전시되어 있습니다. 제주해녀문화는 2016년 유네스코 인류무형문화유산에 올랐습니다. ' +
      '입구의 해녀항일운동기념탑을 둘러보고, 3층 전망대에서 세화 바다를 내려다보세요.',
    detail: '해녀의 역사·생활·신앙·공동체를 전시하는 박물관입니다. 관람 09:00~18:00, 매주 월요일 휴관 (공식 사이트 기준). 해녀박물관에서 출발하는 걷기 길 \'숨비소리길\'(약 5.6km)도 있습니다.',
    duration: 60,
    lat: 33.52428, lng: 126.86291, // 비짓제주 좌표
    video: 'video/haenyeo-museum.mp4', // 지도 카드·명소 화면 맨 위에서 재생되는 해녀박물관 영상
  },
  {
    id: 'byeolbangjin',
    name: '별방진',
    category: 'fortress',
    emoji: '🏯',
    short: '왜구를 막으려 1510년에 쌓은 돌 성',
    narration:
      '눈앞의 돌 성곽이 별방진입니다. 1510년, 조선 중종 때 제주목사 장림이 우도 근처 바다에 자주 나타나던 왜구를 막으려고 김녕에 있던 방호소를 이곳으로 옮겨 쌓았습니다. ' +
      '둘레는 약 1천 미터, 높이는 3.5미터 정도로, 동서로 길쭉한 타원 모양이며 문이 세 개 있었습니다. ' +
      '별방은 하도리의 옛 이름입니다. 성벽에 올라 하도 바다를 바라보며, 바다를 지키던 사람들의 시선을 따라가 보세요.',
    detail: '1510년 왜구 방어를 위해 쌓은 진성으로 둘레 약 1,008m, 높이 약 3.5m입니다. 제주도 기념물 제24호.',
    duration: 20,
    lat: 33.5235, lng: 126.894, approx: true,
  },
  {
    id: 'hado',
    name: '하도해변·철새도래지',
    category: 'nature',
    emoji: '🦢',
    short: '겨울 철새가 쉬어 가는 호수 같은 바닷가',
    narration:
      '하도해변과 하도 철새도래지입니다. 바다와 이어진 넓은 물웅덩이, 곧 석호에 겨울이면 오리와 기러기 같은 철새들이 무리 지어 찾아옵니다. ' +
      '하도리는 지금도 해녀가 많은 마을입니다. 해안 곳곳에 해녀들이 옷을 갈아입고 불을 쬐던 돌담 쉼터, 불턱이 남아 있습니다. ' +
      '새들이 놀라지 않게 물가에서는 조용히, 천천히 걸어 주세요.',
    detail: '바다와 이어진 석호에 겨울 철새가 모이는 곳입니다. 새를 볼 때는 거리를 두고 조용히 관찰하세요.',
    duration: 30,
    lat: 33.514, lng: 126.899, approx: true,
  },
  {
    id: 'tokkiseom',
    name: '토끼섬',
    category: 'gov',
    emoji: '🐇',
    short: '한여름 하얀 문주란 꽃이 덮는 작은 섬',
    narration:
      '바다 건너 보이는 작은 섬이 토끼섬입니다. 여름이면 섬을 하얗게 덮는 문주란 꽃이 마치 하얀 토끼처럼 보여서 붙은 이름입니다. ' +
      '이곳은 우리나라에서 문주란이 자라는 유일한 자생지로, 천연기념물로 보호받고 있습니다. ' +
      '꽃이 피는 7월에서 9월 사이에 오면 바닷가에서도 하얀 꽃무리를 볼 수 있습니다. 섬에는 허락 없이 들어갈 수 없으니 해안에서 바라봐 주세요.',
    detail: '국내 유일의 문주란 자생지로 천연기념물 \'제주 토끼섬 문주란 자생지\'입니다. 꽃은 7~9월. 섬 출입은 제한됩니다.',
    duration: 15,
    lat: 33.5205, lng: 126.9035, approx: true,
  },
  {
    id: 'jimibong',
    name: '지미봉',
    category: 'gov',
    emoji: '⛰️',
    short: '제주 동쪽 끝, 우도와 성산일출봉이 보이는 오름',
    narration:
      '지미봉은 높이 약 166미터의 오름입니다. 지미는 땅 지, 꼬리 미 자를 써서 \'제주 땅의 꼬리\', 곧 섬의 동쪽 끝이라는 뜻으로 풀이합니다. ' +
      '정상까지는 가파른 계단길로 30분 남짓 걸리지만, 오르고 나면 우도와 성산일출봉, 종달리 마을과 밭담이 한눈에 펼쳐집니다. ' +
      '조선 시대에는 정상에 봉수대가 있어 바다를 지켜보았습니다. 물과 편한 신발을 꼭 챙기세요.',
    detail: '높이 약 166m. 정상까지 가파른 길로 30~40분. 우도·성산일출봉 전망이 뛰어나 해돋이 명소로도 꼽힙니다.',
    duration: 60,
    lat: 33.499, lng: 126.895, approx: true,
  },
  {
    id: 'jongdal',
    name: '종달 두문포',
    category: 'house',
    emoji: '⛵',
    short: '숨비해안로가 끝나는 종달리 바닷가',
    narration:
      '숨비해안로의 끝, 종달리 두문포입니다. 종달리는 \'제주의 동쪽 끝 마을\'로, 예부터 바닷물로 소금을 만들던 소금밭으로 이름났던 곳입니다. ' +
      '바다 건너로 소가 누운 모양의 우도와 성산일출봉이 가깝게 보입니다. 해안로는 여기서 성산 쪽으로 이어지지만, 관광도로로 지정된 구좌 구간은 이곳까지입니다. ' +
      '24.77킬로미터를 달려온 길, 마지막으로 바다를 향해 크게 숨 한 번 내쉬어 보세요. 숨비소리처럼요.',
    detail: '숨비해안로의 동쪽 끝입니다. 우도와 성산일출봉이 가깝게 보이고, 옛 소금밭 이야기가 남은 마을입니다.',
    duration: 20,
    lat: 33.4955, lng: 126.91, approx: true,
    video: 'video/jongdal-beach.mp4', // 명소 화면 맨 위에서 바로 재생되는 종달리 해변 영상
  },
  {
    id: 'manjanggul',
    name: '만장굴 (근처 들르기)',
    category: 'gov',
    emoji: '🕳️',
    short: '김녕에서 차로 10분, 세계자연유산 용암동굴',
    narration:
      '해안로에서 조금 들어온 만장굴입니다. 수십만 년 전 거문오름에서 흘러나온 용암이 만든 용암동굴로, 전체 길이가 약 7.4킬로미터에 이릅니다. ' +
      '2007년 \'제주 화산섬과 용암동굴\'의 하나로 유네스코 세계자연유산에 올랐습니다. 공개 구간 끝에는 높이 약 7.6미터의 용암석주가 서 있습니다. ' +
      '굴 안은 일 년 내내 서늘하고 바닥이 젖어 미끄러우니, 겉옷과 미끄럽지 않은 신발을 준비하세요.',
    detail: '유네스코 세계자연유산 용암동굴입니다. 공개 구간 약 1km. 굴 안은 연중 서늘하고 미끄럽습니다. 운영 시간·휴관일은 방문 전 확인하세요.',
    duration: 60,
    lat: 33.5284, lng: 126.7716, approx: true,
    side: true,
  },
];

// ── 앱에 보이는 명소 = 팀이 해안로를 직접 돌며 정한 8곳 (2026-12-20) ──
// 김녕수산문화복합센터 · 김녕해수욕장 · 월정리 · 평대리 · 세화해수욕장 · 세화민속오일장 · 해녀박물관 · 종달리
// 아래 6곳은 글을 지우지 않고 SPOTS_OFF 로 빼 둠 — 다시 보이게 하려면 이 목록에서 id 를 지우면 됨
const SPOTS_OFF_IDS = ['haengwon', 'byeolbangjin', 'hado', 'tokkiseom', 'jimibong', 'manjanggul'];
window.SPOTS_OFF = window.SPOTS.filter((s) => SPOTS_OFF_IDS.includes(s.id));
window.SPOTS = window.SPOTS.filter((s) => !SPOTS_OFF_IDS.includes(s.id));
// ── 명소별 자주 묻는 정보 (해설사 챗봇이 "몇 시까지?", "얼마?", "수영돼?" 같은 질문에 이 글로 답함) ──
// · 주제: hours 운영·장날 · fee 요금 · booking 예약 · exp 체험 · swim 물놀이 · sunrise 해돋이
// · 없는 주제를 물으면 "아직 앱에 없으니 방문 전 확인" 이라고 답함 — 모르는 건 지어내지 않게 비워 둠
// 출처 (2026-12-20 확인):
//   해녀박물관 — 공식 누리집 관람안내 jeju.go.kr/haenyeo/exhibit/guide.htm
//   세화오일장 — 한국관광공사 VisitKorea(08:00~14:00, 가게마다 다름), jeju.com(~15:00) → '오후 2~3시'로 적음
//   지정 해수욕장 — 2026년 6/24~9/6, 10:00~19:00 (세계일보 2026.6.23, 트위그24 2026.5.10)
//     김녕·월정이 지정 해수욕장인 것은 jeju.com 목록 기준(공식 고시 원문 미확인). 세화는 지정 아님, 평대는 확인 안 됨
//   김녕수산문화복합센터 — 체험 일정·예약 방법은 공개 자료에서 확인하지 못함 (센터·어촌계에 확인 후 채우세요)
// ⚠️ 해마다 바뀌는 정보(개장 기간·요금)는 매년 확인해서 고치세요.
const SEA_SEASON = {
  ko: '제주 지정 해수욕장은 여름에만 개장해요 (2026년은 6월 24일~9월 6일, 10:00~19:00).',
  en: 'Jeju’s designated beaches open only in summer (2026: 24 June – 6 September, 10:00–19:00).',
  zh: '济州指定海水浴场只在夏季开放（2026年为6月24日至9月6日，10:00~19:00）。',
  ja: '済州の指定海水浴場は夏だけ開場します（2026年は6月24日〜9月6日、10:00〜19:00）。',
  vi: 'Các bãi tắm được chỉ định ở Jeju chỉ mở vào mùa hè (năm 2026: 24/6 – 6/9, 10:00–19:00).',
};
const swimOpen = (extra = {}) => Object.fromEntries(Object.keys(SEA_SEASON).map((l) => [l, ({
  ko: `지정 해수욕장이라 개장 기간에는 안전요원이 있어요. ${SEA_SEASON.ko} 개장 기간이 아닐 때는 물에 깊이 들어가지 마세요.`,
  en: `It’s a designated beach, so lifeguards are on duty during the season. ${SEA_SEASON.en} Outside the season, please don’t go in deep.`,
  zh: `这里是指定海水浴场，开放期间有救生员。${SEA_SEASON.zh}非开放期间请不要下到深水。`,
  ja: `指定海水浴場なので、開場期間はライフガードがいます。${SEA_SEASON.ja}期間外は深いところに入らないでください。`,
  vi: `Đây là bãi tắm được chỉ định nên mùa mở cửa có nhân viên cứu hộ. ${SEA_SEASON.vi} Ngoài mùa, xin đừng xuống chỗ sâu.`,
})[l] + (extra[l] ? ' ' + extra[l] : '')]));
const swimNoGuard = {
  ko: '안전요원이 있는 지정 해수욕장이 아니에요. 물이 얕아도 발을 담그는 정도로 즐기고, 아이는 꼭 곁에서 지켜봐 주세요.',
  en: 'This is not a designated beach with lifeguards. Even though it’s shallow, just paddle, and keep children close.',
  zh: '这里不是有救生员的指定海水浴场。即使水浅，也只在岸边玩水就好，请看好孩子。',
  ja: 'ライフガードのいる指定海水浴場ではありません。浅くても足をひたす程度にして、子どもからは目を離さないでください。',
  vi: 'Đây không phải bãi tắm được chỉ định có cứu hộ. Dù nước nông, chỉ nên ngâm chân và luôn để mắt tới trẻ nhỏ.',
};
const freeBeach = {
  ko: '해변은 입장료 없이 누구나 갈 수 있어요. 주차는 지도에서 가까운 주차장을 확인하세요.',
  en: 'The beach is free for everyone. Check the map for nearby parking.',
  zh: '海边免费开放。附近停车场请在地图上查看。',
  ja: 'ビーチは誰でも無料で入れます。近くの駐車場は地図で確認してください。',
  vi: 'Bãi biển miễn phí cho mọi người. Xem bãi đỗ xe gần nhất trên bản đồ nhé.',
};
window.SPOT_FAQ = {
  gimnyeongport: {
    exp: {
      ko: '김녕 어촌계가 해녀 체험·바릇잡이·낚시 같은 바다 체험을 운영한다고 알려져 있어요. 다만 지금 일정과 예약 방법은 앱에서 확인하지 못했어요. 물때와 날씨에 따라 달라지니 방문 전에 꼭 문의하세요.',
      en: 'The Gimnyeong fishing village is known to run sea experiences here, like haenyeo diving, rock-pool foraging and fishing. We couldn’t confirm the current schedule or how to book, and it changes with tides and weather, so please ask before you go.',
      zh: '据了解，金宁渔村会在这里运营海女体验、赶海、钓鱼等海洋体验。但目前的日程和预约方式我们还没能确认，而且会随潮水和天气变化，出发前请务必咨询。',
      ja: '金寧の漁村契が、海女体験・磯遊び・釣りなどの海の体験を運営していると知られています。ただ、今の日程や予約方法はアプリでは確認できていません。潮や天気で変わるので、行く前に必ず問い合わせてください。',
      vi: 'Nghe nói hợp tác xã làng chài Gimnyeong tổ chức các trải nghiệm biển ở đây như lặn cùng hải nữ, bắt ốc bãi đá, câu cá. Nhưng lịch và cách đặt chỗ hiện tại chúng mình chưa xác nhận được, lại thay đổi theo thủy triều và thời tiết, nên hãy hỏi trước khi đến nhé.',
    },
  },
  gimnyeong: { swim: swimOpen(), fee: freeBeach },
  woljeong: {
    swim: swimOpen({
      ko: '7월 15일~8월 15일에는 저녁 8시까지 열어요.', en: 'From 15 July to 15 August it stays open until 20:00.',
      zh: '7月15日至8月15日延长到晚上8点。', ja: '7月15日〜8月15日は夜8時まで開いています。', vi: 'Từ 15/7 đến 15/8 mở đến 20:00.',
    }),
    fee: freeBeach,
  },
  pyeongdae: {
    swim: {
      ko: '평대는 안전요원이 있는 지정 해수욕장으로 확인되지 않았어요. 물이 얕고 잔잔하지만 발을 담그는 정도로 즐기고, 아이는 꼭 곁에서 지켜봐 주세요.',
      en: 'We couldn’t confirm that Pyeongdae is a designated beach with lifeguards. The water is shallow and calm, but just paddle and keep children close.',
      zh: '我们没能确认坪岱是有救生员的指定海水浴场。水浅又平静，但只在岸边玩水就好，请看好孩子。',
      ja: '坪岱がライフガードのいる指定海水浴場かは確認できていません。浅くて穏やかですが、足をひたす程度にして、子どもからは目を離さないでください。',
      vi: 'Chúng mình chưa xác nhận được Pyeongdae có phải bãi tắm chỉ định có cứu hộ không. Nước nông và êm, nhưng chỉ nên ngâm chân và để mắt tới trẻ nhỏ.',
    },
    fee: freeBeach,
  },
  sehwa: { swim: swimNoGuard, fee: freeBeach },
  sehwamarket: {
    hours: {
      ko: '날짜 끝자리가 5와 0인 날(5·10·15·20·25·30일)에만 열려요. 아침 8시쯤 열고, 오후 2~3시면 많은 가게가 문을 닫아요. 구경거리가 많은 오전에 가세요.',
      en: 'It opens only on dates ending in 5 or 0 (the 5th, 10th, 15th, 20th, 25th and 30th). Stalls open around 8:00 and many close by 14:00–15:00, so go in the morning.',
      zh: '只在日期尾数为5和0的日子开市（5、10、15、20、25、30日）。早上8点左右开门，下午2~3点很多摊位就收了，建议上午去。',
      ja: '日付の末尾が5と0の日（5・10・15・20・25・30日）だけ開きます。朝8時ごろに始まり、午後2〜3時には多くの店が閉まるので、午前中に行きましょう。',
      vi: 'Chợ chỉ họp vào ngày có chữ số cuối là 5 hoặc 0 (ngày 5, 10, 15, 20, 25, 30). Mở khoảng 8:00, nhiều sạp đóng lúc 14:00–15:00, nên hãy đi buổi sáng.',
    },
    fee: {
      ko: '구경은 무료예요. 현금을 조금 챙기면 장보기가 편해요.', en: 'Browsing is free. A little cash makes shopping easier.',
      zh: '逛集市免费。带点现金买东西更方便。', ja: '見て回るのは無料です。現金を少し持っていくと買い物が楽です。', vi: 'Đi xem miễn phí. Mang theo ít tiền mặt sẽ tiện mua sắm hơn.',
    },
  },
  museum: {
    hours: {
      ko: '관람 09:00~18:00, 표는 17:00까지 팔아요. 매주 월요일(월요일이 공휴일이면 다음 평일), 1월 1일, 설날·추석에는 쉬어요.',
      en: 'Open 09:00–18:00; tickets are sold until 17:00. Closed every Monday (the next weekday if Monday is a holiday), 1 January, and Seollal and Chuseok.',
      zh: '开放时间09:00~18:00，17:00停止售票。每周一（周一逢公休日则顺延至下一个工作日）、1月1日、春节和中秋休馆。',
      ja: '観覧は09:00〜18:00、チケット販売は17:00まで。毎週月曜（祝日の場合は翌平日）、1月1日、旧正月・秋夕は休館です。',
      vi: 'Mở cửa 09:00–18:00, bán vé đến 17:00. Đóng cửa thứ Hai hằng tuần (nếu thứ Hai là ngày lễ thì nghỉ ngày thường kế tiếp), ngày 1/1, Tết âm lịch và Chuseok.',
    },
    fee: {
      ko: '어른(25~64세) 1,100원, 청소년(13~24세)·군인 500원이에요. 12세 이하와 65세 이상은 무료예요. 제주도민은 신분증을 보여 주면 반값이에요.',
      en: 'Adults (25–64) ₩1,100, youth (13–24) and soldiers ₩500. Free for ages 12 and under and 65 and over. Jeju residents pay half with ID.',
      zh: '成人（25~64岁）1,100韩元，青少年（13~24岁）和军人500韩元。12岁以下及65岁以上免费。济州居民出示证件半价。',
      ja: '大人（25〜64歳）1,100ウォン、青少年（13〜24歳）・軍人500ウォン。12歳以下と65歳以上は無料。済州島民は身分証の提示で半額です。',
      vi: 'Người lớn (25–64 tuổi) 1.100 won, thanh thiếu niên (13–24 tuổi) và quân nhân 500 won. Miễn phí cho trẻ từ 12 tuổi trở xuống và người từ 65 tuổi. Cư dân Jeju xuất trình giấy tờ được giảm nửa giá.',
    },
    booking: {
      ko: '개인 관람은 예약 없이 가면 돼요. 단체 관람 등은 박물관(064-782-9898)에 문의하세요.',
      en: 'No booking is needed for individual visits. For groups, contact the museum (064-782-9898).',
      zh: '个人参观无需预约。团体参观请咨询博物馆（064-782-9898）。',
      ja: '個人の観覧は予約なしで大丈夫です。団体などは博物館（064-782-9898）に問い合わせてください。',
      vi: 'Tham quan cá nhân không cần đặt trước. Đi theo đoàn thì liên hệ bảo tàng (064-782-9898).',
    },
  },
  jongdal: {
    sunrise: {
      ko: '네! 종달리 바닷가는 동쪽 바다를 바라보고 있어서 우도와 성산일출봉 쪽으로 해가 떠요. 해 뜨는 시각은 계절마다 다르니 날씨 앱에서 확인하고, 새벽엔 바람이 차니 겉옷을 챙기세요.',
      en: 'Yes! Jongdal-ri’s shore faces the eastern sea, so the sun rises toward Udo and Seongsan Ilchulbong. Sunrise time changes by season, so check a weather app, and bring a jacket for the chilly dawn wind.',
      zh: '可以！终达里海边面朝东边的大海，太阳从牛岛和城山日出峰方向升起。日出时间随季节变化，请在天气应用里确认，清晨风凉记得带外套。',
      ja: 'はい！終達里の海辺は東の海に面していて、牛島と城山日出峰の方から日が昇ります。日の出の時刻は季節で変わるので天気アプリで確認を。明け方は風が冷たいので上着を持っていきましょう。',
      vi: 'Có chứ! Bờ biển Jongdal-ri hướng ra biển phía đông nên mặt trời mọc phía Udo và Seongsan Ilchulbong. Giờ mặt trời mọc thay đổi theo mùa, hãy xem ứng dụng thời tiết, và mang áo khoác vì gió sáng sớm khá lạnh.',
    },
    swim: swimNoGuard,
    fee: freeBeach,
  },
};

// 빈 분류(역사·오름)는 칩에서 숨김
window.CATEGORIES = window.CATEGORIES.filter((c) => c.id === 'all' || window.SPOTS.some((s) => s.category === c.id));

// 명소 화면의 '영상으로 보기' (유튜브 영상을 퍼가기 플레이어로 재생, 파일은 앱에 넣지 않음)
// ⚠️ 사진·유튜브 영상은 관광공사 것만 씀 (앱 주인 결정, 2026-12-20). 해녀박물관 채널 영상 2개는 그래서 뺐음.
// 관광공사 공식 채널 영상을 넣을 때: 아래처럼 적고, 명소에 videos: ['아이디'] 를 붙이면 됨
//   예) kto1: { yt: '유튜브 영상 ID', min: 3, by: '한국관광공사', ko: '제목', en: 'Title', zh: '…', ja: '…', vi: '…' },
window.VIDEOS = {};

// 기본 코스 (코스 탭) — 24.77km 도로라 전체는 차·자전거로, 구간은 걷거나 천천히 달리기
// · minutes: 이동 + 머무는 시간을 사람이 어림한 값 (없으면 명소 머무는 시간만 더함)
window.COURSES = [
  {
    id: 'full',
    title: '숨비해안로 전체 (차·자전거)',
    desc: '김녕수산문화복합센터에서 종달리 해변까지, 팀이 고른 8곳. 차로 반나절, 자전거로 하루',
    stops: ['gimnyeongport', 'gimnyeong', 'woljeong', 'pyeongdae', 'sehwa', 'sehwamarket', 'museum', 'jongdal'],
  },
  {
    id: 'west',
    title: '서쪽 구간: 에메랄드 해변길',
    desc: '김녕수산문화복합센터 → 김녕 → 월정 → 평대, 해변과 풍차를 잇는 길',
    stops: ['gimnyeongport', 'gimnyeong', 'woljeong', 'pyeongdae'],
  },
  {
    id: 'east',
    title: '동쪽 구간: 해녀 마을과 오일장',
    desc: '세화해수욕장 → 세화민속오일장 → 해녀박물관 → 종달리 해변',
    stops: ['sehwa', 'sehwamarket', 'museum', 'jongdal'],
  },
];
// 자전거로 갈 수 있는 코스: 코스 화면·지도에서 자전거 대여소(FACILITIES.bikes)를 함께 보여 줌
['full', 'west', 'east'].forEach((id) => { window.COURSES.find((c) => c.id === id).bike = true; });

// ── 상황별 맞춤 추천 코스 (지도 위 칩으로 고름) ──
// · curated: true 인 코스만 지도 위 칩에 나옴. 코스 탭·따라가기에서도 그대로 쓸 수 있음
// · minutes: 총 소요 시간(분) — 이동 시간 + 머무는 시간을 사람이 정한 값
// · cur: 칩 이름 · 핵심 포인트 3줄 · 해설사 안내 멘트 (ko·en·zh·ja·vi — 멘트는 음성으로도 읽음)
window.COURSES.push(
  {
    id: 'kids', curated: true, emoji: '👶', color: '#2f9e6a', pose: 'welcome', minutes: 240,
    title: '아이와 함께하는 바다 놀이 코스',
    desc: '얕은 해변 물놀이, 바릇잡이 체험, 해녀박물관까지 하루',
    stops: ['gimnyeongport', 'gimnyeong', 'sehwa', 'museum'],
    cur: {
      ko: { chip: '아이와 함께', points: ['얕고 잔잔한 김녕 바다 물놀이', '김녕수산문화복합센터 바릇잡이 체험', '해녀박물관 어린이 눈높이 전시'], say: '바다에서 첨벙첨벙 놀고, 바릇잡이로 바다 생물도 만나고, 해녀 이야기까지! 아이들이 좋아하는 것만 골랐어요.' },
      en: { chip: 'With kids', points: ['Splash in the calm, shallow Gimnyeong sea', 'Rock-pool foraging at the Gimnyeong Fishery Center', 'Kid-friendly exhibits at the Haenyeo Museum'], say: 'Splashing in the sea, finding sea creatures in the rock pools and haenyeo stories — I picked only the things kids love!' },
      zh: { chip: '亲子路线', points: ['在浅而平静的金宁海边戏水', '金宁水产文化综合中心的赶海体验', '海女博物馆的亲子展览'], say: '玩水、赶海找海洋小生物，再听海女的故事！我只挑了孩子们喜欢的地方哦。' },
      ja: { chip: '子どもと一緒に', points: ['浅くて穏やかな金寧の海で水遊び', '金寧水産文化複合センターで磯遊び体験', '海女博物館で子ども向けの展示'], say: '海遊びに磯の生きもの探し、そして海女のお話まで！子どもが喜ぶものだけ選びました。' },
      vi: { chip: 'Cùng trẻ nhỏ', points: ['Nghịch nước ở biển Gimnyeong nông và êm', 'Bắt ốc bãi đá ở Trung tâm Văn hóa Thủy sản Gimnyeong', 'Triển lãm dễ hiểu cho trẻ ở Bảo tàng Hải nữ'], say: 'Té nước ngoài biển, tìm sinh vật biển trong vũng đá và nghe chuyện hải nữ — mình chỉ chọn những gì trẻ con thích thôi!' },
    },
  },
  {
    id: 'haenyeo', curated: true, emoji: '🤿', color: '#1f7fb3', pose: 'point', minutes: 180,
    title: '해녀의 바다 따라가기',
    desc: '김녕 해녀 체험에서 해녀들이 행진한 세화 장터, 해녀박물관까지',
    stops: ['gimnyeongport', 'sehwamarket', 'museum'],
    cur: {
      ko: { chip: '해녀의 바다', points: ['해녀 체험을 하는 김녕수산문화복합센터', '1932년 해녀들이 행진한 세화 장터', '해녀의 삶을 담은 해녀박물관'], say: '숨비해안로라는 이름을 준 해녀 삼춘들의 바다예요. 물질하는 테왁이 보이면 숨비소리에 귀 기울여 보세요!' },
      en: { chip: 'The haenyeo’s sea', points: ['Try haenyeo diving at the Gimnyeong Fishery Center', 'Sehwa market, where divers marched in 1932', 'The Haenyeo Museum and the divers’ lives'], say: 'This is the sea of the haenyeo who gave the road its name. If you spot an orange tewak float, listen for the sumbisori!' },
      zh: { chip: '海女的大海', points: ['可体验海女生活的金宁水产文化综合中心', '1932年海女游行的细花集市', '讲述海女生活的海女博物馆'], say: '这是给这条路起名的海女们的大海。看到海上的橙色浮球，就仔细听听Sumbi声吧！' },
      ja: { chip: '海女の海', points: ['海女体験ができる金寧水産文化複合センター', '1932年に海女が行進した細花の市', '海女の暮らしを伝える海女博物館'], say: 'この道に名前をくれた海女さんたちの海です。テワクが浮かんでいたら、スムビソリに耳をすませてみて！' },
      vi: { chip: 'Biển của hải nữ', points: ['Trải nghiệm hải nữ ở Trung tâm Văn hóa Thủy sản Gimnyeong', 'Chợ Sehwa, nơi hải nữ tuần hành năm 1932', 'Bảo tàng Hải nữ kể về cuộc đời họ'], say: 'Đây là biển của các hải nữ đã đặt tên cho con đường. Thấy phao tewak cam nổi trên biển thì lắng nghe tiếng sumbisori nhé!' },
    },
  },
);

// ── 코스 대표 사진 (명소 id → 그 명소의 사진을 홈 '추천 코스' 카드에 크게 씀) ──
// 명소 사진(image)을 넣으면 카드에 나옴. 사진이 없으면 이모지 카드로 보임
const COURSE_COVER = { full: 'sehwa', west: 'woljeong', east: 'museum', kids: 'gimnyeong', haenyeo: 'museum' };
window.COURSES.forEach((c) => { c.cover = c.cover || COURSE_COVER[c.id]; });

// ── 편의시설 (지도 레이어) ──
// ⚠️ 예시 데이터입니다. 실제 화장실·주차장 위치와 무장애 길은 현장·제주시 자료로 확인한 뒤 바꾸세요.
// · parking.busy: 혼잡도 예측을 조금 더/덜 붐비게 (-1 ~ +1). 실시간 정보를 연결하려면 app.js 의 parkingLevel 만 바꾸면 됨
window.FACILITIES = {
  toilets: [
    { id: 'wc-gimnyeong', lat: 33.5572, lng: 126.7600, access: true, ko: '김녕해수욕장 화장실', en: 'Gimnyeong Beach restroom', zh: '金宁海水浴场洗手间', ja: '金寧海水浴場のトイレ', vi: 'Nhà vệ sinh bãi biển Gimnyeong' },
    { id: 'wc-woljeong', lat: 33.5558, lng: 126.7965, access: false, ko: '월정리해변 공중화장실', en: 'Woljeong-ri Beach restroom', zh: '月汀里海边公共厕所', ja: '月汀里ビーチの公衆トイレ', vi: 'Nhà vệ sinh bãi biển Woljeong-ri' },
    { id: 'wc-museum', lat: 33.5241, lng: 126.8633, access: true, ko: '해녀박물관 화장실', en: 'Haenyeo Museum restroom', zh: '海女博物馆洗手间', ja: '海女博物館のトイレ', vi: 'Nhà vệ sinh Bảo tàng Hải nữ' },
    { id: 'wc-hado', lat: 33.5145, lng: 126.8985, access: false, ko: '하도해변 공중화장실', en: 'Hado Beach restroom', zh: '下道海边公共厕所', ja: '下道ビーチの公衆トイレ', vi: 'Nhà vệ sinh bãi biển Hado' },
    { id: 'wc-jimi', lat: 33.4995, lng: 126.8925, access: false, ko: '지미봉 입구 화장실', en: 'Jimibong trailhead restroom', zh: '地尾峰入口洗手间', ja: '地尾峰登山口のトイレ', vi: 'Nhà vệ sinh lối lên Jimibong' },
  ],
  parking: [
    { id: 'p-gimnyeong', lat: 33.5568, lng: 126.7605, busy: 0.2, ko: '김녕해수욕장 주차장', en: 'Gimnyeong Beach parking', zh: '金宁海水浴场停车场', ja: '金寧海水浴場の駐車場', vi: 'Bãi đỗ xe bãi biển Gimnyeong' },
    { id: 'p-woljeong', lat: 33.5555, lng: 126.7950, busy: 0.8, ko: '월정리해변 공영주차장', en: 'Woljeong-ri public parking', zh: '月汀里公共停车场', ja: '月汀里の公営駐車場', vi: 'Bãi đỗ xe công cộng Woljeong-ri' },
    { id: 'p-museum', lat: 33.5236, lng: 126.8622, busy: 0.1, ko: '해녀박물관 주차장', en: 'Haenyeo Museum parking', zh: '海女博物馆停车场', ja: '海女博物館の駐車場', vi: 'Bãi đỗ xe Bảo tàng Hải nữ' },
    { id: 'p-jimi', lat: 33.4998, lng: 126.8918, busy: -0.3, ko: '지미봉 입구 주차 공간', en: 'Jimibong trailhead parking', zh: '地尾峰入口停车处', ja: '地尾峰登山口の駐車スペース', vi: 'Chỗ đỗ xe lối lên Jimibong' },
  ],
  // 자전거 대여소 (실제 가게) — 지도 레이어 '자전거 대여소', 체험·맛집 > 편의시설, 자전거 코스 화면에 함께 나옴
  // · 2026년 12월 인터넷 자료로 찾은 곳입니다. 영업 여부·시간·요금은 바뀔 수 있으니 운영 전 전화로 확인하세요.
  // · hours: [여는 시각, 닫는 시각] · closed: 쉬는 요일 · ebike: 전기자전거 있음 · phone: 전화 · addr: 도로명 주소 · src: 정보 출처
  // · lat/lng: 가게 소개 페이지의 지도 위치
  // · 세화·하도·종달 쪽 대여점은 찾지 못했습니다. 국토부 자전거행복나눔(bike.go.kr)의 해맞이해안로 안내에 '세화삼천리자전거 ☏064-783-2253'이
  //   있지만 주소가 없어 지도에 넣지 않았습니다 (INFO 에 전화만 안내).
  bikes: [
    { id: 'bike-gimnyeong', lat: 33.5577, lng: 126.7553, hours: ['09:00', '18:00'], closed: [], ebike: true,
      phone: '010-6833-3696', addr: '제주시 구좌읍 김녕로21길 13',
      src: 'waug.com/ko/activities/113492 · kkday · creatrip (주소가 21길 13 / 23 으로, 시간이 09~18시 / 08~21시로 출처마다 다름)',
      ko: { name: '김녕왕발통', note: '전기자전거 · 전동킥보드 · 전동바이크 · ☎ 010-6833-3696 · 시간은 출처마다 달라 전화 확인' },
      en: { name: 'Gimnyeong Wangbaltong', note: 'E-bikes · e-scooters · electric bikes · ☎ 010-6833-3696 · hours vary by source, call first' },
      zh: { name: '金宁王发桶（Wangbaltong）', note: '电动自行车 · 电动滑板车 · 电动车 · ☎ 010-6833-3696 · 营业时间各处说法不一，请先致电' },
      ja: { name: '金寧ワンバルトン', note: '電動アシスト自転車 · 電動キックボード · 電動バイク · ☎ 010-6833-3696 · 営業時間は情報により異なるので要電話確認' },
      vi: { name: 'Gimnyeong Wangbaltong', note: 'Xe đạp điện · xe scooter điện · xe máy điện · ☎ 010-6833-3696 · giờ mở cửa mỗi nguồn ghi khác, nên gọi trước' } },
    { id: 'bike-woljeong', lat: 33.5522, lng: 126.7911, hours: ['10:00', '19:00'], closed: [], ebike: false,
      phone: '0507-1366-5083', addr: '제주시 구좌읍 월정1길 3',
      src: '야놀자(구 트리플) 쓩쓩 렌탈 숍 월정리 점',
      ko: { name: '쓩쓩 렌탈 숍 월정리점', note: '자전거 · 킥보드 · ☎ 0507-1366-5083' },
      en: { name: 'Ssyungssyung Rental Shop, Woljeong-ri', note: 'Bikes · kick scooters · ☎ 0507-1366-5083' },
      zh: { name: 'Ssyungssyung租赁店 月汀里店', note: '自行车 · 滑板车 · ☎ 0507-1366-5083' },
      ja: { name: 'シュンシュン・レンタルショップ 月汀里店', note: '自転車 · キックボード · ☎ 0507-1366-5083' },
      vi: { name: 'Cửa hàng thuê xe Ssyungssyung – Woljeong-ri', note: 'Xe đạp · xe scooter · ☎ 0507-1366-5083' } },
  ],
  // 클린하우스 (마을 쓰레기 배출 장소): 하도리·세화리 해안도로 근처 '예시' 위치. 실제 위치는 제주시 클린하우스 현황으로 바꿀 것
  cleanhouses: [
    { id: 'ch-sehwa-port', lat: 33.5262, lng: 126.8575, ko: '세화포구 클린하우스', en: 'Sehwa Port clean house', zh: '细花浦口清洁屋', ja: '細花浦口のクリーンハウス', vi: 'Điểm đổ rác cảng Sehwa' },
    { id: 'ch-sehwa-museum', lat: 33.5243, lng: 126.8660, ko: '세화리 해안도로(해녀박물관 앞) 클린하우스', en: 'Sehwa-ri coast road clean house (by the Haenyeo Museum)', zh: '细花里海岸路清洁屋（海女博物馆前）', ja: '細花里海岸道路のクリーンハウス（海女博物館前）', vi: 'Điểm đổ rác đường biển Sehwa-ri (trước Bảo tàng Hải nữ)' },
    { id: 'ch-hado-byeol', lat: 33.5228, lng: 126.8925, ko: '하도리 별방진 앞 클린하우스', en: 'Hado-ri clean house by Byeolbangjin', zh: '下道里别防镇前清洁屋', ja: '下道里・別防鎮前のクリーンハウス', vi: 'Điểm đổ rác Hado-ri cạnh Byeolbangjin' },
    { id: 'ch-hado-beach', lat: 33.5150, lng: 126.8968, ko: '하도해변 입구 클린하우스', en: 'Hado Beach entrance clean house', zh: '下道海边入口清洁屋', ja: '下道ビーチ入口のクリーンハウス', vi: 'Điểm đổ rác lối vào bãi biển Hado' },
  ],
  // 무장애 길: 턱·계단이 적은 길 (예시)
  paths: [
    { id: 'bf-sehwa', ko: '세화해변 ~ 해녀박물관 해안길', en: 'Sehwa Beach – Haenyeo Museum shore path', zh: '细花海边～海女博物馆海岸路', ja: '細花ビーチ〜海女博物館の海岸道', vi: 'Đường biển Sehwa – Bảo tàng Hải nữ',
      pts: [[33.5254, 126.8597], [33.5250, 126.8612], [33.52428, 126.86291]] },
    { id: 'bf-woljeong', ko: '월정리해변 산책로', en: 'Woljeong-ri beach promenade', zh: '月汀里海边步道', ja: '月汀里ビーチの遊歩道', vi: 'Đường dạo bãi biển Woljeong-ri',
      pts: [[33.5566, 126.7935], [33.5563, 126.7958], [33.5560, 126.7980]] },
  ],
};

// ── 체험 & 로컬 맛집·카페 ──
// ⚠️ 예시 데이터입니다 (가게 이름·메뉴·시간 모두). 실제 운영 중인 곳의 정보로 바꾸세요.
// · slots: 오늘 체험 시작 시각 · booking: reserve 예약 필수 | walkin 현장 접수 | both 둘 다 · closed: 쉬는 요일 (0=일 … 6=토)
// · hours: [여는 시각, 닫는 시각]
window.LOCAL = {
  experiences: [
    { id: 'exp-tewak', emoji: '🟠', lat: 33.5246, lng: 126.8640, duration: 40, slots: ['10:30', '14:00'], booking: 'both', closed: [1],
      ko: { name: '미니 테왁 만들기', desc: '해녀의 부표 테왁을 작은 열쇠고리로 만들어요' },
      en: { name: 'Mini tewak craft', desc: 'Make a key ring shaped like a haenyeo’s tewak float' },
      zh: { name: '迷你浮球“特瓦克”制作', desc: '把海女的浮球做成小钥匙扣' },
      ja: { name: 'ミニ・テワク作り', desc: '海女の浮き「テワク」を小さなキーホルダーに' },
      vi: { name: 'Làm phao tewak mini', desc: 'Làm móc khóa hình phao tewak của hải nữ' } },
    { id: 'exp-sup', emoji: '🏄', lat: 33.5575, lng: 126.7610, duration: 60, slots: ['10:00', '13:00', '16:00'], booking: 'reserve', closed: [],
      ko: { name: '김녕 바다 패들보드', desc: '얕고 맑은 김녕 바다에서 강사와 함께 타는 패들보드' },
      en: { name: 'Gimnyeong paddleboarding', desc: 'Stand-up paddleboarding with an instructor on the clear, shallow Gimnyeong sea' },
      zh: { name: '金宁海上桨板', desc: '在清澈的浅海上跟着教练玩桨板' },
      ja: { name: '金寧の海でパドルボード', desc: '浅く澄んだ金寧の海でインストラクターと楽しむSUP' },
      vi: { name: 'Chèo ván đứng ở Gimnyeong', desc: 'Chèo ván đứng cùng huấn luyện viên trên biển Gimnyeong nông và trong' } },
  ],
  food: [
    { id: 'food-jeonbok', type: 'food', emoji: '🐚', lat: 33.5260, lng: 126.8590, hours: ['09:00', '19:00'], closed: [],
      ko: { name: '해녀의 집 전복죽', menu: '전복죽 · 성게미역국' }, en: { name: 'Haenyeo house abalone porridge', menu: 'Abalone porridge · sea-urchin seaweed soup' },
      zh: { name: '海女之家鲍鱼粥', menu: '鲍鱼粥 · 海胆海带汤' }, ja: { name: '海女の家のアワビ粥', menu: 'アワビ粥 · ウニわかめスープ' }, vi: { name: 'Cháo bào ngư nhà hải nữ', menu: 'Cháo bào ngư · canh rong biển nhím biển' } },
    { id: 'food-market', type: 'food', emoji: '🧺', lat: 33.5250, lng: 126.8580, hours: ['08:00', '14:00'], closed: [],
      ko: { name: '세화오일장 먹거리', menu: '빙떡 · 호떡 · 해산물 (장날만)' }, en: { name: 'Sehwa market stalls', menu: 'Bingtteok · hotteok · seafood (market days only)' },
      zh: { name: '细花五日集市小吃', menu: '冰饼 · 糖饼 · 海鲜（仅赶集日）' }, ja: { name: '細花五日市の屋台', menu: 'ピントック · ホットク · 海産物（市の日のみ）' }, vi: { name: 'Quầy ăn chợ phiên Sehwa', menu: 'Bánh bingtteok · hotteok · hải sản (chỉ ngày phiên chợ)' } },
    { id: 'cafe-woljeong', type: 'cafe', emoji: '☕', lat: 33.5565, lng: 126.7950, hours: ['10:00', '20:00'], closed: [],
      ko: { name: '월정 바다 카페', menu: '구좌 당근 주스 · 바다 라떼' }, en: { name: 'Woljeong seaside café', menu: 'Gujwa carrot juice · ocean latte' },
      zh: { name: '月汀海边咖啡馆', menu: '旧左胡萝卜汁 · 大海拿铁' }, ja: { name: '月汀の海辺カフェ', menu: '旧左にんじんジュース · 海のラテ' }, vi: { name: 'Cà phê biển Woljeong', menu: 'Nước ép cà rốt Gujwa · latte biển' } },
    { id: 'cafe-pyeongdae', type: 'cafe', emoji: '🥕', lat: 33.5340, lng: 126.8365, hours: ['10:00', '18:00'], closed: [3],
      ko: { name: '평대 당근 카페', menu: '당근 케이크 · 당근 주스' }, en: { name: 'Pyeongdae carrot café', menu: 'Carrot cake · carrot juice' },
      zh: { name: '坪岱胡萝卜咖啡馆', menu: '胡萝卜蛋糕 · 胡萝卜汁' }, ja: { name: '坪岱にんじんカフェ', menu: 'キャロットケーキ · にんじんジュース' }, vi: { name: 'Cà phê cà rốt Pyeongdae', menu: 'Bánh cà rốt · nước ép cà rốt' } },
    { id: 'food-jongdal', type: 'food', emoji: '🐟', lat: 33.4960, lng: 126.9085, hours: ['11:00', '20:00'], closed: [2],
      ko: { name: '종달리 바당 식당', menu: '고등어구이 · 갈치조림' }, en: { name: 'Jongdal-ri seaside diner', menu: 'Grilled mackerel · braised hairtail' },
      zh: { name: '终达里海边食堂', menu: '烤青花鱼 · 炖带鱼' }, ja: { name: '終達里の海辺食堂', menu: 'サバ焼き · タチウオの煮付け' }, vi: { name: 'Quán biển Jongdal-ri', menu: 'Cá thu nướng · cá hố kho' } },
  ],
};

// ── 히든 스팟 (숨은 포토존) — 사람 많은 곳을 피해 한적한 곳으로 발길을 나누는 미션 ──
// · 지도에는 '?' 자물쇠로 숨겨져 있다가, radius(m) 안에 들어가거나 지도 레이어 창의 [히든 스팟 발견 테스트]로 열림
// ⚠️ 예시 장소이며 좌표는 대략입니다. 현장에서 실제로 한적하고 사진 찍기 좋은 곳을 골라 바꾸세요.
window.HIDDEN_SPOTS = [
  {
    id: 'hidden-windmill', emoji: '🌬️', lat: 33.5505, lng: 126.8110, radius: 40, points: 200,
    ko: { name: '풍차 아래 바람 언덕', hint: '행원과 평대 사이, 풍력발전기가 바다에 가장 가까이 선 곳', story: '커다란 날개가 머리 위로 지나가는 소리가 들려요. 풍차와 바다를 한 장에 담아 보세요.' },
    en: { name: 'Windy Hill under the Turbines', hint: 'Between Haengwon and Pyeongdae, where a turbine stands closest to the sea', story: 'You can hear the huge blades sweep overhead. Fit the turbine and the sea in one frame.' },
    zh: { name: '风车下的风之丘', hint: '杏源和坪岱之间，风力发电机离海最近的地方', story: '能听到巨大的叶片从头顶划过的声音。把风车和大海拍进同一张照片吧。' },
    ja: { name: '風車の下の風の丘', hint: '杏源と坪岱の間、風車がいちばん海に近く立つ場所', story: '大きな羽根が頭の上を通る音が聞こえます。風車と海を一枚に収めてみて。' },
    vi: { name: 'Đồi gió dưới cối xoay', hint: 'Giữa Haengwon và Pyeongdae, nơi cối điện gió đứng sát biển nhất', story: 'Bạn nghe được tiếng cánh quạt khổng lồ lướt qua đầu. Hãy chụp cối gió và biển trong cùng một khung hình.' },
  },
  {
    id: 'hidden-reeds', emoji: '🌾', lat: 33.4975, lng: 126.9045, radius: 40, points: 200,
    ko: { name: '종달리 갈대 너머 지미봉', hint: '종달리 바닷가 습지, 갈대 사이로 지미봉이 보이는 자리', story: '가을이면 은빛 갈대가 바람에 눕고, 그 너머로 지미봉이 솟아 있어요. 해 질 녘이 가장 고와요.' },
    en: { name: 'Jimibong beyond the Jongdal Reeds', hint: 'The wetland by Jongdal-ri shore, where Jimibong rises above the reeds', story: 'In autumn silver reeds bow in the wind with Jimibong rising behind. Loveliest at sunset.' },
    zh: { name: '终达里芦苇后的地尾峰', hint: '终达里海边湿地，从芦苇间望见地尾峰的地方', story: '秋天银色的芦苇随风低伏，后面耸立着地尾峰。傍晚最美。' },
    ja: { name: '終達里の葦の向こうの地尾峰', hint: '終達里の海辺の湿地、葦の間から地尾峰が見える場所', story: '秋には銀色の葦が風になびき、その向こうに地尾峰がそびえます。夕暮れがいちばんきれい。' },
    vi: { name: 'Jimibong sau rặng lau Jongdal', hint: 'Vùng đất ngập nước ven biển Jongdal-ri, nơi thấy Jimibong qua rặng lau', story: 'Mùa thu, lau bạc rạp mình trong gió, phía sau là Jimibong sừng sững. Đẹp nhất lúc hoàng hôn.' },
  },
];

// ── 해녀 삼춘의 이야기 (오디오북) ──
// ⚠️ 실존 인물의 인터뷰가 아니라, 해녀 문화 자료를 바탕으로 재구성한 '가상의 이야기'입니다 (화면에도 표시).
//    실제 해녀 삼춘 인터뷰를 녹음하게 되면 이 글과 목소리를 바꾸세요.
window.SAMCHUN = [
  {
    id: 'sanggun', emoji: '🤿', tagKind: 'heritage',
    ko: { name: '상군 해녀 삼춘', tag: '유네스코 인류무형문화유산 · 제주해녀문화', quote: '바당은 욕심 내민 안 되여. 숨 한 번만큼만 가져오는 거주.',
      story: '해녀는 실력에 따라 상군, 중군, 하군으로 나뉘어요. 상군은 깊은 바다까지 들어가 숨을 오래 참는 사람이지요. 그래도 아무리 잘하는 해녀도 숨이 다하면 올라와야 해요. 욕심을 부려 숨을 넘기면 바다에서 못 나오니까요. 그래서 우리는 숨 한 번만큼만 바다에서 얻는다고 말해요.' },
    en: { name: 'The Master Diver', tag: 'UNESCO Intangible Heritage · Jeju Haenyeo culture', quote: 'Never be greedy at sea. Take only what one breath allows.',
      story: 'Haenyeo are ranked sanggun, junggun and hagun by skill. A sanggun dives deepest and holds her breath longest. Yet even the best diver must surface when her breath runs out — push past it and the sea won’t let you go. So we say: take from the sea only as much as one breath allows.' },
    zh: { name: '上军海女长辈', tag: '联合国教科文组织人类非物质文化遗产 · 济州海女文化', quote: '在海里不能贪心，只取一口气能取的。',
      story: '海女按本事分为上军、中军、下军。上军能潜到最深、憋气最久。可再厉害的海女，气用完了也得上来。贪心多待，就出不了海了。所以我们说，在海里只取一口气能取到的东西。' },
    ja: { name: '上軍の海女のおばあさん', tag: 'ユネスコ無形文化遺産 · 済州海女文化', quote: '海で欲張っちゃいけないよ。ひと息の分だけもらうのさ。',
      story: '海女は腕前によって上軍・中軍・下軍に分かれます。上軍はいちばん深く潜り、いちばん長く息をこらえる人。でもどんなに上手な海女でも、息が尽きたら上がらなきゃいけません。欲張って息を越えたら、海から戻れなくなるからね。だから私たちは、ひと息の分だけ海からもらうと言うんです。' },
    vi: { name: 'Bà hải nữ thượng quân', tag: 'Di sản phi vật thể UNESCO · Văn hóa hải nữ Jeju', quote: 'Ở biển không được tham. Chỉ lấy bằng một hơi thở thôi.',
      story: 'Hải nữ chia thành thượng quân, trung quân, hạ quân theo tay nghề. Thượng quân lặn sâu nhất, nín thở lâu nhất. Nhưng dù giỏi đến đâu, hết hơi là phải ngoi lên. Tham mà quá hơi thì biển không trả mình về. Nên chúng tôi nói: chỉ lấy từ biển bằng một hơi thở thôi.' },
  },
  {
    id: 'bulteok', emoji: '🔥', tagKind: 'life',
    ko: { name: '불턱에서 배운 삼춘', tag: '해녀 공동체 · 불턱', quote: '물질은 불턱에서 배왔주. 선배 말 한마디가 목숨이었어.',
      story: '어릴 때 처음 바다에 나가면 불턱에서 언니들 이야기를 들었어요. 오늘은 어느 바다밭에 전복이 많은지, 어느 여 근처는 물살이 센지. 불을 쬐며 몸을 녹이는 동안 그런 이야기가 오갔지요. 불턱은 우리 해녀들의 학교이자 마을 회의장이었어요.' },
    en: { name: 'The Diver Taught at the Bulteok', tag: 'Haenyeo community · Bulteok', quote: 'I learned to dive at the bulteok. One word from an elder could save your life.',
      story: 'When I first went to sea as a girl, I listened to the older divers at the bulteok — which sea field had abalone today, which rocks had strong currents. Those stories passed around while we warmed ourselves by the fire. The bulteok was our school and our village meeting hall.' },
    zh: { name: '在不特学艺的长辈', tag: '海女共同体 · 不特', quote: '下海的本事是在不特学的，前辈一句话就是一条命。',
      story: '小时候第一次下海，就在不特听姐姐们讲话：今天哪片海田鲍鱼多，哪块礁石附近水流急。大家围着火取暖时，这些话就传开了。不特是我们海女的学校，也是村里的会议场。' },
    ja: { name: 'プルトクで学んだおばあさん', tag: '海女の共同体 · プルトク', quote: '海の仕事はプルトクで覚えた。先輩のひと言が命綱だったよ。',
      story: '小さい頃はじめて海に出たとき、プルトクで先輩たちの話を聞きました。今日はどの海の畑にアワビが多いか、どの岩のそばは潮が速いか。火にあたって体を温めながら、そんな話が行き交ったものです。プルトクは私たち海女の学校で、村の会議場でもありました。' },
    vi: { name: 'Bà học nghề ở bulteok', tag: 'Cộng đồng hải nữ · Bulteok', quote: 'Nghề lặn tôi học ở bulteok. Một lời của người đi trước là cả mạng sống.',
      story: 'Lần đầu ra biển hồi nhỏ, tôi ngồi ở bulteok nghe các chị kể: hôm nay ruộng biển nào nhiều bào ngư, mỏm đá nào nước xiết. Vừa sưởi lửa cho ấm người, chuyện vừa truyền tai nhau. Bulteok là trường học và cũng là nơi họp làng của hải nữ chúng tôi.' },
  },
  {
    id: 'sumbi', emoji: '🫧', tagKind: 'heritage',
    ko: { name: '숨비소리 내는 삼춘', tag: '해녀의 소리 · 숨비소리', quote: '호오이— 그 소리 나믄 살아서 올라온 거라.',
      story: '물속에서 숨을 참다가 물 위로 올라오면, 참았던 숨을 한꺼번에 내쉬어요. 그때 휘파람 같은 소리가 나는데 그게 숨비소리예요. 바다 위에서 그 소리가 들리면 옆의 해녀들도 아, 저 사람 무사히 올라왔구나 하고 안심하지요. 테왁은 우리가 어디 있는지 알려 주는 표시였고요.' },
    en: { name: 'The Sumbisori Whistle', tag: 'Voice of the haenyeo · Sumbisori', quote: 'Hoo-ee— when you hear that, she’s come up alive.',
      story: 'After holding our breath underwater, we surface and let it all out at once. It makes a whistling sound — that’s sumbisori. When the others hear it across the water they know you’re safe. And the orange tewak float showed everyone where each of us was.' },
    zh: { name: '发出“嘘比声”的长辈', tag: '海女之声 · 嘘比声', quote: '呼——听到这个声音，就是活着上来了。',
      story: '在水里憋着气，浮出水面时一口气全吐出来，会发出像口哨一样的声音，那就是“嘘比声”。海面上听到这声音，旁边的海女就放心了：她平安上来了。浮球“特瓦克”也是告诉大家我们在哪里的标记。' },
    ja: { name: 'スムビソリのおばあさん', tag: '海女の声 · スムビソリ', quote: 'ホーイ——その音がしたら、生きて上がってきたってことさ。',
      story: '水の中で息をこらえて、水面に上がったら一気に吐き出します。そのとき口笛のような音が出る、それがスムビソリです。海の上でその音が聞こえると、そばの海女たちも「無事に上がってきた」と安心するんです。テワクは、私たちがどこにいるかを知らせる目印でもありました。' },
    vi: { name: 'Bà và tiếng sumbisori', tag: 'Tiếng của hải nữ · Sumbisori', quote: 'Hoo-ii— nghe tiếng ấy là người đã ngoi lên còn sống.',
      story: 'Nín thở dưới nước, ngoi lên mặt biển là thở ra một hơi dài. Lúc ấy phát ra tiếng như huýt sáo — đó là sumbisori. Nghe tiếng ấy trên mặt nước, các hải nữ bên cạnh mới yên tâm: chị ấy lên an toàn rồi. Còn phao tewak là dấu cho mọi người biết mình đang ở đâu.' },
  },
];

// GPS 스탬프 투어
// · spots: 스탬프를 찍는 명소 id (SPOTS 의 id). 이 순서대로 스탬프북에 놓임
// · radius: 이 거리(m) 안에 들어오면 자동으로 스탬프. GPS 오차가 maxAccuracy(m)보다 크면 기다림
//   해변·오름처럼 넓은 곳이 많아서 숨비소리길(20m)보다 넓게 잡음
// · rewards: 다 모으면 주는 쿠폰. 가게 이름·혜택 글자는 js/i18n.js 의 reward.<id>.* 에 있음
//   ⚠️ 지금 가게 이름·혜택은 예시입니다. 실제 제휴 가게와 혜택을 정한 뒤 바꾸세요.
//   ⚠️ 명소 좌표가 대략이라 판정이 어긋날 수 있습니다. 현장에서 좌표를 고친 뒤 운영하세요.
window.STAMP_TOUR = {
  radius: 80,
  maxAccuracy: 60,
  spots: ['gimnyeongport', 'gimnyeong', 'woljeong', 'pyeongdae', 'sehwa', 'sehwamarket', 'museum', 'jongdal'],
  couponDays: 30,
  rewards: [
    { id: 'cafe', emoji: '☕', color: '#1f7fb3' },
    { id: 'omegi', emoji: '🥕', color: '#e0559b' },
    { id: 'gyul', emoji: '🍊', color: '#f08a24' },
  ],
};

// 숨비해안로 퀴즈 (명소마다 O/X 1개)
// · answer: 'O' 또는 'X' · points: 맞히면 주는 포인트 (퀴즈마다 한 번만)
// ⚠️ 공식 안내·언론 기사를 바탕으로 쓴 초안입니다. 운영 전에 한 번 더 확인하세요.
window.QUIZZES = [
  {
    id: 'q-road', spot: 'gimnyeong', answer: 'O', points: 100,
    ko: { hook: '이 길의 이름', q: '숨비해안로라는 이름은 해녀가 물 위로 올라와 숨을 내쉬는 소리, 숨비소리에서 왔다.',
      story: '정답이에요! 숨비해안로는 해녀의 \'숨비\'와 해안로를 합친 이름이에요. 2025년 11월, 국토교통부가 처음 뽑은 \'대한민국 관광도로\' 여섯 곳 가운데 하나가 되었답니다.' },
    en: { hook: 'Where the name comes from', q: 'The Sumbi Coastal Road is named after sumbisori, the sound a haenyeo makes when she surfaces and breathes out.',
      story: 'Correct! The name joins the haenyeo’s “sumbi” with “coastal road”. In November 2025 it became one of the first six roads named a Korea Tourism Road by the Ministry of Land.' },
    zh: { hook: '这条路的名字', q: '“Sumbi海岸路”的名字来自海女浮出水面呼气时发出的声音——Sumbi声。',
      story: '答对了！这个名字把海女的“Sumbi”和“海岸路”合在了一起。2025年11月，它成为韩国国土交通部首批选定的六条“大韩民国观光道路”之一。' },
    ja: { hook: 'この道の名前', q: 'スムビ海岸路という名前は、海女が水面に上がって息を吐く音「スムビソリ」から来ている。',
      story: '正解！海女の「スムビ」と「海岸路」を合わせた名前です。2025年11月、国土交通部が初めて選んだ「大韓民国観光道路」6か所のひとつになりました。' },
    vi: { hook: 'Tên của con đường', q: 'Tên Đường ven biển Sumbi bắt nguồn từ sumbisori — tiếng thở ra của hải nữ khi ngoi lên mặt nước.',
      story: 'Chính xác! Tên đường ghép chữ "sumbi" của hải nữ với "đường ven biển". Tháng 11/2025, đây là một trong sáu con đường đầu tiên được Bộ Đất đai Hàn Quốc chọn làm "Đường du lịch Hàn Quốc".' },
  },
  {
    id: 'q-museum', spot: 'sehwamarket', answer: 'O', points: 100,
    ko: { hook: '해녀들이 일어선 날', q: '1932년 해녀항일운동은 세화 장날에 하도리 해녀들의 시위로 시작되었다.',
      story: '정답이에요! 1932년 1월 7일 세화 장날, 하도리 해녀 300여 명이 일제의 수탈에 맞서 첫 시위를 벌였어요. 해녀어업조합이 해녀들의 몫을 빼앗는 기관이 되어 버렸기 때문이에요. 해녀박물관 입구의 기념탑이 바로 그 해녀들을 기려요.' },
    en: { hook: 'The day the divers rose up', q: 'The 1932 Haenyeo Anti-Japanese Movement began with a protest by Hado divers on Sehwa market day.',
      story: 'Correct! On 7 January 1932, Sehwa market day, about 300 Hado-ri divers held the first protest against colonial exploitation — the divers’ fishing cooperative had become a tool for taking their earnings. The memorial at the Haenyeo Museum entrance honours them.' },
    zh: { hook: '海女们站起来的那一天', q: '1932年海女抗日运动，是从细花赶集日下道里海女的示威开始的。',
      story: '答对了！1932年1月7日细花赶集日，下道里300多名海女为反抗日本的掠夺举行了第一次示威。因为海女渔业组合变成了夺走海女收入的机构。海女博物馆入口的纪念塔就是为纪念她们而建的。' },
    ja: { hook: '海女たちが立ち上がった日', q: '1932年の海女抗日運動は、細花の市の日に下道里の海女たちのデモから始まった。',
      story: '正解！1932年1月7日、細花の市の日に、下道里の海女300人余りが日本の収奪に抗して最初のデモを行いました。海女漁業組合が海女の取り分を奪う機関になってしまったからです。海女博物館入口の記念塔は、その海女たちをたたえています。' },
    vi: { hook: 'Ngày các hải nữ đứng lên', q: 'Phong trào kháng Nhật của hải nữ năm 1932 bắt đầu bằng cuộc biểu tình của hải nữ Hado vào ngày chợ Sehwa.',
      story: 'Chính xác! Ngày 7/1/1932, phiên chợ Sehwa, khoảng 300 hải nữ làng Hado đã biểu tình lần đầu chống sự bóc lột của Nhật, vì hợp tác xã hải nữ đã thành công cụ tước đoạt thu nhập của họ. Tháp tưởng niệm ở lối vào Bảo tàng Hải nữ tôn vinh các bà.' },
  },
  {
    id: 'q-baruk', spot: 'gimnyeongport', answer: 'O', points: 100,
    ko: { hook: '바다 놀이의 이름', q: '제주에서 \'바릇잡이\'는 물 빠진 바닷가에서 보말·게 같은 바다 생물을 잡는 일을 말한다.',
      story: '정답이에요! 제주말로 \'바릇\'은 바다에서 나는 것, \'바릇잡이\'는 물이 빠졌을 때 바위 틈에서 보말이나 게를 잡는 일이에요. 물이 다시 들어오기 전에 꼭 나와야 해요.' },
    en: { hook: 'A sea game’s name', q: 'In Jeju, “bareutjabi” means catching sea creatures like sea snails and crabs on the shore at low tide.',
      story: 'Correct! In Jeju dialect “bareut” means things from the sea, and “bareutjabi” is catching sea snails or crabs between the rocks at low tide. Always come back before the tide returns.' },
    zh: { hook: '海边游戏的名字', q: '在济州，“Bareutjabi”指退潮时在海边捉海螺、螃蟹等海洋生物。',
      story: '答对了！济州话里“Bareut”是海里出产的东西，“Bareutjabi”就是退潮时在礁石缝里捉海螺或螃蟹。一定要在涨潮前回到岸上。' },
    ja: { hook: '海遊びの名前', q: '済州で「パルッチャビ」とは、潮が引いた海辺で巻貝やカニなどの生きものをとることをいう。',
      story: '正解！済州の言葉で「パルッ」は海でとれるもの、「パルッチャビ」は引き潮のときに岩の間で巻貝やカニをとることです。潮が満ちる前に必ず戻りましょう。' },
    vi: { hook: 'Tên một trò chơi biển', q: 'Ở Jeju, “bareutjabi” là bắt ốc, cua và sinh vật biển trên bờ khi thủy triều xuống.',
      story: 'Chính xác! Tiếng Jeju “bareut” là những thứ từ biển, còn “bareutjabi” là bắt ốc, cua trong khe đá lúc triều xuống. Nhớ quay vào bờ trước khi triều lên nhé.' },
  },
  {
    id: 'q-woljeong', spot: 'woljeong', answer: 'O', points: 100,
    ko: { hook: '바닷가 이름 풀이', q: '월정(月汀)은 \'달이 머무는 바닷가\'라는 뜻으로 풀이한다.',
      story: '맞아요! 달 월(月)에 물가 정(汀), 달빛이 머무는 물가라는 뜻으로 풀이해요. 밤에 오면 이름처럼 바다 위에 달빛이 길게 비쳐요.' },
    en: { hook: 'What the name means', q: 'Woljeong (月汀) is read as “the shore where the moon stays.”',
      story: 'True! Wol (月) means moon and jeong (汀) means shore. Come at night and, just like the name, moonlight stretches across the water.' },
    zh: { hook: '海边名字的含义', q: '“月汀”被解释为“月亮停留的海边”。',
      story: '答对了！“月”是月亮，“汀”是水边，意思是月光停留的海边。晚上来的话，就像名字一样，月光会长长地映在海面上。' },
    ja: { hook: '浜の名前の意味', q: '月汀（ウォルジョン）は「月がとどまる海辺」という意味だとされる。',
      story: 'その通り！「月」に水辺の「汀」で、月の光がとどまる水辺という意味です。夜に来ると、名前のとおり海の上に月明かりが長く映ります。' },
    vi: { hook: 'Ý nghĩa cái tên', q: 'Woljeong (月汀) được hiểu là “bờ biển nơi trăng dừng lại”.',
      story: 'Đúng rồi! Wol (月) là trăng, jeong (汀) là bến nước. Đến vào ban đêm, đúng như cái tên, ánh trăng trải dài trên mặt biển.' },
  },
  {
    id: 'q-carrot', spot: 'pyeongdae', answer: 'O', points: 100,
    ko: { hook: '구좌의 특산물', q: '구좌는 화산재가 섞인 흙에서 자라는 당근으로 이름난 곳이다.',
      story: '정답이에요! 물이 잘 빠지는 화산 흙에서 자란 구좌 당근은 달고 단단하기로 유명해요. 겨울이 수확 철이라 그때 오면 밭마다 당근을 캐는 모습을 볼 수 있어요.' },
    en: { hook: 'Gujwa’s specialty', q: 'Gujwa is famous for carrots grown in soil mixed with volcanic ash.',
      story: 'Correct! Grown in well-drained volcanic soil, Gujwa carrots are known for being sweet and firm. Winter is harvest time, when you can see carrots being dug up in the fields.' },
    zh: { hook: '旧左的特产', q: '旧左以在混有火山灰的土壤里种出的胡萝卜而闻名。',
      story: '答对了！在排水良好的火山土里长大的旧左胡萝卜又甜又结实。冬天是收获季，来的话能看到田里正在挖胡萝卜。' },
    ja: { hook: '旧左の特産品', q: '旧左は、火山灰のまじった土で育つにんじんで有名な所だ。',
      story: '正解！水はけのよい火山の土で育つ旧左のにんじんは、甘くてしっかりしていることで有名です。冬が収穫期なので、その頃に来ると畑でにんじんを掘る様子が見られます。' },
    vi: { hook: 'Đặc sản Gujwa', q: 'Gujwa nổi tiếng với cà rốt trồng trên đất lẫn tro núi lửa.',
      story: 'Chính xác! Trồng trên đất núi lửa thoát nước tốt, cà rốt Gujwa nổi tiếng ngọt và chắc. Mùa đông là mùa thu hoạch, đến lúc ấy bạn sẽ thấy người ta nhổ cà rốt khắp các ruộng.' },
  },
  {
    id: 'q-tewak', spot: 'sehwa', answer: 'X', points: 100,
    ko: { hook: '바다 위 주황색 공', q: '해녀가 물 위로 올라와 숨을 내쉴 때 나는 휘파람 같은 소리를 \'테왁\'이라고 한다.',
      story: '아쉽지만 틀렸어요! 그 소리는 \'숨비소리\'예요. 테왁은 바다 위에 띄워 두는 둥근 부표로, 해녀가 쉬거나 매달리고, 어디서 물질하는지 알려 주는 표시가 돼요. 세화 바다에서 주황색 테왁을 찾아보세요.' },
    en: { hook: 'The orange ball on the sea', q: 'The whistle-like sound a haenyeo makes when she surfaces and breathes out is called a “tewak.”',
      story: 'Not quite! That sound is “sumbisori.” A tewak is the round float a haenyeo leaves on the water to rest on and hold, and it shows where she is diving. Look for orange tewak off Sehwa Beach.' },
    zh: { hook: '海面上的橙色球', q: '海女浮出水面呼气时发出的口哨般的声音叫作“特瓦克（浮球）”。',
      story: '可惜答错了！那个声音叫“Sumbi声”。特瓦克是浮在海面上的圆形浮球，海女可以靠着休息、抓着它，也用来标示她在哪里作业。在细花的海面上找找橙色的特瓦克吧。' },
    ja: { hook: '海に浮かぶオレンジの玉', q: '海女が水面に上がって息を吐くときの口笛のような音を「テワク」という。',
      story: '残念、違います！その音は「スムビソリ」です。テワクは海に浮かべる丸い浮きで、海女が休んだりつかまったりし、どこで潜っているかを知らせる目印にもなります。細花の海でオレンジのテワクを探してみて。' },
    vi: { hook: 'Quả bóng cam trên biển', q: 'Tiếng huýt như sáo khi hải nữ ngoi lên thở ra được gọi là “tewak”.',
      story: 'Tiếc quá, sai rồi! Tiếng đó là “sumbisori”. Tewak là chiếc phao tròn thả trên mặt biển để hải nữ bám nghỉ, và để báo họ đang lặn ở đâu. Hãy tìm những chiếc tewak màu cam ngoài biển Sehwa nhé.' },
  },
  {
    id: 'q-unesco', spot: 'museum', answer: 'O', points: 100,
    ko: { hook: '세계가 인정한 해녀', q: '제주해녀문화는 2016년 유네스코 인류무형문화유산에 올랐다.',
      story: '맞아요! 2016년 11월, 제주해녀문화가 유네스코 인류무형문화유산에 이름을 올렸어요. 바다를 함께 지키는 공동체, 물질 기술, 해녀 노래와 굿까지 그 가치를 인정받았답니다.' },
    en: { hook: 'Recognised by the world', q: 'The Culture of Jeju Haenyeo was inscribed on UNESCO’s Intangible Cultural Heritage list in 2016.',
      story: 'True! In November 2016, the Culture of Jeju Haenyeo joined UNESCO’s list of Intangible Cultural Heritage — honouring the community that shares the sea, their diving skills, their songs and rituals.' },
    zh: { hook: '世界认可的海女', q: '济州海女文化于2016年被列入联合国教科文组织人类非物质文化遗产。',
      story: '答对了！2016年11月，济州海女文化被列入联合国教科文组织人类非物质文化遗产，共同守护大海的共同体、潜水技术、海女歌谣和祭祀都得到了认可。' },
    ja: { hook: '世界が認めた海女', q: '済州海女文化は2016年にユネスコ無形文化遺産に登録された。',
      story: 'その通り！2016年11月、済州海女文化がユネスコ無形文化遺産に登録されました。海をともに守る共同体、潜りの技術、海女の歌や祭祀までが認められたのです。' },
    vi: { hook: 'Hải nữ được thế giới công nhận', q: 'Văn hóa hải nữ Jeju được UNESCO ghi danh là Di sản văn hóa phi vật thể năm 2016.',
      story: 'Đúng rồi! Tháng 11/2016, văn hóa hải nữ Jeju được UNESCO ghi danh là Di sản văn hóa phi vật thể — tôn vinh cộng đồng cùng giữ biển, kỹ thuật lặn, những bài hát và nghi lễ của hải nữ.' },
  },
  {
    id: 'q-salt', spot: 'jongdal', answer: 'O', points: 100,
    ko: { hook: '종달리의 옛 일', q: '종달리는 옛날 바닷물로 소금을 만들던 소금밭으로 이름났던 마을이다.',
      story: '정답이에요! 종달리 바닷가에는 바닷물을 끌어와 소금을 만들던 소금밭이 있었어요. 지금은 사라졌지만, 마을 이야기 속에 \'소금 마을\'의 기억이 남아 있어요.' },
    en: { hook: 'Jongdal’s old trade', q: 'Jongdal-ri was once known for its salt fields, where salt was made from seawater.',
      story: 'Correct! Along Jongdal-ri’s shore there were salt fields where seawater was brought in to make salt. They are gone now, but the memory of the “salt village” lives on in local stories.' },
    zh: { hook: '终达里的旧行当', q: '终达里过去以用海水制盐的盐田而闻名。',
      story: '答对了！终达里海边曾有引海水晒盐的盐田。如今虽已消失，但“盐村”的记忆仍留在村里的故事中。' },
    ja: { hook: '終達里の昔の仕事', q: '終達里は、昔は海水で塩をつくる塩田で知られた村だ。',
      story: '正解！終達里の海辺には、海水を引き込んで塩をつくる塩田がありました。今はなくなりましたが、「塩の村」の記憶は村の話の中に残っています。' },
    vi: { hook: 'Nghề xưa của Jongdal', q: 'Jongdal-ri từng nổi tiếng với ruộng muối làm muối từ nước biển.',
      story: 'Chính xác! Ven biển Jongdal-ri từng có ruộng muối dẫn nước biển vào để làm muối. Nay ruộng đã không còn, nhưng ký ức về “làng muối” vẫn sống trong chuyện kể của làng.' },
  },
  {
    id: 'q-byeolbang', spot: 'byeolbangjin', answer: 'O', points: 100,
    ko: { hook: '하도리의 옛 이름', q: '별방진은 조선 중종 때 왜구를 막으려고 쌓은 성이다.',
      story: '맞아요! 1510년(중종 5년) 제주목사 장림이 우도 근처에 자주 나타나던 왜구를 막으려고 김녕에 있던 방호소를 이곳으로 옮겨 쌓았어요. 별방은 하도리의 옛 이름이랍니다.' },
    en: { hook: 'Hado’s old name', q: 'Byeolbangjin was built in the reign of King Jungjong of Joseon to keep out Japanese pirates.',
      story: 'True! In 1510, Jeju governor Jang Rim moved the Gimnyeong garrison here to stop pirates who kept appearing near Udo. “Byeolbang” is the old name of Hado-ri.' },
    zh: { hook: '下道里的旧名', q: '别防镇是朝鲜中宗时期为抵御倭寇而修筑的城。',
      story: '答对了！1510年（中宗五年），济州牧使张林为抵御常在牛岛附近出没的倭寇，把金宁的防护所迁到这里修筑。“别防”就是下道里的旧名。' },
    ja: { hook: '下道里の昔の名前', q: '別防鎮は朝鮮の中宗の時代、倭寇を防ぐために築かれた城である。',
      story: 'その通り！1510年（中宗5年）、済州牧使の張林が牛島近くにたびたび現れる倭寇を防ぐため、金寧の防護所をここへ移して築きました。「別防」は下道里の昔の名前です。' },
    vi: { hook: 'Tên xưa của Hado', q: 'Byeolbangjin được xây dưới thời vua Jungjong triều Joseon để ngăn cướp biển Nhật.',
      story: 'Đúng rồi! Năm 1510, mục sứ Jeju Jang Rim dời đồn phòng thủ Gimnyeong về đây để chặn cướp biển hay xuất hiện gần đảo Udo. "Byeolbang" là tên xưa của làng Hado.' },
  },
  {
    id: 'q-tokki', spot: 'tokkiseom', answer: 'X', points: 100,
    ko: { hook: '토끼는 어디에?', q: '토끼섬이라는 이름은 섬에 산토끼가 많이 살아서 붙었다.',
      story: '아쉽지만 틀렸어요! 여름에 문주란 꽃이 섬을 하얗게 덮으면 멀리서 하얀 토끼처럼 보여서 토끼섬이라고 불러요. 우리나라 유일의 문주란 자생지라 천연기념물로 보호받아요.' },
    en: { hook: 'Where are the rabbits?', q: 'Tokkiseom (Rabbit Island) got its name because many wild rabbits live there.',
      story: 'Not quite! In summer, white crinum lilies cover the island, and from afar it looks like a white rabbit. It is Korea’s only native crinum-lily habitat and a protected natural monument.' },
    zh: { hook: '兔子在哪里？', q: '兔子岛的名字是因为岛上住着很多野兔。',
      story: '可惜答错了！夏天文殊兰的白花盖满小岛，远远望去像一只白兔，所以叫兔子岛。这里是韩国唯一的文殊兰自生地，被列为天然纪念物。' },
    ja: { hook: 'ウサギはどこ？', q: 'トッキ島（ウサギ島）という名前は、島に野ウサギがたくさん住んでいるからついた。',
      story: '残念、違います！夏にハマユウ（文珠蘭）の白い花が島をおおうと、遠くから白いウサギのように見えるのでこう呼ばれます。韓国で唯一の自生地として天然記念物に指定されています。' },
    vi: { hook: 'Thỏ ở đâu?', q: 'Đảo Thỏ (Tokkiseom) có tên vì trên đảo có nhiều thỏ rừng.',
      story: 'Tiếc quá, sai rồi! Mùa hè hoa náng trắng phủ kín đảo, nhìn từ xa giống một chú thỏ trắng nên gọi là Đảo Thỏ. Đây là nơi hoa náng mọc tự nhiên duy nhất ở Hàn Quốc, được bảo vệ là di tích thiên nhiên.' },
  },
  {
    id: 'q-jimi', spot: 'jimibong', answer: 'O', points: 100,
    ko: { hook: '섬의 꼬리', q: '지미봉의 \'지미\'는 제주 땅의 꼬리, 곧 섬의 동쪽 끝이라는 뜻으로 풀이한다.',
      story: '정답이에요! 땅 지(地)에 꼬리 미(尾), 제주 섬의 끝자락에 있는 오름이라는 뜻이에요. 정상에 오르면 우도와 성산일출봉이 손에 잡힐 듯 보여요.' },
    en: { hook: 'The island’s tail', q: 'The “jimi” in Jimibong is read as “the tail of the land” — the eastern end of Jeju.',
      story: 'Correct! Ji (地, land) plus mi (尾, tail): an oreum at the tip of the island. From the top, Udo and Seongsan Ilchulbong look close enough to touch.' },
    zh: { hook: '岛的尾巴', q: '地尾峰的“地尾”被解释为济州土地的尾巴，也就是岛的东端。',
      story: '答对了！“地”是土地，“尾”是尾巴，意思是位于济州岛尽头的山丘。登上山顶，牛岛和城山日出峰近在眼前。' },
    ja: { hook: '島のしっぽ', q: '地尾峰の「地尾」は、済州の地のしっぽ、つまり島の東の端という意味だとされる。',
      story: '正解！「地」は土地、「尾」はしっぽ。済州島の端にあるオルムという意味です。頂上に登ると、牛島と城山日出峰が手に取るように見えます。' },
    vi: { hook: 'Cái đuôi của đảo', q: 'Chữ "jimi" trong Jimibong được hiểu là "đuôi của đất" — tức mũi phía đông của Jeju.',
      story: 'Chính xác! Ji (地, đất) và mi (尾, đuôi): ngọn oreum ở chót đảo. Lên đỉnh, đảo Udo và Seongsan Ilchulbong như ở ngay trước mắt.' },
  },
  {
    id: 'q-manjang', spot: 'manjanggul', answer: 'O', points: 100,
    ko: { hook: '세계가 인정한 동굴', q: '만장굴은 유네스코 세계자연유산 \'제주 화산섬과 용암동굴\'에 들어 있다.',
      story: '맞아요! 2007년 한라산, 성산일출봉과 함께 거문오름 용암동굴계가 세계자연유산이 되었고, 만장굴은 그 대표 동굴이에요. 공개 구간 끝에는 높이 약 7.6m의 용암석주가 있어요.' },
    en: { hook: 'A cave the world recognises', q: 'Manjanggul is part of the UNESCO World Natural Heritage “Jeju Volcanic Island and Lava Tubes”.',
      story: 'True! In 2007 the Geomunoreum lava tube system became World Natural Heritage along with Hallasan and Seongsan Ilchulbong, and Manjanggul is its best-known cave. At the end of the open section stands a lava column about 7.6 m tall.' },
    zh: { hook: '世界认可的洞窟', q: '万丈窟属于联合国教科文组织世界自然遗产“济州火山岛和熔岩洞”。',
      story: '答对了！2007年，拒文岳熔岩洞窟系与汉拿山、城山日出峰一起成为世界自然遗产，万丈窟是其中的代表洞窟。开放区段尽头有一根高约7.6米的熔岩石柱。' },
    ja: { hook: '世界が認めた洞窟', q: '万丈窟はユネスコ世界自然遺産「済州火山島と溶岩洞窟群」に含まれている。',
      story: 'その通り！2007年、漢拏山・城山日出峰とともに拒文オルム溶岩洞窟系が世界自然遺産になり、万丈窟はその代表的な洞窟です。公開区間の奥には高さ約7.6mの溶岩石柱があります。' },
    vi: { hook: 'Hang động thế giới công nhận', q: 'Manjanggul thuộc Di sản Thiên nhiên Thế giới UNESCO "Đảo núi lửa và các ống dung nham Jeju".',
      story: 'Đúng rồi! Năm 2007, hệ thống hang dung nham Geomunoreum cùng núi Hallasan và Seongsan Ilchulbong trở thành Di sản Thiên nhiên Thế giới; Manjanggul là hang tiêu biểu nhất. Cuối đoạn mở cửa có cột dung nham cao khoảng 7,6 m.' },
  },
];
// 앱에서 뺀 명소(SPOTS_OFF)의 퀴즈는 숨김 — 명소를 되살리면 퀴즈도 같이 돌아옴
window.QUIZZES = window.QUIZZES.filter((q) => !q.spot || window.SPOTS.some((s) => s.id === q.spot));

// 캐릭터 꾸미기 아이템 (포인트로 해금)
// · slot: hat 모자 · bird 머리 위 새 · prop 소품   · price: 해금 포인트 (0 = 기본 제공)
// · 그림은 app.js 의 CLOSET_SVG, 이름은 js/i18n.js 의 item.<id>
// 해녀 물안경과 물구덕(바구니)을 더 싸게 — 해녀 마을 아이템을 먼저 모으도록
window.CLOSET_ITEMS = [
  { id: 'leaf', slot: 'hat', price: 0 },
  { id: 'goggles', slot: 'hat', price: 100 },
  { id: 'canola', slot: 'hat', price: 150 },
  { id: 'camellia', slot: 'hat', price: 200 },
  { id: 'sparrow', slot: 'bird', price: 0 },
  { id: 'bulbul', slot: 'bird', price: 120 },
  { id: 'whiteeye', slot: 'bird', price: 180 },
  { id: 'nobird', slot: 'bird', price: 0 },
  { id: 'noprop', slot: 'prop', price: 0 },
  { id: 'mulgudeok', slot: 'prop', price: 150 },
  { id: 'gyul', slot: 'prop', price: 200 },
];
// 포인트 얻는 곳: 퀴즈 정답(퀴즈마다 points) · 스탬프 하나당 아래 값 (한 번만)
window.POINTS = { perStamp: 50 };

// 이용 안내 (체험·맛집 탭 > 편의시설 아래) — 공식 사이트·언론 보도 기준, 바뀔 수 있으니 방문 전 확인
window.INFO = [
  { title: '숨비해안로', body: '김녕해수욕장 ~ 종달 두문포 교차로, 약 24.77km. 2025년 11월 국토교통부 \'대한민국 관광도로\'로 지정되었습니다. 전체는 차(약 1시간, 들르는 시간 빼고)나 자전거로, 마음에 드는 구간은 걸어서 둘러보세요.' },
  { title: '해녀박물관', body: '관람 09:00~18:00 (매표 17:00까지). 매주 월요일·1월 1일·설날·추석 휴관. 어른 1,100원, 청소년 500원 (도외 개인 기준), 12세 이하·65세 이상 무료. 문의 064-782-9898.' },
  { title: '세화오일장 · 만장굴', body: '세화민속오일시장은 날짜 끝자리가 5·0인 날 오전에 열립니다. 만장굴은 운영 시간·휴관일·관람료가 바뀔 수 있으니 제주 세계유산본부 누리집에서 확인하세요.' },
  { title: '자전거 빌리기', body: '김녕왕발통(김녕, ☎ 010-6833-3696)과 쓩쓩 렌탈 숍 월정리점(월정, ☎ 0507-1366-5083)이 해안로 서쪽에 있습니다. 국토부 자전거행복나눔에는 세화삼천리자전거(☎ 064-783-2253)도 안내되어 있습니다. 세화·종달 쪽에는 반납할 곳이 없을 수 있으니 빌린 곳으로 돌아오는 계획을 세우세요. 영업 시간은 바뀔 수 있으니 미리 전화하세요.' },
  { title: '안전하게 달리기', body: '해안로는 차와 자전거, 걷는 사람이 함께 쓰는 길입니다. 갓길에 함부로 세우지 말고 주차장을 이용하세요. 바람이 센 날은 자전거가 밀릴 수 있습니다.' },
  { title: '해녀 예절', body: '불턱과 탈의장은 지금도 해녀들의 일터입니다. 물질을 방해하지 말고, 해녀분을 찍을 때는 꼭 먼저 허락을 구하세요. 해산물 채취는 마을 어촌계 허가 없이 할 수 없습니다.' },
];
