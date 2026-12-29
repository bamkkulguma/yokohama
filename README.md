# 🗺️ 요코하마 미식·사케 지도 (밤꿀구마 · Yokohama Map)

예지의 요코하마 여행용 모바일 우선 인터랙티브 지도. 아오모리 지도(`work/bamkkulguma-aomori/`)와 같은 모듈 구조를 쓰고,
아래 UX 변경을 반영한 **배포 바로 가능한 산출물** 폴더입니다. (아직 GitHub에 배포하지 않음)

- 대상 URL: `https://bamkkulguma.github.io/yokohama/` (배포 대상 저장소: `bamkkulguma/yokohama`)
- 소스 작업 폴더: `work/yokohama-map/` (빌드 스크립트·리서치·스크린샷은 그쪽에)

## 파일 구성

```
index.html          화면 뼈대
styles.css          크림 모눈종이 테마 · 모바일 플랫 스택 / 데스크톱 2단 레이아웃
config.js           CITY_CONFIG (도시 전환 · 지역 7 · 카테고리 9 · 색 · 문구)
app.js              UI 로직 (필터·정렬·오늘 휴무·검색·저장/가봤어요·랜덤·Leaflet 핀 연동·뒤로가기)
data/places.js      window.PLACES_DATA.yokohama = [ …80곳… ]
data/places.json    같은 데이터의 JSON 판 (city, count, places[])
images/             가게 사진 79장 (400×400 크롭) + 카테고리 플레이스홀더 SVG 9장(ph-*.svg)
```

## 데이터 (2026-12-29 기준)

- 총 **80곳**
  - **예지 Google Maps 저장 목록 61곳 전부 포함** (`work/saved-maps/yokohama-saved.json`)
    - Google place preview에서 받은 `googleRating` / `googleReviews` / `mapsUrl`(cid 링크) / 사진 / 영업시간을 그대로 붙였어요.
    - 단, UI에는 **`★ 내 저장` 배지·필터·폴더를 모두 제거**(사용자 요청 "내저장은떼버려") — 61곳은 다른 곳과 똑같은 맛집 카드로 보여요.
  - **큐레이션 추가 19곳**: 다이이치테이, 만푸쿠, 요코하마 한텐, 피오시티, 미야코바시 상점가, 홋피 센닌, 노게 하이볼, 타츠노코,
    요코하마 비어 UMAYA, 기요켄 본점, 미카와야 CIAL, 킨파이 주점, 다카시마야 명주매장, 중앙도매시장 본장,
    아카렌가 창고, bills, 에도세이 본점, 바이란 킨카쿠, 퐁파도르 모토마치 본점
- 지역(7): 요코하마 어디든 · 요코하마역·동카나가와(31) · 미나토미라이·사쿠라기초(7) · 간나이·노게(27) · 차이나타운·모토마치(9) · 요코하마 남부·교외(4) · 가나가와 기타(2)
- 카테고리(9): 전체 · 이자카야·스탠드바(21) · 사케·주판점(14) · 라멘(6) · 중화·몬자(11) · 고기·돈까스·양식(5) · 카페·디저트(15) · 시장·명소·기념품(5) · 숙소(3)
- 평점 표기: `구글 X.X (리뷰)` = 전부(저장 61곳 + 추가 19곳) · `타베로그 X.XX` = 확인된 곳만(第一亭 3.55, 萬福 3.49, ホッピー仙人 3.72)
- 사진: Google place preview 사진 목록에서 받아 400×400 크롭. 사진이 마땅치 않은 1곳(라이온즈맨션 반마치)은 카테고리 플레이스홀더.
- 전화 문의는 하지 않았고, 가게 연락처는 넣지 않았어요.
- 영업시간·정기휴무는 Google place preview(2026-12-29) 기준이며, 연말연시 휴무가 겹친 곳은 비워 두거나 설명에 적었어요. 폐점한 곳(시치린 야키니쿠 안안 요코하마기타구치점, 2026-11-30)은 이름에 표시.

## 기능 (아오모리 지도 + 이번 변경)

- 문장형 필터 `지금 [지역 ▾] 에서 [메뉴 ▾] 먹고 싶어` → **3열 아이콘 그리드** 바텀시트 (9타일 = 3×3, 선택 시 노란 배경 + 검정 테두리)
- 정렬 4종(번호/구글 평점/가격/가까운 순) · `오늘 휴무 빼기`(Asia/Tokyo) · 검색 · Leaflet 번호 핀(카테고리 색) · 핀↔카드 동기화
- **모바일 레이아웃 = 겹치지 않는 플랫 세로 스택**: 헤더 → 둥근 지도 카드(16px 라운드·그림자·`지도 접기/펴기`) → 12px 간격 → `모든 맛집 80곳` + 정렬/오늘 휴무 → 카드 목록 (목록이 지도 위로 올라오지 않음, 드래그 손잡이 없음)
- **데스크톱(≥960px)**: 왼쪽 스크롤 목록 + 오른쪽 고정 지도(100vh) — 아오모리와 동일
- **폴더 탭**: `음식별 | 동네별` 세그먼트 토글, 2열 파스텔 카드 + 상단에 3장의 사진이 부채꼴로 살짝 튀어나온 디자인 + 라벨·`N곳` + 평면 SVG 아이콘
- **랜덤 시트**: `오늘은 여기 어때요?` — 큰 라운드 사진, 이름, `카테고리 · 동네 · 구글/타베로그 평점`, `다시 뽑기`(흰색) / `여기로 갈래요`(검정 → 지도·카드로 이동)
- **저장 탭**: `내 요코하마 목록` + `가고 싶어요 N | 가봤어요 N` 세그먼트(둘 다 localStorage)
  - 카드의 하트 = 가고 싶어요, 저장 탭 카드의 `가봤어요?` 배지 = 가봤어요(누르면 가고 싶어요에서 이동)
  - 빈 화면: 큰 빨간 하트 + `가고 싶은 곳을 담아 보세요` + `폴더 둘러보기` 검정 버튼
- **도시 전환(헤더 `요코하마 ▾`)**: 아오모리 → `https://bamkkulguma.github.io/aomori/` 링크 · 요코하마(현재) · 구마모토 → `준비 중` 토스트
- Android 뒤로가기: 시트/검색/탭/필터/폴더 모드 상태를 `history.pushState`로 쌓아 한 단계씩 닫힘
- localStorage 키: `bamkkulguma-yokohama-want-v1`, `bamkkulguma-yokohama-been-v1`

## 배포 (아직 안 함)

```bash
# work/bamkkulguma-yokohama/ 를 bamkkulguma/yokohama 저장소 루트에 커밋·푸시 → Settings ▸ Pages ▸ Deploy from branch(main / root)
```

배포 후: 아오모리 지도(`work/bamkkulguma-aomori/config.js`)의 `cities.yokohama`를 `href: "https://bamkkulguma.github.io/yokohama/"`로 바꾸면
아오모리 헤더의 도시 전환에서 요코하마로 바로 넘어가요. (이번 작업에서는 아오모리 폴더를 건드리지 않았습니다.)

## 로컬 확인

```bash
python3 -m http.server 8000 --directory work/bamkkulguma-yokohama   # http://localhost:8000
LD_LIBRARY_PATH=/workspace/.pw-libs/usr/lib/x86_64-linux-gnu PLAYWRIGHT_BROWSERS_PATH=/workspace/.pw-browsers \
  python3 work/yokohama-map/test_map.py   # 모바일 390×844 + 데스크톱 1280×800 자동 점검 + 스크린샷
```
