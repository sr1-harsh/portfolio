/* ============================================================
   1. EDIT-ME CONFIG — put your real info here
   ============================================================ */
const CONFIG = {
  githubUsername: "octocat", // used for the live GitHub stats badge — change to your username
};

const SKILLS = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"] },
  { category: "Frontend", items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express", "REST APIs", "GraphQL"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
  { category: "Tools & DevOps", items: ["Git", "Docker", "GitHub Actions", "Linux"] },
  { category: "Concepts", items: ["Data Structures", "System Design", "OOP", "Testing"] },
];

const PROJECTS = [
  {
    name: "TaskFlow — Team Task Manager",
    desc: "A Kanban-style task manager with real-time updates, drag-and-drop boards, and role-based permissions.",
    tech: ["React", "Node.js", "PostgreSQL", "Socket.io"],
    github: "https://github.com/alexrivera/taskflow",
    live: "https://taskflow-demo.vercel.app",
  },
  {
    name: "PixelPantry — Recipe Finder",
    desc: "Suggests recipes from ingredients you already have, using a public food API and a fuzzy-matching search.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/alexrivera/pixelpantry",
    live: "https://pixelpantry-demo.vercel.app",
  },
  {
    name: "DevMetrics CLI",
    desc: "A command-line tool that summarizes a GitHub profile's activity — commits, languages, streaks — as a terminal report.",
    tech: ["Python", "GitHub API", "Click"],
    github: "https://github.com/alexrivera/devmetrics-cli",
    live: "",
  },
  {
    name: "Campus Connect",
    desc: "A student club discovery platform built during a 24-hour hackathon; won 'Best Use of Data' at HackXYZ 2025.",
    tech: ["React", "Express", "MongoDB"],
    github: "https://github.com/alexrivera/campus-connect",
    live: "https://campus-connect-demo.vercel.app",
  },
  {
    name: "Shortly — URL Shortener",
    desc: "A minimal URL shortener with click analytics, custom slugs, and QR code generation.",
    tech: ["Node.js", "Express", "Redis"],
    github: "https://github.com/alexrivera/shortly",
    live: "",
  },
  {
    name: "Weatherly Dashboard",
    desc: "A weather dashboard with 5-day forecasts, saved locations, and animated condition icons.",
    tech: ["JavaScript", "REST APIs", "CSS3"],
    github: "https://github.com/alexrivera/weatherly",
    live: "https://weatherly-demo.vercel.app",
  },
];

const CERTIFICATIONS = [
  { name: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services · 2025", url: "#", tag: "AWS" },
  { name: "Meta Front-End Developer", issuer: "Coursera / Meta · 2024", url: "#", tag: "FE" },
  { name: "Google Data Analytics", issuer: "Coursera / Google · 2024", url: "#", tag: "GDA" },
  { name: "Problem Solving (Advanced)", issuer: "HackerRank · 2024", url: "#", tag: "HR" },
];

/* ============================================================
   2. RENDER: SKILLS
   ============================================================ */
const skillsGrid = document.getElementById("skillsGrid");
skillsGrid.innerHTML = SKILLS.map(group => `
  <div class="skill-card">
    <h3>${group.category}</h3>
    <div class="skill-tags">
      ${group.items.map(i => `<span class="skill-tag">${i}</span>`).join("")}
    </div>
  </div>
`).join("");

/* ============================================================
   3. RENDER: PROJECTS + FILTERING
   ============================================================ */
const projectsGrid = document.getElementById("projectsGrid");
const filterBar = document.getElementById("filterBar");

function projectCardHTML(p){
  return `
    <article class="project-card" data-tech="${p.tech.join(",")}">
      <div class="project-top">
        <span class="project-icon">&lt;/&gt;</span>
        <div class="project-links">
          ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener" aria-label="View source on GitHub">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z"/></svg>
          </a>` : ""}
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" aria-label="View live demo">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>
          </a>` : ""}
        </div>
      </div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="project-tech">
        ${p.tech.map(t => `<span class="tech-pill">${t}</span>`).join("")}
      </div>
    </article>
  `;
}

projectsGrid.innerHTML = PROJECTS.map(projectCardHTML).join("");

// build filter chips from unique tech tags
const allTech = [...new Set(PROJECTS.flatMap(p => p.tech))].sort();
filterBar.insertAdjacentHTML("beforeend", allTech.map(t =>
  `<button class="filter-chip" data-filter="${t}">${t}</button>`
).join(""));

filterBar.addEventListener("click", (e) => {
  const chip = e.target.closest(".filter-chip");
  if(!chip) return;
  filterBar.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  chip.classList.add("active");
  const filter = chip.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card => {
    const techs = card.dataset.tech.split(",");
    const show = filter === "all" || techs.includes(filter);
    card.classList.toggle("hidden", !show);
  });
});

