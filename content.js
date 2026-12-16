// [한국어, English] 순서. 항목 추가 시 해당 rows의 객체 한 개를 복사하세요.
const profile = {
  email:'wh7707@gachon.ac.kr', github:'https://github.com/jwooo002',
  bio:['가천대학교 인공지능학과 조우영입니다.\n백엔드 서비스를 개발하고, 엣지 디바이스에서 비전 언어 모델을 효율적으로 실행하는 방법을 연구합니다.',
  'I study artificial intelligence at Gachon University. I build backend services and study how vision-language models run on resource-constrained devices.']
};
const sections = [
 {id:'education', title:'Education', nav:true, rows:[
  {date:'2021 —',title:['가천대학교 인공지능학과','Gachon University · B.S. in Artificial Intelligence'],detail:['학사과정  ·  평점 4.26 / 4.5  ·  석차 14 / 183  ·  2026년 1학기 기준','In progress  ·  GPA 4.26 / 4.5  ·  Rank 14 / 183 through Spring 2026']}
 ]},
 {id:'scholarships',title:'Scholarships',rows:[
  {date:'2021, 2022, 2025',title:['성적우수 장학금  ·  가천대학교, 4회','Academic Excellence Scholarship · Gachon University, 4 semesters']},
  {date:'2021',title:['SW중심대학 장학금  ·  가천대학교','SW-Centered University Scholarship · Gachon University']}
 ]},
 {id:'experience',title:'Experience',nav:true,rows:[
  {date:['2026.03 – 현재','2026.03 – Present'],photo:'',title:['가천대학교 INC Lab · 학부연구생','INC Lab, Gachon University · Undergraduate Researcher'],detail:['Raspberry Pi 4에서 경량 VLM 4종의 정확도, 메모리 사용량과 응답 시간을 비교했습니다.','Compared accuracy, memory use and latency across four lightweight vision-language models on a Raspberry Pi 4.']},
  {date:'2026.05 – 2026.08',photo:'',title:['성남고등학교 · AI 멘토','Seongnam High School · AI Mentor'],detail:['학생들의 시험 대비 AI 학습 도우미 기획부터 API 설계와 배포까지 지도했습니다. (20시간)','Mentored students for 20 hours as they designed and deployed a personalized AI study assistant.']},
  {date:'2026.01',photo:'',title:'University of Nevada, Las Vegas',detail:['한 달간 머신러닝과 딥러닝을 공부하고 자연어로 설명한 대상을 이미지에서 찾는 프로젝트를 진행했습니다.','Completed a one-month machine learning and deep learning program with a visual grounding project.']},
  {date:'2025.09 – 2025.12',photo:'',title:['카카오엔터프라이즈 SW아카데미','Kakao Enterprise Software Academy'],detail:['시스템 아키텍처와 데이터 관리를 공부하고 두 팀 프로젝트에서 백엔드를 맡았습니다.','Studied systems architecture and data management and built backend services for two team projects.']},
  {date:'2022.01 – 2023.01',photo:'',title:['세영코딩연구소학원 · C언어 강사','Seyoung Coding Institute · C Instructor'],detail:['초·중·고등학생과 성인에게 C언어를 가르쳤습니다.','Taught C programming to school students and adults.']}
 ]},
 {id:'skills',title:'Skills',rows:[
  {date:'Languages',title:'Java, Kotlin, Python, SQL, C'},
  {date:'Backend',title:'Spring Boot, PostgreSQL, MySQL, MongoDB, Redis'},
  {date:'Tools',title:'Linux, Docker, Kubernetes, Helm, Argo CD'}
 ]},
 {id:'publications',title:'Publications',nav:true,rows:[
  {date:'2026',title:['CPU 기반 엣지 환경의 공간 질의응답을 위한 경량 VLM 성능 분석','Performance Analysis of Lightweight VLMs for Spatial Question Answering on CPU-Based Edge Devices'],detail:['조우영, 이윤서, 최재혁  ·  대한전자공학회 추계학술대회 제출','Wooyoung Jo, Yunseo Lee, Jaehyuk Choi · Submitted to the IEIE Fall Conference'],image:'assets/latency.png',alt:['그림 3. 모델별 평균 응답 시간과 단계별 지연 비중','Figure 3. Mean latency by model and inference stage']}
 ]},
 {id:'projects',title:'Projects',nav:true,rows:[
  {date:'2025.09 – 2026.06',photo:'',title:['EYE:ON · 온디바이스 졸음 감지','EYE:ON · On-device drowsiness detection'],detail:['팀장으로 기획과 Android 앱, 백엔드 개발을 맡았습니다. 웹 화면 일부를 구현하고 전체 API 연동과 프론트엔드·백엔드 배포를 담당했습니다. 개발 전반에 생성형 AI를 활용했습니다.','Led planning, Android and backend development. Built part of the web UI, integrated all web APIs and deployed both services. Used generative AI throughout development.'],tech:'Kotlin, CameraX, MediaPipe, Spring Boot'},
  {date:'2025.07 – 2026.02',photo:'',title:['도룸도룸 · 기숙사 룸메이트 매칭','DorumDorum · Roommate matching'],detail:['실시간 채팅과 알림을 구현하고 DB 연결 점유 시간을 줄이기 위해 트랜잭션 범위를 조정했습니다.','Implemented real-time chat and notifications and adjusted transaction boundaries to limit database connection use.'],tech:'Java, Spring Boot, MySQL, MongoDB, Redis'},
  {date:'2025.11 – 2025.12',photo:'',title:['Vibot · 사내 문서 질의응답','Vibot · Internal document Q&A'],detail:['챗봇이 참고할 문서를 S3에 직접 업로드하거나 웹페이지에서 추출해 등록하는 기능을 구현했습니다.','Built direct S3 uploads and web page extraction for a chatbot’s document collection.'],tech:'Spring Boot, Amazon S3, Jsoup'},
  {date:'2025.09 – 2025.10',photo:'',title:['Loventure · 데이트 코스 추천','Loventure · Date itinerary recommendations'],detail:['게시글, 댓글, 이미지 API를 개발하고 배포 후 설정 서버에서 DB 연결 정보를 읽지 못하던 문제를 해결했습니다.','Built post, comment and image APIs and resolved a database configuration failure after deployment.'],tech:'Spring Boot, PostgreSQL, Spring Cloud Config'}
 ]}
];
