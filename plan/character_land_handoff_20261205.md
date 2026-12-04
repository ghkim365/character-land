# 캐릭터 랜드 작업 전달 (2026-12-05, Claude 데스크톱 → Claude Code)

대상 폴더: `E:\Antigravity\character_land`
받는 사람(선물 대상)은 **아이폰 사용자**이며, PC에서도 써야 한다.

## 0. 먼저 지킬 것
- 두 곳에서 같은 폴더를 작업했다. **고치기 전에 파일을 다시 읽고**, 이전에 읽은 내용으로 덮어쓰지 않는다.
- `index.html`과 `tab3_dex.html`은 **내용이 같은 파일**이다. 반드시 함께 고친다.
- `build_index.py`는 **실행하지 않는다.** 옛 틀로 `index.html`을 덮어쓴다. (`app.js`, `style.css`는 지금 화면에서 불러오지 않는다.)
- Git 저장소가 아니다. 수정 전 파일을 `backup_YYYYMMDD_이름` 폴더에 복사한다.

## 1. 이번에 새로 만든 파일
| 파일 | 내용 |
|---|---|
| `responsive.css` | PC·태블릿·작은 폰 배치, 아이폰 안전 영역 |
| `theme.js` | 테마 7종 (딸기 핑크·스카이 블루·포레스트 그린 / 어른용: 미드나이트·모던 차콜·빈티지 카페·블랙 골드) |
| `share.js` | 보물 공유 카드 (공유 창, 이미지 저장, 소개 글 복사) |
| `assets/vendor/jsQR.js` | QR 읽기, jsQR 1.4.0 (Apache-2.0) |
| `assets/stitch/dex_04_crop.jpg`, `dex_06_crop.jpg` | 잘라낸 도감 이미지 (원본 유지) |
| `plan/character_land_server_plan_20261205.md` | 서버형 커뮤니티 계획 초안 |

## 2. 고친 파일
- HTML 5개: `responsive.css`, `theme.js` 연결, 분홍 고정 그림자를 테마 색으로 교체
- `index.html` / `tab3_dex.html`: 도감 이미지·배지·분류·검색 수정, 남녀노소용 문구
- `tab2_treasure.html`: 어른도 어색하지 않은 문구, 스크립트 추가
- `tab4_trend.html`: 문구 두 곳, 둥근 모서리 클래스 수정
- `common.js`: 프로필 창에 테마·백업 메뉴
- `treasure.js`: 등록·수정·삭제, 촬영·앨범 사진, 구매 날짜·가격·상점·만남 소감, 최근 상점, 매장 QR, 공유, 댓글, 백업 내보내기·가져오기

## 3. 코드 규칙
**스크립트 순서**
- 공통: `assets/vendor/tailwind.js` → tailwind-config(인라인) → `theme.js`
- 도감: `data.js` → `common.js`
- 보물함: `assets/vendor/jsQR.js` → `share.js` → `treasure.js` → `common.js`

**색과 스타일**
- 색은 테마 토큰만 쓴다. 분홍 값을 직접 적지 않는다. 그림자는 `rgb(var(--c-shadow)/x)`, `rgb(var(--c-primary)/x)`.
- Tailwind가 넣는 클래스가 우선하므로 `responsive.css`에서는 `body > nav.fixed`, `body > main.relative`처럼 적는다.

**유지해야 하는 연결 지점**
- `common.js`: `button[aria-label="하트 알림"]`, `header .w-8.h-8.rounded-full.bg-primary`, `nav [data-path="user-profile"]`, `button[aria-label="즐겨찾기"]`, `#characterCardGrid`, `.character-card`, `#dexTotal`, `#wishCount`
- `common.js`가 글자로 찾는 곳: "인기 투표 진행중", "전문가 칼럼", "굿즈 리포트", "인형 외출(누이카츠) 사진 올리기", "최신순", "캐릭터별", "추억 더보기" (문구를 바꾸면 코드도 함께)
- `treasure.js`: `#treasureList`, `#treasureCount`, `#treasureListCount`, `#registerTreasureBtn`, `[data-path="register-treasure"]`

## 4. 저장 데이터 (바꾸면 기존 기록이 사라질 수 있음)
- 보물: `{id, updatedAt, name, char, type, date "YYYY.MM.DD", place, price(숫자|""), memo, photo(480px JPEG dataURL), shopLink, comments:[{id,name,text,at}]}`
- localStorage 키: `character_land_favorites`, `character_land_user_treasures`(+`_broken`), `character_land_report_like`, `character_land_poll_vote`, `character_land_theme`, `character_land_last_backup`, `character_land_nickname`
- 백업 파일: `{app:"character_land", version:1, exportedAt, treasures, favorites, theme, reportLike, pollVote}`. 가져오기는 합치기만 하고 지우지 않는다.
- `shopLink`는 http·https만 받는다. 사용자가 입력한 글은 HTML로 해석하지 않는다.

## 5. 확인한 것과 못 한 것
- 확인: 앱 안 브라우저에서 PC 폭과 아이폰 폭으로 기능 확인, 시험 데이터는 원래대로 복구
- 확인 못 함: **실제 아이폰**(안전 영역, 촬영, 텍스트 스캔, 실제 카메라 QR, 카톡·인스타·페북 공유, "파일에 저장"), Firefox
- 모던 차콜 테마는 적용되는 것만 확인. 공유 창 호출은 흉내 낸 상태로만 확인
- 댓글은 그 기기에만 저장된다. 친구가 댓글을 달려면 서버가 필요하다.

## 6. 남은 작업
- [x] 화면 문구: 우사기 '제초 3급' → 2급 (`index.html`, `tab3_dex.html`)
- [x] 화면 문구 확인: '대상 1위', '#하늘색빤쮸', 'CHOCOLATE', '읽는 시간 3분' (도감 두 파일)
- [x] 화면 문구 확인: '50주년', '수천만 명', '1/144', '1위의 제왕' (`tab1_brands.html`)
- [x] 화면 제목(title), 파비콘·홈 화면 아이콘, `user-scalable=no`, 10~11px 글자와 작은 터치 영역
- [x] H 드라이브 백업 완료 (2026-12-05, `H:\Antigravity\backup_com\character_land_latest`). 이후 변경분은 다시 백업
- [ ] 산리오 코리아 링크를 직접 눌러 확인

## 7. 사용자가 정해야 하는 것 (먼저 시작하지 않는다)
- 웹 배포와 아이폰 시험: **"나중에"** 로 보류함
- 캐릭터 이미지의 저작권·공개 범위
- 서버형 커뮤니티: 초대 코드 모임, 만 14세 이상, 카카오 로그인, 무료 구간 시작 여부

## 8. 실행과 되돌리기
- PC 실행: `run_character_land.bat` (http://localhost:8080/index.html), 종료는 `stop_character_land.bat`
- 이 세션의 수정 전 백업: `backup_20261205_ui1`, `_theme`, `_edit`, `_copy`, `_share`, `_shop`, `_qr`, `_history`

## 9. Claude Code 처리 결과 (2026-12-05)
- 6번의 화면 문구와 제목·아이콘·확대 설정·글자 크기·터치 영역 처리 완료. 산리오 링크 확인은 남음.
- 새 파일: `assets/icons/`. 수정 전 백업: `backup_20261205_text`, `backup_20261205_head`.
