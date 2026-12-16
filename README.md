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
- style.css는 레이아웃과 색상, orbit.js는 행성과 궤도 효과, page.js는 본문과 언어 전환을 담당합니다.

## 게시

GitHub Pages에서 main 브랜치의 루트 폴더를 배포 대상으로 사용합니다. 푸시 전에 공개할 연락처와 학업 정보를 확인하세요.

## 경험과 프로젝트 사진

1. 사진을 assets 폴더에 저장합니다. 파일명 예시는 eyeon.webp입니다.
2. content.js에서 해당 항목의 `photo:''`를 `photo:'assets/eyeon.webp'`로 바꿉니다.
3. 필요한 경우 같은 항목에 `photoAlt:['졸음 감지 화면','Drowsiness detection screen']`을 덧붙입니다. 생략하면 제목을 사용합니다.

사진이 로드된 항목에만 제목 옆에 ↗가 나타납니다. 마우스를 올리거나 Tab으로 선택하면 미리 볼 수 있고, 제목을 클릭하거나 터치하면 확대됩니다. Esc 또는 화면 클릭으로 닫습니다. 논문 그림은 기존 image 필드로 표시합니다.

## 지구

NASA Earth Observatory의 [Blue Marble Next Generation with Topography](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography/) 2004년 7월 합성 영상입니다. [원본](https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-topography/july/world.topo.200407.3x5400x2700.jpg)을 2560×1280 JPEG로 줄여 assets/earth.js에 담았습니다. 외부 API나 지도 타일 요청이 없습니다. 조명과 자전 속도는 화면 연출용입니다.

마우스 또는 터치로 좌우로 돌리거나, 지구에 초점을 맞추고 방향키를 누르세요. Home 키로 초기 위치에 돌아갑니다. 세로 스와이프는 스크롤로 유지됩니다.

## 태양계와 은하 배경

홈에서 한 화면 정도 스크롤하면 지구와 달에서 태양계 전경까지 시야가 넓어집니다. 한 화면을 더 내리면 태양이 나선팔 속 별 하나로 작아지며 은하 전체가 보입니다. 이력서에서는 은하가 화면 왼쪽에 고정됩니다. 운영체제에서 동작 줄이기를 켜면 확대·축소 구간을 건너뜁니다.

galaxy.js는 태양을 나선팔 안에 두고, 태양계와 주변 별에 같은 축소 비율을 적용합니다. 가까이에서는 별을 개별 좌표로 그리고, 멀리에서는 같은 별들을 미리 그려 둔 은하 전경을 사용합니다. 은하는 시각 효과로 제작했으며 별도 영상이나 외부 API를 사용하지 않습니다.

solar.js는 [NASA/JPL의 행성 궤도 요소와 계산식](https://ssd.jpl.nasa.gov/planets/approx_pos.html) 중 1800~2050년용 표 1을 사용합니다. 브라우저에서 페이지를 연 시점의 행성 위치를 근사하며 지구 위치에는 지구·달 질량중심을 사용합니다. 행성 크기와 궤도 간격은 화면에 맞춰 조정했습니다. 달의 위치, 태양의 광채, 토성 고리, 소행성대와 은하는 연출입니다.

assets/planets.js에는 다음 자료를 가로 256픽셀 JPEG로 줄여 넣었습니다. 일부 표면은 3D 모델을 위한 합성이나 상상도입니다.

- [달](https://svs.gsfc.nasa.gov/4720/) — NASA Goddard Scientific Visualization Studio, LRO / LROC
- [수성](https://science.nasa.gov/resource/mercury-3d-model/), [천왕성](https://science.nasa.gov/resource/uranus-3d-model/) — NASA Visualization Technology Applications and Development (VTAD), 3D 모델의 표면 지도
- [금성](https://science.nasa.gov/3d-resources/venus/), [화성](https://science.nasa.gov/3d-resources/mars/), [목성](https://science.nasa.gov/3d-resources/jupiter/), [토성](https://science.nasa.gov/3d-resources/saturn/) — NASA/JPL-Caltech, 금성은 마젤란 레이더 기반 지도이며 토성은 상상도입니다.
- [해왕성](https://science.nasa.gov/3d-resources/neptune/) — Don Davis and JPL/Caltech
