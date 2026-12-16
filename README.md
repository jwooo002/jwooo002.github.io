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

## 경험과 프로젝트 사진

1. 사진을 assets 폴더에 저장합니다. 파일명 예시는 eyeon.webp입니다.
2. content.js에서 해당 항목의 `photo:''`를 `photo:'assets/eyeon.webp'`로 바꿉니다.
3. 필요한 경우 같은 항목에 `photoAlt:['졸음 감지 화면','Drowsiness detection screen']`을 덧붙입니다. 생략하면 제목을 사용합니다.

사진이 로드된 항목에만 제목 옆에 ↗가 나타납니다. 마우스를 올리거나 Tab으로 선택하면 미리 볼 수 있고, 제목을 클릭하거나 터치하면 확대됩니다. Esc 또는 화면 클릭으로 닫습니다. 논문 그림은 기존 image 필드로 표시합니다.
