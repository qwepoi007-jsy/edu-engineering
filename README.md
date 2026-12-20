# 에듀-엔지니어 리딩랩 통합 사이트

세종과학예술영재학교 2026 독서인문교육 교원학습공동체 「에듀-엔지니어 리딩랩」의 사이트 묶음을 한 저장소로 합친 것입니다. 서버·로그인 없는 정적 HTML입니다.

## 주소 구성

| 주소 | 내용 | 원래 위치 |
|---|---|---|
| `/` | 기술공학 독서 안내 (책 고르기·책 찾기·읽고 쓰기·탐구 실험실·수업 자료) | engineering-reading `/` |
| `/hub/` | 리딩랩 전체 안내 (세 입구·공동체 성과·전체 지도) | 새로 만듦 |
| `/read-link/` | READ:LINK 독서 흐름과 공학 수업 사례 | engineering-reading `/read-link/` |
| `/read-link/exam` | 공학개론 1회고사 문제 소개 (교사 탭의 채점 원칙은 뺌) | engineering-reading |
| `/read-link/worksheet` | 『침묵의 봄』 100분 활동지 (인쇄용) | engineering-reading |
| `/people-library/` | 사람책 도서관 | engineering-reading |
| `/shelf/` | 공학 서가 (`#g-예스24번호`로 책 상세 바로 열기 가능) | engineering_book `/` |

## 묶음 띠

모든 페이지 `<body>` 바로 뒤에 한 줄이 있습니다.

```html
<script src="/bundle-nav.js" data-site="guide" defer></script>
```

사이트 이름·번호·색을 바꿀 때는 `bundle-nav.js`의 `SITES`만 고칩니다(허브 `/hub/`의 색 변수도 같은 값). 브라우저는 이 파일을 5분만 저장하므로(`_headers`), 고친 뒤 5분 안에 모든 페이지에 반영됩니다. 띠는 인쇄할 때 보이지 않습니다.

## 지킬 조건

- 학생 실명·학번을 넣지 않습니다(학생 A/B 익명 표기).
- 서버·로그인 기능 없이 정적 파일만 씁니다.
- 숫자는 기준 자리(허브에 출처 표기)부터 고칩니다.
- 『교사 탭』 잠금은 보안이 아닙니다. 소스에서 볼 수 있으므로 공개해도 되는 내용만 둡니다.

## 배포

Cloudflare Workers에서 이 저장소를 연결하면 `wrangler.jsonc` 설정대로 폴더 전체가 정적 파일로 올라갑니다(`.assetsignore`에 적힌 파일 제외).
