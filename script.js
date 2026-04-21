// ENDCODE — interactivity
const WHATSAPP = "5543996159550";
const waLink = (pkg) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Olá, tenho interesse no pacote ${pkg} da ENDCODE </>, gostaria de mais informações.`
  )}`;

// THEME
const root = document.documentElement;
const stored = localStorage.getItem("endcode-theme");
if (stored) root.setAttribute("data-theme", stored);
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("endcode-theme", next);
});

// MOBILE MENU
const menu = document.getElementById("mobile-menu");
document.getElementById("menu-toggle").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => menu.classList.remove("open")));

// NAVBAR SCROLL
const nav = document.getElementById("navbar");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// WHATSAPP CTA
document.getElementById("ctaWhats").href = waLink("Consultoria inicial");

// ICONS
const icon = {
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
  cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1 0 1.5-.7 1.5-1.5 0-.4-.2-.7-.4-1-.3-.3-.4-.6-.4-1 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-5-4.5-9-10-9z"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  bot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>',
  db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  boltPurple: '<svg viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2.2" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 10-12h-7z"/></svg>',
};

// TECH MARQUEE
const techs = [
  { name: "HTML", logo: "./images/html.png" },
  { name: "CSS", logo: "./images/css-3.png" },
  { name: "JavaScript", logo: "./images/java.png" },
  { name: "Node.js", logo: "./images/node-js.png" },
  { name: "React", logo: "./images/programing.png" },
  { name: "Figma", logo: "./images/figma.png" },
];
const techHtml = (arr) =>
  arr
    .map(
      (t) => `
      <div class="marquee-item tech-logo-item">
        <img src="${t.logo}" alt="${t.name}" class="tech-logo" loading="lazy" />
        <span>${t.name}</span>
        <span class="ico">•</span>
      </div>`
    )
    .join("");
document.getElementById("techMarquee").innerHTML = techHtml(techs) + techHtml(techs);

// TOOLS MARQUEE
const tools = [
  { name: "ChatGPT", logo: "./images/bate-papo-gpt.png" },
  { name: "Claude", logo: "./images/claude.svg", logoClass: "claude-logo" },
  { name: "n8n", logo: "https://cdn.simpleicons.org/n8n/ea4b71" },
  { name: "Chatvolt", iconSvg: icon.boltPurple },
  { name: "Make", logo: "https://cdn.simpleicons.org/make/7b68ee" },
  { name: "Zapier", logo: "https://cdn.simpleicons.org/zapier/ff4f00" },
];
const toolsHtml = (arr) =>
  arr
    .map(
      (t) => `
      <div class="marquee-item big">
        ${
          t.iconSvg
            ? `<span class="ico">${t.iconSvg}</span>`
            : t.logo
            ? `<img src="${t.logo}" alt="${t.name}" class="tool-logo ${t.logoClass || ""}" loading="lazy" referrerpolicy="no-referrer" />`
            : `<span class="ico" style="color:var(--primary)">${icon.bot}</span>`
        }
        ${t.name}
      </div>`
    )
    .join("");
document.getElementById("toolsMarquee").innerHTML = toolsHtml(tools) + toolsHtml(tools);

// SERVICES
const services = [
  { ico: icon.palette, title: "Design no Figma", desc: "Interfaces premium pensadas para conversão e branding." },
  { ico: icon.code, title: "Desenvolvimento Web", desc: "Front-end e back-end performáticos e escaláveis." },
  { ico: icon.zap, title: "Automações", desc: "Fluxos inteligentes que economizam horas do seu time." },
  { ico: icon.bot, title: "Agentes de IA", desc: "Atendimento e operações 24/7 com inteligência artificial." },
];
document.getElementById("servicesGrid").innerHTML = services.map((s, i) => `
  <div class="card reveal" style="transition-delay:${i * 80}ms">
    <div class="icon-box">${s.ico}</div>
    <h3>${s.title}</h3>
    <p class="desc">${s.desc}</p>
  </div>
`).join("");

// PROJECTS
const projects = [
  { url: "https://skycondominio.vercel.app/", title: "Sky Condomínio", tag: "Plataforma Web" },
  { url: "https://up-market.vercel.app/", title: "Up Market", tag: "E-commerce" },
  { url: "https://nexus-opal-three-32.vercel.app/", title: "Nexus", tag: "Landing Premium" },
];
document.getElementById("projectsGrid").innerHTML = projects.map((p, i) => `
  <a href="${p.url}" target="_blank" rel="noreferrer" class="proj reveal" style="transition-delay:${i * 100}ms">
    <div class="frame"><iframe src="${p.url}" loading="lazy" title="${p.title}"></iframe></div>
    <div class="info">
      <div>
        <div class="tag">${p.tag}</div>
        <div class="title">${p.title}</div>
      </div>
      <div class="arrow">${icon.arrow}</div>
    </div>
  </a>
`).join("");