/* ============================================================
   4. RENDER: CERTIFICATIONS
   ============================================================ */
const certsGrid = document.getElementById("certsGrid");
certsGrid.innerHTML = CERTIFICATIONS.map(c => `
  <div class="cert-card">
    <div class="cert-badge">${c.tag}</div>
    <div>
      <h3>${c.name}</h3>
      <p>${c.issuer}</p>
      ${c.url && c.url !== "#" ? `<a href="${c.url}" target="_blank" rel="noopener">View credential →</a>` : ""}
    </div>
  </div>
`).join("");

/* ============================================================
   5. THEME TOGGLE (dark / light, persisted)
   ============================================================ */
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const iconSun = document.getElementById("iconSun");
const iconMoon = document.getElementById("iconMoon");

function applyTheme(theme){
  root.setAttribute("data-theme", theme);
  iconSun.style.display = theme === "dark" ? "block" : "none";
  iconMoon.style.display = theme === "dark" ? "none" : "block";
  try{ localStorage.setItem("portfolio-theme", theme); }catch(e){}
}

let savedTheme = "dark";
try{ savedTheme = localStorage.getItem("portfolio-theme") || "dark"; }catch(e){}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ============================================================
   6. MOBILE MENU
   ============================================================ */
const menuBtn = document.getElementById("menuBtn");
const tabsMobile = document.getElementById("tabsMobile");
menuBtn.addEventListener("click", () => {
  const open = tabsMobile.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
tabsMobile.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  tabsMobile.classList.remove("open");
}));

/* ============================================================
   7. ACTIVE TAB HIGHLIGHT ON SCROLL
   ============================================================ */
const sections = document.querySelectorAll("main .section");
const tabs = document.querySelectorAll(".tab");

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = entry.target.id;
      tabs.forEach(t => t.classList.toggle("active", t.getAttribute("href") === `#${id}`));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(s => navObserver.observe(s));

/* ============================================================
   8. SCROLL REVEAL ANIMATIONS
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* ============================================================
   9. TERMINAL TYPEWRITER (hero signature element)
   ============================================================ */
const typedLineEl = document.getElementById("typedLine");
const terminalOutput = document.getElementById("terminalOutput");
const commands = [
  { text: "whoami", output: "alex-rivera :: full-stack developer" },
  { text: "cat status.txt", output: "open to internships & new-grad roles ✦" },
];

async function typeText(el, text, speed = 55){
  for(const ch of text){
    el.textContent += ch;
    await new Promise(r => setTimeout(r, speed));
  }
}

async function runTerminal(){
  for(const cmd of commands){
    typedLineEl.textContent = "";
    await typeText(typedLineEl, cmd.text);
    await new Promise(r => setTimeout(r, 300));
    const line = document.createElement("div");
    line.className = "out-line";
    line.innerHTML = `<span class="out-key">→</span> ${cmd.output}`;
    terminalOutput.appendChild(line);
    await new Promise(r => setTimeout(r, 900));
  }
}
runTerminal();

/* ============================================================
   10. CONTACT FORM (Formspree-compatible, graceful fallback)
   ============================================================ */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitLabel = document.getElementById("submitLabel");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const action = contactForm.getAttribute("action");

  // if the Formspree endpoint hasn't been configured yet, fall back to a mailto draft
  if(!action || action.includes("your-form-id")){
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:alex.rivera@email.com?subject=${subject}&body=${body}`;
    formStatus.textContent = "Opening your email client…";
    formStatus.className = "form-status success";
    return;
  }

  submitLabel.textContent = "Sending…";
  try{
    const res = await fetch(action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { "Accept": "application/json" },
    });
    if(res.ok){
      formStatus.textContent = "Message sent — thanks! I'll reply soon.";
      formStatus.className = "form-status success";
      contactForm.reset();
    } else {
      throw new Error("Request failed");
    }
  }catch(err){
    formStatus.textContent = "Something went wrong — please email me directly instead.";
    formStatus.className = "form-status error";
  }finally{
    submitLabel.textContent = "Send Message";
  }
});

/* ============================================================
   11. GITHUB API INTEGRATION — live stats badge
   ============================================================ */
async function loadGitHubStats(){
  try{
    const res = await fetch(`https://api.github.com/users/${CONFIG.githubUsername}`);
    if(!res.ok) return;
    const data = await res.json();
    const line = document.createElement("div");
    line.className = "out-line";
    line.innerHTML = `<span class="out-key">→</span> github: ${data.public_repos} public repos · ${data.followers} followers`;
    terminalOutput.appendChild(line);
  }catch(err){
    // fail silently — offline or rate-limited, no need to bother the visitor
  }
}
// runs after the scripted commands so it reads naturally in the terminal
setTimeout(loadGitHubStats, 3200);

/* ============================================================
   12. FOOTER YEAR
   ============================================================ */
document.getElementById("year").textContent = new Date().getFullYear();
