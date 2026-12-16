# Wooyoung Jo

브라우저에서 index.html을 열면 빌드나 서버 없이 볼 수 있습니다.

## 이력 추가

content.js에서 해당 섹션의 rows 배열에 아래처럼 항목을 추가합니다. 최신 항목을 먼저 배치합니다.

```js
{date:'2027', title:['한글 제목','English title'], detail:['한글 설명','English description']},
```

- 두 언어에서 같은 문구는 문자열 하나만 사용합니다.
- tech는 기술 목록, url은 관련 링크, label은 링크 문구입니다.
- 논문 그림은 assets 폴더에 저장하고 image와 alt를 지정합니다.
- 새 섹션은 sections에 고유 id와 title, rows를 추가합니다. nav가 true면 상단 메뉴에도 표시됩니다.
- style.css는 레이아웃과 색상, particles.js는 입자 효과, page.js는 본문과 언어 전환을 담당합니다.

## 게시

GitHub Pages에서 main 브랜치의 루트 폴더를 배포 대상으로 사용합니다. 푸시 전에 공개할 연락처와 학업 정보를 확인하세요.
