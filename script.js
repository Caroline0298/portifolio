/* ============================================================
   CONFIG — edite só aqui para personalizar todo o site
   ============================================================ */
const CONFIG = {
  name: "Caroline Figueira",
  handle: "carolinefigueira",
  role: "Desenvolvedor(a) Full-Stack",
  availability: "disponível",
  typedLines: [
    'dev { foco: "produto", stack: "JS/TS" }',
    "status: aberto a novos projetos",
    "café > 3 xícaras/dia",
  ],
  bio: [
    "Conte aqui sua história em 2–3 parágrafos: como você entrou na área, o que te motiva a programar e que tipo de problema você gosta de resolver. Seja específico — projetos reais, não adjetivos genéricos.",
    "Um segundo parágrafo é um bom lugar para falar sobre como você trabalha: processo, ferramentas favoritas, ou um princípio que guia suas decisões técnicas.",
  ],
  stats: [
    { value: "5+", label: "anos de código" },
    { value: "20+", label: "projetos shippados" },
    { value: "3", label: "stacks favoritas" },
    { value: "∞", label: "xícaras de café" },
  ],
  skills: [
    {
      category: "Frontend",
      color: "var(--cyan)",
      items: ["React", "TypeScript", "Next.js", "Tailwind"],
    },
    {
      category: "Backend",
      color: "var(--violet)",
      items: ["Node.js", "Python", "PostgreSQL", "REST/GraphQL"],
    },
    {
      category: "Ferramentas",
      color: "var(--pink)",
      items: ["Docker", "Git", "CI/CD", "AWS"],
    },
  ],
  projects: [
    {
      name: "projeto-um.ts",
      hash: "a3f9c2e",
      title: "Nome do Projeto 1",
      description:
        "Descreva em uma frase o problema que esse projeto resolve e o resultado que ele entregou.",
      tags: ["React", "Node.js", "PostgreSQL"],
      status: "live",
      repo: "#",
      demo: "#",
    },
    {
      name: "projeto-dois.py",
      hash: "9b21d4a",
      title: "Nome do Projeto 2",
      description:
        "Outra frase direta sobre o que esse projeto faz e por que ele é interessante tecnicamente.",
      tags: ["Python", "FastAPI", "Docker"],
      status: "wip",
      repo: "#",
      demo: "#",
    },
    {
      name: "projeto-tres.js",
      hash: "7e0f81c",
      title: "Nome do Projeto 3",
      description:
        "Um terceiro projeto — pode ser pessoal, open source, ou um case de trabalho.",
      tags: ["Next.js", "TypeScript"],
      status: "live",
      repo: "#",
      demo: "#",
    },
    {
      name: "projeto-quatro.go",
      hash: "f4c882b",
      title: "Nome do Projeto 4",
      description:
        "Mantenha as descrições curtas — uma frase é melhor que um parágrafo aqui.",
      tags: ["Go", "Redis"],
      status: "archived",
      repo: "#",
      demo: null,
    },
  ],
  contact: {
    email: "carolinefigueira89@gmail.com",
    github: "https://github.com/Caroline0298",
    linkedin: "https://linkedin.com/in/caroline-figueira-8b1431122",
    whatsapp: "https://wa.me/5561986836345",
  },
};

/* ============================================================
   RENDER
   ============================================================ */
document.getElementById("nav-name").textContent = CONFIG.handle;
document.getElementById("nav-availability").textContent = CONFIG.availability;
document.getElementById("hero-role").textContent = CONFIG.role;
document.getElementById("footer-text").textContent =
  `© ${new Date().getFullYear()} ${CONFIG.name} — construído com HTML, CSS e JS puro.`;

// bio
document.getElementById("about-bio").innerHTML = CONFIG.bio
  .map((p) => `<p>${p}</p>`)
  .join("");

// stats
document.getElementById("stats-grid").innerHTML = CONFIG.stats
  .map(
    (s) => `
  <div class="stat">
    <div class="stat-value gradient-text">${s.value}</div>
    <div class="stat-label">${s.label}</div>
  </div>
`,
  )
  .join("");

