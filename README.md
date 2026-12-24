# 박현빈 자기소개 웹사이트

HTML, CSS, JavaScript만을 사용하여 제작한 자기 소개 웹사이트입니다. 외부 라이브러리나 프레임워크 없이 시맨틱 마크업, 반응형 레이아웃, 다크 모드, GitHub API 연동, 폼 유효성 검사 및 스크롤 인터랙션을 직접 구현했습니다.

## 배포 주소

- GitHub Pages: `https://binbin-ai.github.io/About_Me_Page/`

## 기술 스택

- **HTML5**: 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`) 기반 구조 설계
- **CSS3**: CSS 변수(`:root`), Flexbox, CSS Grid, Media Query, Transition
- **JavaScript (ES6+)**: `fetch` / `async-await`, DOM 조작, `localStorage`, `IntersectionObserver`
- **API**: GitHub REST API (`users/binbin-ai/repos`)

## 폴더 구조

```text
.
├── index.html
├── README.md
├── css/
│   ├── style.css       # 전체 레이아웃, 다크 모드 변수, 폼, 반응형 스타일
│   ├── common.css      # 로딩/빈 목록/에러 상태 메시지 공통 스타일
│   └── card.css        # 프로젝트 카드 Grid 배치 및 카드 UI 스타일
├── js/
│   ├── common.js       # XSS 방어(escapeHTML), 상태 메시지 제어(setState) 유틸리티
│   └── app.js          # 다크 모드, 햄버거 메뉴, GitHub API 연동, 폼 검증, 스크롤 인터랙션
└── images/
    └── my_picture.jpg  # 프로필 이미지
```

## 주요 구현 기능

### 1. 원페이지 시맨틱 구성
- **Header**: 상단 고정(`position: sticky`), 섹션 이동 내비게이션, 다크 모드 토글 버튼, 모바일 햄버거 버튼
- **Hero**: 인사말 및 `#Projects` 섹션으로 이동하는 바로가기 버튼
- **About**: 원형 프로필 이미지(`border-radius: 50%`, `object-fit: cover`) 및 자기소개
- **Skills**: 보유 기술 스택(Digital Forensics, Reverse Engineering, Kali Linux, Python, C, CPP, JavaScript, Flask, Sqlite) 배지 목록
- **Projects**: GitHub API 기반 프로젝트 카드 목록
- **Contact**: 이름, 이메일, 메시지 입력 폼 및 실시간 유효성 검사
- **Footer**: 저작권 표기, GitHub 및 이메일 링크

### 2. GitHub API 프로젝트 카드 연동
- `fetch`와 `async/await`를 이용해 공개 레포지토리를 최신 업데이트순(`sort=updated`)으로 조회합니다.
- 포크된 레포지토리를 필터링(`!repo.fork`)하여 본인 프로젝트만 `<article class="card">` 형태로 렌더링합니다.
- `setState` 함수를 통해 **로딩(`is-loading`)**, **성공(`done`)**, **빈 목록(`is-empty`)**, **에러(`is-error`, 403 호출 제한 및 HTTP 오류 포함)** 4가지 상태를 화면에 표시합니다.
- 외부 데이터 렌더링 시 `escapeHTML` 함수를 적용하여 XSS를 방지하고, 외부 링크에 `target="_blank" rel="noopener noreferrer"`를 적용했습니다.

### 3. 다크 모드 및 상태 유지
- `:root`와 `body.dark`에 CSS 변수를 정의하여 배경, 카드, 텍스트, 테두리, 포인트 버튼 색상을 일괄 전환합니다.
- 사용자가 선택한 테마를 `localStorage`에 저장하여 새로고침이나 재방문 시에도 설정이 유지됩니다.

### 4. 반응형 디자인 및 모바일 햄버거 메뉴
- `768px` 이하 뷰포트에서 `@media` 쿼리를 통해 섹션 여백, 폰트 크기, About 영역 세로 배치 등을 모바일 환경에 맞게 조정합니다.
- 모바일 헤더의 햄버거 버튼(`#menu-btn`)으로 드롭다운 메뉴를 토글하며, 메뉴 항목 클릭 시 자동으로 닫히도록 구현했습니다.
- 프로젝트 카드는 CSS Grid의 `repeat(auto-fill, minmax(min(300px, 100%), 1fr))`을 사용해 화면 너비에 따라 자동으로 열 수가 조절되고 줄바꿈됩니다.

### 5. Contact 폼 유효성 검사
- `input` 이벤트를 통해 입력 중 실시간으로 유효성을 검사하고, `submit` 이벤트 시 전체 필드를 재검증합니다.
- 검증 항목: 이름(필수, 2글자 이상), 이메일(필수, 정규식 형식 검사), 메시지(필수, 10글자 이상)
- 모든 조건을 통과하면 전송 완료 메시지를 표시하고 `contactForm.reset()`으로 입력창을 초기화합니다.

### 6. 스크롤 인터랙션
- `html { scroll-behavior: smooth; }` 및 `section { scroll-margin-top: 70px; }`으로 고정 헤더에 가리지 않는 부드러운 앵커 이동을 구현했습니다.
- `scroll` 이벤트를 감지해 일정 높이(300px) 이상 스크롤하면 우측 하단에 맨 위로 이동 버튼(`#scroll-top-btn`)이 나타납니다.
- `IntersectionObserver`를 활용해 각 섹션(`.reveal`)이 뷰포트에 진입할 때 페이드인 애니메이션이 실행됩니다.

## 실행 방법

1. 저장소를 클론하거나 파일을 다운로드합니다.
2. 프로젝트 루트의 `index.html`을 브라우저 또는 VS Code Live Server로 실행합니다.