// FEEDBACKS
const feedbacks = [
  { name: "Rafael Andrade", role: "CEO • Sky Condomínio", avatar: "./images/avatar-1.jpg", text: "Aumentamos em 40% as conversões no primeiro mês. Design impecável e equipe extremamente ágil." },
  { name: "Mariana Lopes", role: "Founder • Up Market", avatar: "./images/avatar-2.jpg", text: "A entrega superou expectativas. Site rápido, lindo e que realmente vende — exatamente o que precisávamos." },
  { name: "Carlos Menezes", role: "Diretor • Nexus", avatar: "./images/avatar-3.jpg", text: "Profissionalismo do início ao fim. As automações economizam horas do meu time toda semana." },
];
document.getElementById("feedbacksGrid").innerHTML = feedbacks.map((f, i) => `
  <div class="card fb reveal" style="transition-delay:${i * 100}ms">
    <div class="stars">${icon.star.repeat(5)}</div>
    <p class="quote">"${f.text}"</p>
    <div class="who">
      <img src="${f.avatar}" alt="${f.name}" loading="lazy" />
      <div><b>${f.name}</b><span>${f.role}</span></div>
    </div>
  </div>
`).join("");

// PRICING
const pricing = [
  { name: "Front-End", price: "R$ 3.500", extra: "+R$ 3.500 (painel admin)", features: ["Design personalizado","Desenvolvimento","Hospedagem","Testes","Suporte"] },
  { name: "Front + IA", price: "R$ 8.500", badge: "Mais popular", features: ["Tudo do Front-End","Integração com IA","Chatbot inteligente","Painel administrativo","Suporte estendido"] },
  { name: "Automação / Agente IA", price: "R$ 5.000", features: ["Mapeamento de processos","Agentes personalizados","Integrações (n8n, Make)","Treinamento da IA","Monitoramento"] },
  { name: "Enterprise", price: "Sob consulta", features: ["Soluções personalizadas","Dedicação exclusiva","SLA premium","Consultoria estratégica","Escalabilidade total"] },
];
document.getElementById("pricingGrid").innerHTML = pricing.map((p, i) => `
  <div class="card price-card reveal ${p.badge ? "popular" : ""}" style="transition-delay:${i * 80}ms">
    ${p.badge ? `<div class="ribbon">${p.badge}</div>` : ""}
    <div class="name">${p.name}</div>
    <div class="price">${p.price}</div>
    ${p.extra ? `<div class="extra">${p.extra}</div>` : ""}
    <ul>${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
    <a href="${waLink(p.name)}" target="_blank" rel="noreferrer" class="btn ${p.badge ? "btn-hero" : "btn-outline"}">💬 Quero esse</a>
  </div>
`).join("");

// WHY
const whys = [
  { ico: icon.zap, title: "Foco em lucro", desc: "Cada decisão é orientada por aumento de receita." },
  { ico: icon.spark, title: "Estratégia & resultado", desc: "Não entregamos só pixels — entregamos métricas." },
  { ico: icon.cpu, title: "Conversão otimizada", desc: "UX, copy e performance afinados para vender." },
  { ico: icon.db, title: "Tecnologia de ponta", desc: "Stack moderna, escalável e segura." },
];
document.getElementById("whyGrid").innerHTML = whys.map((w, i) => `
  <div class="why reveal" style="transition-delay:${i * 80}ms">
    ${w.ico}<h3>${w.title}</h3><p>${w.desc}</p>
  </div>
`).join("");

// SPONSORS
const sponsors = ["Vercel", "OpenAI", "Supabase", "Anthropic", "Stripe", "Cloudflare"];
document.getElementById("sponsorsGrid").innerHTML = sponsors.map((s) => `<div>${s}</div>`).join("");

// SCROLL REVEAL
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// UNICORN STUDIO
window.addEventListener("load", () => {
  if (window.UnicornStudio && !window.UnicornStudio.isInitialized) {
    window.UnicornStudio.init();
    window.UnicornStudio.isInitialized = true;
  }
});
