const darkBtn = document.querySelector("#dark-btn");
const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll("#nav-menu a");
const GITHUB_API_URL = 'https://api.github.com/users/binbin-ai/repos?sort=updated';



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

