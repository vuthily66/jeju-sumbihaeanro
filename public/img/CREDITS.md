# 이미지 출처

> **원칙 (앱 주인 결정, 2026-12-20): 명소 사진과 유튜브 영상은 관광공사 것만 씁니다.**
> 그래서 위키미디어 사진 2장(해녀박물관·세화 바다), 공공누리 별방진 사진(제주특별자치도), 해녀박물관 유튜브 영상 2개를 뺐습니다.
> 지금 명소 사진은 없고, 사진이 없는 명소는 팀 영상이나 이모지로 보입니다.

| 파일 | 내용 | 쓰는 곳 | 만든 이 | 라이선스 |
|---|---|---|---|---|
| village.svg | 바다·현무암 해안·테왁·원담 일러스트 | 카메라 대체 화면 | 이 프로젝트에서 직접 그림 | 자유롭게 사용 |
| guide/character-sheet.webp | 숨비 가이드(해녀 캐릭터)·돌멩이 친구 캐릭터 시트 원본 | 아래 그림들의 원본 | 프로젝트 담당자 제공 | 프로젝트 담당자에게 확인 |
| guide/*.png | 숨비 가이드 포즈 4종(welcome·explain·point·caution)·돌멩이 친구 3종(dol-*) | 앱 곳곳 | 위 시트에서 배경을 지워 잘라 냄 | 위와 같음 |

## 관광공사 사진을 넣을 때

1. 관광공사 사진 누리집에서 사진을 받고, 그 사진의 이용 조건(공공누리 유형 등)을 확인합니다.
2. `img/spots/` 에 넣고(폭 2048px 정도), `js/data.js` 의 명소에 `image`·`credit`·`creditInfo` 를 적습니다.
   `creditInfo: { title, by, license, licenseUrl, src, changed }` 가 있으면 앱의 '사진·영상 출처' 화면과 명소 화면에 원본·라이선스 링크가 나옵니다.
3. `app/sw.js` 의 `APP_FILES` 에 사진 경로를 더하고 `VERSION` 을 올립니다.
4. 아래 표에 기록합니다.

| 파일 | 명소 | 원본 | 이용 조건 |
|---|---|---|---|
| (아직 없음) | | | |

## 확인이 필요한 그림

| 파일 | 확인 결과 |
|---|---|
| guide/*, hero-haenyeo.jpg, login-bg.jpg, splash-bg.jpg | **확인 필요**: 앱 주인이 준 그림. 누가 그렸는지(팀 직접 제작·외주·AI 생성·구매), 앱에 써도 되는 권리가 있는지 기록해 두세요 |
| village.svg, stonewall.svg, app/icons/* | 이 프로젝트에서 직접 그림 (tools/make-stonewall.ps1, tools/make-icons.ps1) |

# 영상 출처

## 앱에 넣은 영상 (`public/video/`)

모두 **우리 팀이 직접 촬영·편집한 영상**입니다 (앱 주인 확인, 2026-12-20). 명소의 `video` 로 연결되어 지도 카드와 명소 화면 맨 위에서 재생됩니다.

| 파일 | 명소 |
|---|---|
| gimnyeong-fishery-center.mp4 | 김녕수산문화복합센터 |
| gimnyeong-beach.mp4 | 김녕해수욕장 |
| woljeong-beach.mp4 | 월정리해변 |
| pyeongdae-beach.mp4 | 평대해변 |
| sehwa-beach.mp4, sehwa-market.mp4 | 세화해변·세화오일시장 |
| haenyeo-museum.mp4 | 제주해녀박물관 |
| jongdal-beach.mp4 | 종달 두문포 |

- 영상 속 배경음악·얼굴이 보이는 사람이 있다면, 음악 사용 권리와 촬영 동의도 팀에서 챙겨 두세요.

## 유튜브 영상 (앱에 파일 없음)

관광공사 공식 채널 영상만 넣습니다. 지금은 없습니다.
넣을 때는 `js/data.js` 의 `VIDEOS` 에 적고 명소에 `videos: ['아이디']` 를 붙이면, 명소 화면의 '영상으로 보기'에 썸네일이 나오고 누를 때만 유튜브 퍼가기 플레이어(youtube-nocookie.com)로 재생합니다.

## 홈 첫 카드 그림

- `stonewall.svg`: 현무암 돌담 그림. `tools/make-stonewall.ps1` 로 직접 그림 (출처 표기 필요 없음)
- `hero-haenyeo.jpg`: 돌담 위 해녀 그림. 앱 주인이 준 그림에서 해녀 부분만 잘라 씀
- `login-bg.jpg`: 로그인 화면 배경 (달밤의 하도리 바다·밭담길·해녀 그림). 앱 주인이 준 그림
- `splash-bg.jpg`: 스플래시 배경 (오름·바다·테왁·해녀·돌담 그림). 앱 주인이 준 그림
