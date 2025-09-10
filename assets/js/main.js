(function () {
  "use strict";

  // ---------- Config: Edit your info here ----------
  const profile = {
    name: "Ajit Singh Chauhan",
    title: "B.Tech CSE Student • Full-Stack Developer",
    email: "ajit@example.com",
    github: "https://github.com/ajit-singh-chauhan",
    linkedin: "https://www.linkedin.com/in/ajit-singh-chauhan-759159219/",
    resumeUrl: "assets/resume.pdf",
  };

  const skills = [
    { area: "Languages", items: ["C/C++", "Java", "Python", "JavaScript", "TypeScript"] },
    { area: "Frameworks", items: ["React", "Node.js", "Express", "Next.js", "FastAPI"] },
    { area: "Databases", items: ["PostgreSQL", "MongoDB", "Redis"] },
    { area: "Cloud/DevOps", items: ["Docker", "GitHub Actions", "Vercel", "AWS Basics"] },
    { area: "CS Fundamentals", items: ["DSA", "OOP", "DBMS", "OS", "CN"] },
    { area: "Tools", items: ["Git", "Linux", "Postman", "Figma"] },
  ];

  const projects = [
    {
      title: "Smart Task Manager",
      description: "Full‑stack app with JWT auth, collaborative boards, and real‑time updates.",
      tags: ["React", "Node", "PostgreSQL"],
      type: "web",
      links: { demo: "#", code: "#" },
    },
    {
      title: "News Classifier",
      description: "NLP pipeline using TF‑IDF + Linear SVM achieving 92% accuracy on BBC dataset.",
      tags: ["Python", "scikit‑learn"],
      type: "ml",
      links: { demo: "#", code: "#" },
    },
    {
      title: "Cache Simulator",
      description: "Systems project simulating set‑associative caches with LRU and write policies.",
      tags: ["C++", "Systems"],
      type: "systems",
      links: { demo: "#", code: "#" },
    },
    {
      title: "Interview Prep Tracker",
      description: "Track DSA practice, topics, and streaks; export progress as CSV.",
      tags: ["Next.js", "Prisma"],
      type: "web",
      links: { demo: "#", code: "#" },
    },
  ];

  const experience = [
    {
      role: "Software Engineering Intern",
      org: "Tech Co.",
      period: "May 2024 – Jul 2024",
      bullets: [
        "Built features used by 10k+ users; reduced page load by 35%",
        "Designed REST APIs and optimized slow queries (300ms → 40ms)",
        "Collaborated cross‑functionally with design and QA"
      ],
    },
    {
      role: "Open Source Contributor",
      org: "Popular Project",
      period: "2023 – Present",
      bullets: [
        "Fixed bugs, improved docs, and added tests",
        "Implemented feature flags and CI checks"
      ],
    },
  ];

  const education = [
    {
      degree: "B.Tech in Computer Science and Engineering",
      org: "Your University",
      meta: "CGPA: 8.7/10 • 2021 – 2025",
    },
    {
      degree: "Senior Secondary (XII)",
      org: "Your School",
      meta: "PCM • 94%",
    },
  ];

  const achievements = [
    "Global rank < 500 in CodeChef Starters",
    "Hackathon winner among 120+ teams",
    "Published blog series on system design basics",
  ];

  // ---------- DOM Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function createEl(tag, props = {}, children = []) {
    const el = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => {
      if (k === "class") el.className = v;
      else if (k === "dataset") Object.entries(v).forEach(([dk, dv]) => (el.dataset[dk] = dv));
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null) el.setAttribute(k, v);
    });
    children.forEach((c) => el.append(typeof c === "string" ? document.createTextNode(c) : c));
    return el;
  }

  // ---------- Theme ----------
  const THEME_KEY = "portfolio-theme";
  function applyStoredTheme() {
    const stored = localStorage.getItem(THEME_KEY) || "dark";
    if (stored === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
  }
  function toggleTheme() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";
    if (next === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem(THEME_KEY, next);
  }

  // ---------- Renderers ----------
  function renderHeaderProfile() {
    $(".name").textContent = profile.name;
    $(".title").textContent = profile.title;
    $(".hero-actions .btn[href='assets/resume.pdf']").setAttribute("href", profile.resumeUrl);
    const social = $(".social");
    social.innerHTML = "";
    social.append(
      createEl("a", { href: profile.github, target: "_blank", rel: "noreferrer", ariaLabel: "GitHub" }, ["GitHub"]),
      createEl("a", { href: profile.linkedin, target: "_blank", rel: "noreferrer", ariaLabel: "LinkedIn" }, ["LinkedIn"]),
      createEl("a", { href: `mailto:${profile.email}`, ariaLabel: "Email" }, ["Email"]) 
    );
  }

  function renderSkills() {
    const grid = $("#skillsGrid");
    grid.innerHTML = "";
    for (const group of skills) {
      const card = createEl("div", { class: "skill-card" }, [
        createEl("div", { class: "skill-title" }, [
          createEl("span", {}, [group.area]),
          createEl("span", { class: "muted" }, [String(group.items.length)])
        ]),
        createEl("div", { class: "skill-tags" }, group.items.map((t) => createEl("span", { class: "tag" }, [t])))
      ]);
      grid.append(card);
    }
  }

  function projectCard(p) {
    const linkBtn = (href, text) => createEl("a", { class: "btn", href, target: "_blank", rel: "noreferrer" }, [text]);
    return createEl("article", { class: "project-card", dataset: { type: p.type } }, [
      createEl("div", { class: "project-meta" }, [
        createEl("span", { class: "type" }, [p.type.toUpperCase()]),
        createEl("div", { class: "project-links" }, [
          p.links.demo ? linkBtn(p.links.demo, "Demo") : null,
          p.links.code ? linkBtn(p.links.code, "Code") : null,
        ].filter(Boolean))
      ]),
      createEl("h3", { class: "project-title" }, [p.title]),
      createEl("p", { class: "project-desc" }, [p.description]),
      createEl("div", { class: "skill-tags" }, p.tags.map((t) => createEl("span", { class: "tag" }, [t])))
    ]);
  }

  function renderProjects(filter = "all") {
    const grid = $("#projectsGrid");
    grid.innerHTML = "";
    const list = projects.filter((p) => filter === "all" || p.type === filter);
    list.forEach((p) => grid.append(projectCard(p)));
  }

  function renderExperience() {
    const wrap = $("#experienceTimeline");
    wrap.innerHTML = "";
    for (const item of experience) {
      const li = createEl("div", { class: "timeline-item" }, [
        createEl("div", { class: "row" }, [
          createEl("div", {}, [
            createEl("div", { class: "role" }, [item.role]),
            createEl("div", { class: "org" }, [item.org]),
          ]),
          createEl("div", { class: "period" }, [item.period])
        ]),
        createEl("ul", {}, item.bullets.map((b) => createEl("li", {}, [b])))
      ]);
      wrap.append(li);
    }
  }

  function renderEducation() {
    const wrap = $("#educationCards");
    wrap.innerHTML = "";
    for (const e of education) {
      const c = createEl("div", { class: "card" }, [
        createEl("div", { class: "title" }, [e.degree]),
        createEl("div", { class: "meta" }, [e.org]),
        createEl("div", { class: "meta" }, [e.meta])
      ]);
      wrap.append(c);
    }
  }

  function renderAchievements() {
    const ul = $("#achievementsList");
    ul.innerHTML = "";
    achievements.forEach((a) => ul.append(createEl("li", {}, [a])));
  }

  // ---------- Interactions ----------
  function setupNav() {
    const toggle = $("#navToggle");
    const menu = $("#navMenu");
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-menu a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("is-open")));
  }

  function setupFilters() {
    const chips = $$(".chip");
    chips.forEach((chip) => chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const filter = chip.dataset.filter || chip.getAttribute("data-filter");
      renderProjects(filter);
    }));
  }

  function setupThemeToggle() {
    $("#themeToggle").addEventListener("click", toggleTheme);
  }

  function setupContactForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.hidden = false;
      status.textContent = "Sending...";
      try {
        await new Promise((r) => setTimeout(r, 600)); // Simulated submit
        status.textContent = "Thanks! I'll get back to you soon.";
        status.style.color = "var(--success)";
        form.reset();
      } catch (err) {
        status.textContent = "Something went wrong. Please try again.";
        status.style.color = "var(--danger)";
      }
      setTimeout(() => (status.hidden = true), 3500);
    });
  }

  function setupScrollSpy() {
    const links = $$(".nav-menu a");
    const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const idx = sections.indexOf(entry.target);
        if (idx >= 0 && entry.isIntersecting) {
          links.forEach((l) => l.classList.remove("is-active"));
          links[idx].classList.add("is-active");
        }
      });
    }, { rootMargin: "-50% 0px -40% 0px", threshold: 0.01 });
    sections.forEach((s) => s && obs.observe(s));
  }

  // ---------- Init ----------
  function init() {
    applyStoredTheme();
    renderHeaderProfile();
    renderSkills();
    renderProjects();
    renderExperience();
    renderEducation();
    renderAchievements();

    setupNav();
    setupFilters();
    setupThemeToggle();
    setupContactForm();
    setupScrollSpy();

    const y = new Date().getFullYear();
    const yEl = document.getElementById("year");
    if (yEl) yEl.textContent = String(y);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();


