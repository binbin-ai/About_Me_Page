const darkBtn = document.querySelector("#dark-btn");

const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll("#nav-menu a");

const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#user-name");
const emailInput = document.querySelector("#user-email");
const messageInput = document.querySelector("#user-message");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const formResult = document.querySelector("#form-result");

const GITHUB_API_URL = 'https://api.github.com/users/binbin-ai/repos?sort=updated';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// 다크 모드 토글 기능(+ 로컬 스토리지 저장)
darkBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    darkBtn.textContent = isDark ? "라이트 모드" : "다크 모드";
})

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    darkBtn.textContent = "라이트 모드";
}

// 햄버거
menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// 모바일에서 메뉴 링크 클릭 시 드롭다운 자동 닫기
for (const link of navLinks) {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
    });
}

// api 호출 및 예외 처리
async function fetchProjects() {
    const project = document.querySelector("#project-list");
    setState(project, "loading", "불러오는 중입니다.");
    try {
        const res = await fetch(GITHUB_API_URL);

        if (!res.ok) { // HTTP 예외 처리
            if (res.status === 403) {
                throw new Error('GitHub API 호출 횟수 제한(시간당 60회)을 초과했습니다.');
            }
            throw new Error(`HTTP 에러 발생: ${res.status}`);
        }

        const repos = await res.json();

        // 포크된 레포지토리 제외
        const myRepos = repos.filter((repo) => !repo.fork);

        if (myRepos.length === 0) {
            setState(project, "empty", "레포지토리에 아무것도 존재하지 않습니다.");
            return;
        }

        setState(project, "done");
        renderCards(myRepos);
    } catch (error) {
        setState(project, "error", `프로젝트 로딩 실패(${error.message})`)
    }
}

fetchProjects();

// 프로젝트의 카드 그리기
function renderCards(infoList) {
    const project = document.querySelector("#project-list");
    project.innerHTML = "";

    for (const i of infoList) {
        const card = document.createElement("article");
        card.className = "card";

        const lang = i.language ?? "언어가 집계되지 않았습니다.";
        const updatedDate = i.updated_at ? i.updated_at.slice(0, 10) : "-";

        card.innerHTML = `
            <h3 class="repo-name">${escapeHTML(i.name)}</h3>
            <p class="repo-lang">주 사용 언어 : ${escapeHTML(lang)}</p>
            <p class="repo-up">업데이트 날짜 : ${escapeHTML(updatedDate)}</p>
            <p class="repo-link-wrap">
                <a href="${escapeHTML(i.html_url)}" target="_blank" rel="noopener noreferrer" class="repo-link">GitHub 바로가기 →</a>
            </p>
        `;

        project.appendChild(card);
    }

}

// Contact 부분 유효성 검사 등
function setFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    inputEl.classList.toggle("is-invalid", Boolean(message));
    return message === "";
}

function validateName() {
    const val = nameInput.value.trim();
    if (!val) return setFieldError(nameInput, nameError, "이름을 입력해 주세요.");
    if (val.length < 2) return setFieldError(nameInput, nameError, "이름은 2글자 이상 입력해 주세요.");
    return setFieldError(nameInput, nameError, "");
}

function validateEmail() {
    const val = emailInput.value.trim();
    if (!val) return setFieldError(emailInput, emailError, "이메일을 입력해 주세요.");
    if (!EMAIL_REGEX.test(val)) return setFieldError(emailInput, emailError, "올바른 이메일 형식이 아닙니다.");
    return setFieldError(emailInput, emailError, "");
}

function validateMessage() {
    const val = messageInput.value.trim();
    if (!val) return setFieldError(messageInput, messageError, "메시지를 입력해 주세요.");
    if (val.length < 10) return setFieldError(messageInput, messageError, "메시지는 10글자 이상 입력해 주세요.");
    return setFieldError(messageInput, messageError, "");
}

// 1. input 이벤트: 타이핑할 때마다 실시간 검사
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

// 2. submit 이벤트: 제출 시 전체 검증 후 초기화
contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // 브라우저 기본 폼 전송(페이지 새로고침) 차단
    formResult.textContent = "";

    // && 로 이어 쓰면 앞 조건이 false일 때 뒤 함수가 실행되지 않으므로 각각 실행 후 합산
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
        return;
    }

    formResult.textContent = `${nameInput.value.trim()}님, 메시지가 성공적으로 전송되었습니다.`;
    contactForm.reset();
});


// 스크롤 탑 버튼 (scroll 이벤트 + click 이벤트)
const scrollTopBtn = document.querySelector("#scroll-top-btn");

window.addEventListener("scroll", () => {
    const shouldShow = window.scrollY > 300;
    scrollTopBtn.classList.toggle("show", shouldShow);
}, { passive: true });

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// 스크롤 등장 애니메이션 (IntersectionObserver)
const revealSections = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target); // 한 번 등장한 섹션은 감시 해제
        }
    }
}, {
    threshold: 0.1
});

for (const section of revealSections) {
    revealObserver.observe(section);
}