// skills
document.getElementById("skills-body").innerHTML = CONFIG.skills
  .map(
    (group) => `
  <div class="skill-group">
    <div class="skill-group-label">// ${group.category}</div>
    <div class="skill-pills">
      ${group.items
        .map(
          (item) => `
        <span class="pill"><span class="pill-dot" style="background:${group.color}"></span>${item}</span>
      `,
        )
        .join("")}
    </div>
  </div>
`,
  )
  .join("");

// projects
const statusLabel = {
  live: "no ar",
  wip: "em progresso",
  archived: "arquivado",
};
document.getElementById("projects-grid").innerHTML = CONFIG.projects
  .map(
    (p) => `
  <div class="project-card">
    <div class="project-file-bar">
      <span>${p.name}</span>
      <span class="project-hash">#${p.hash}</span>
    </div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-tags">
        ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        <span class="status-badge status-${p.status}">${statusLabel[p.status]}</span>
      </div>
      <div class="project-links">
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">Repo →</a>` : ""}
        ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Demo →</a>` : ""}
      </div>
    </div>
  </div>
`,
  )
  .join("");

// social row
const icons = {
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6.5h18v11H3z"/><path d="M3 6.5l9 7 9-7"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12c0 4.4 2.9 8.2 6.9 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-4.9 0-1.1.4-1.9 1-2.6-.1-.3-.5-1.3.1-2.6 0 0 .9-.3 2.7 1 .8-.2 1.6-.3 2.5-.3s1.7.1 2.5.3c1.8-1.3 2.7-1 2.7-1 .6 1.3.2 2.3.1 2.6.6.7 1 1.5 1 2.6 0 3.8-2.4 4.6-4.6 4.9.4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5C19.1 20.2 22 16.4 22 12c0-5.5-4.5-10-10-10z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.6 4.1 5.5 3 5.5S1 4.6 1 3.5 1.9 1.5 3 1.5s1.98.9 1.98 2zM1.5 8.5h3V21h-3V8.5zm6.5 0h3v1.7c.5-.9 1.6-1.9 3.3-1.9 3.5 0 4.2 2.3 4.2 5.3V21h-3v-6.6c0-1.6 0-3.6-2.2-3.6-2.2 0-2.5 1.7-2.5 3.5V21h-3V8.5z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.62.962 3.21 1.454 4.816 1.455 5.425-.002 9.845-4.423 9.848-9.85.002-2.63-1.018-5.101-2.871-6.958C16.626 1.994 14.15 1.012 11.52 1.012c-5.432 0-9.855 4.422-9.858 9.853-.001 1.713.461 3.386 1.34 4.881l-.982 3.582 3.627-.951zM17.52 14.38c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-1.15-.57-1.92-1.01-2.67-2.29-.2-.33-.2-.55-.05-.7l.45-.53c.15-.17.2-.3.3-.5.1-.2.05-.38-.02-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.05 1.03-1.05 2.5 0 1.48 1.08 2.92 1.23 3.12.15.2 2.13 3.25 5.16 4.56.72.3 1.29.5 1.73.63.73.23 1.39.2 1.92.12.58-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35z"/></svg>`,
};
document.getElementById("social-row").innerHTML = `
  <a class="social-link" href="mailto:${CONFIG.contact.email}" aria-label="Email" title="Email">${icons.email}</a>
  <a class="social-link" href="${CONFIG.contact.github}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${icons.github}</a>
  <a class="social-link" href="${CONFIG.contact.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn">${icons.linkedin}</a>
  <a class="social-link" href="${CONFIG.contact.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp">${icons.whatsapp}</a>
`;

/* ============================================================
   TYPING EFFECT (respeita prefers-reduced-motion)
   ============================================================ */
const typedEl = document.getElementById("typed-output");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (reduceMotion) {
  typedEl.textContent = CONFIG.typedLines[0];
} else {
  let lineIndex = 0,
    charIndex = 0,
    deleting = false;
  function typeLoop() {
    const current = CONFIG.typedLines[lineIndex];
    if (!deleting) {
      charIndex++;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        lineIndex = (lineIndex + 1) % CONFIG.typedLines.length;
      }
    }
    setTimeout(typeLoop, deleting ? 28 : 48);
  }
  typeLoop();
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}
