/* Idioma EN (predeterminado) / ES. El HTML está en español; aquí van las traducciones al inglés. */
(() => {
  let lang = "es";
  try { lang = localStorage.getItem("lang") || "en"; } catch (e) {}
  if (lang !== "es") lang = "en";
  try { const q = new URLSearchParams(location.search).get("lang"); if (q === "es" || q === "en") { lang = q; localStorage.setItem("lang", q); } } catch (e) {}
  window.LANG = lang;
  document.documentElement.lang = lang;

  const btn = document.getElementById("langBtn");
  if (btn) {
    btn.textContent = lang === "en" ? "ES" : "EN";
    btn.setAttribute("aria-label", lang === "en" ? "Ver en español" : "View in English");
    btn.addEventListener("click", () => {
      try { localStorage.setItem("lang", lang === "en" ? "es" : "en"); sessionStorage.setItem("skipLoader", "1"); sessionStorage.setItem("scrollY", String(scrollY)); } catch (e) {}
      document.body.classList.add("is-switching");
      setTimeout(() => { location.search ? (location.href = location.pathname) : location.reload(); }, 450);
    });
  }
  if (lang !== "en") return;
  document.querySelectorAll("[data-cv]").forEach(a => a.setAttribute("href", "assets/docs/Justin-Martinez-CV-EN.pdf"));

  const $ = s => document.querySelector(s);
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };

  document.title = "Justin Martínez — Portfolio";

  const nav = { "Perfil": "Profile", "Experiencia": "Experience", "Proyectos": "Projects", "Contenido": "Content", "Formación": "Education", "Contacto": "Contact", "Habilidades": "Skills", "Contenido · Sí Fun'K": "Content · Sí Fun'K" };
  document.querySelectorAll("[data-nav], [data-menu], .sec-head__name").forEach(a => { const t = a.textContent.trim(); if (nav[t]) a.textContent = nav[t]; });
  document.querySelectorAll("[data-cursor]").forEach(e => { const m = { Abrir: "Open", Copiar: "Copy" }; if (m[e.dataset.cursor]) e.dataset.cursor = m[e.dataset.cursor]; });

  const T = [
    [".loader__im", "Hi, I'm"],
    [".hero__status", "<i></i> Open to new opportunities"],
    [".hero__wheel-prefix", "I work in"],
    ["#wheel ul", "<li>Tech Support</li><li>Web Development</li><li>Project Management</li><li>Digital Content</li><li>Motion Design</li><li>Customer Service</li>"],
    [".hero__lead", "Advanced <strong>Computer Engineering</strong> student at TEC, Costa Rica. I bring code, clients and content together so things work — and look good."],
    [".hero__actions a:nth-child(1) span", "View projects"],
    [".hero__actions a:nth-child(2) span", "Get in touch"],
    [".brands__label", "Brands I've worked with"],
    [".stat:nth-child(1) .stat__label", "Courses passed<br>at TEC"],
    [".stat:nth-child(2) .stat__label", "Brands served<br>with Sí Fun'K"],
    [".stat:nth-child(3) .stat__label", "Own and team<br>repositories"],
    [".stat:nth-child(4) .stat__label", "Years in<br>administrative roles"],
    ["#profileText", "I'm a Computer Engineering student in the final stage of my degree. I combine software development fundamentals with real experience serving clients, organizing requirements and delivering projects. I worked with Scrum on a system a client uses every day, and today I run my own digital content business. I'm looking to keep growing as a Computer Engineering professional."],
    [".profile .chips", '<span class="chip">Problem solving</span><span class="chip">Technical &amp; non-technical communication</span><span class="chip">Scrum · PMBOK</span><span class="chip">Social media management</span><span class="chip">Documentation</span><span class="chip">Excel &amp; reporting</span>'],
    [".experience .big-title", '<span class="mask"><span>Track record</span></span>'],
    [".tl-item:nth-of-type(1) .tl-item__meta", "2026 — Present"],
    [".tl-item:nth-of-type(1) h3", "Sí Fun'K <em>Founder · Content &amp; digital marketing</em>"],
    [".tl-item:nth-of-type(1) ul", "<li>I founded and run the business: I gather needs, prepare proposals and pricing, and define the scope of every deliverable.</li><li>I coordinate design, photography, filming, editing and motion graphics.</li>"],
    [".tl-item:nth-of-type(2) .tl-item__meta", "Aug 2026 — Present"],
    [".tl-item:nth-of-type(2) h3", "Social media management <em>Social media manager · Facebook &amp; Instagram</em>"],
    [".tl-item:nth-of-type(2) ul", "<li>I manage the social accounts of several local brands: planning, content calendar and publishing.</li><li>I produce vertical reels, interviews, mini-series and seasonal campaigns, filming on location.</li><li>I organize each brand's marketing in Excel: content pillars, ideas, campaigns, lead tracking and results.</li><li>I prepare digital diagnostics and strategies for new brands.</li>"],
    [".tl-item:nth-of-type(3) .tl-item__meta", "Sep 2026 — Present"],
    [".tl-item:nth-of-type(3) h3", "Grupo A&amp;J <em>Content &amp; social media · Comercial El Pueblo supermarket and Minisuper A&amp;J</em>"],
    [".tl-item:nth-of-type(3) ul", "<li>“People who make the difference” series: staff interviews turned into 11+ reels, with script, editing, subtitles and Instagram copy.</li><li>Animated video for the 2026 loyalty points program, built with code (Remotion, React and TypeScript).</li><li>Department and promo videos: butcher shop, hardware, weekly deals and the “A&amp;J Te Informa” WhatsApp channel.</li>"],
    [".tl-item:nth-of-type(3) .tl-item__tags", "<span>Reels</span><span>Interviews</span><span>Remotion</span><span>Instagram</span><span>WhatsApp</span>"],
    [".tl-item:nth-of-type(4) .tl-item__meta", "Ongoing"],
    [".tl-item:nth-of-type(4) h3", "JSportCode <em>Founder · Sneaker e-commerce</em>"],
    [".tl-item:nth-of-type(4) ul", "<li>I handle orders and inquiries via WhatsApp, Instagram and Facebook, including after-sales.</li><li>I'm designing the platform: catalog, admin panel and supplier catalog import.</li>"],
    [".tl-item:nth-of-type(5) h3", "A.Electryc <em>Administration &amp; documentation</em>"],
    [".tl-item:nth-of-type(5) ul", "<li>Excel tables, payroll sheets and reports; quotes and document control.</li>"],
    [".tl-item:nth-of-type(6) h3", "Mármol Eléctrica <em>Administration &amp; finance</em>"],
    [".tl-item:nth-of-type(6) ul", "<li>Accounts receivable and payable, purchase invoices and bank records.</li>"],
    [".projects .big-title", '<span class="mask"><span>What I\'ve</span></span><span class="mask"><span>built</span></span>'],
    ['[data-filter="all"]', "All"],
    ['[data-filter="sistemas"]', "Systems"],
    ['[data-filter="xr"]', "VR / Games"],
    [".content__intro .big-title", '<span class="mask"><span>From the idea</span></span><span class="mask"><span>to the final cut</span></span>'],
    [".content__intro p", "Vertical videos, animations and motion graphics for local brands. Script, filming, editing and animation with Remotion."],
    [".reel:nth-child(1) figcaption span", "Crew on site"],
    [".reel:nth-child(2) figcaption span", "Commercial"],
    [".reel:nth-child(3) figcaption span", "Hardware store"],
    [".reel:nth-child(4) figcaption span", "Animation · Lightning"],
    [".reel:nth-child(5) figcaption span", "Project presentation"],
    [".reel:nth-child(6) figcaption span", "Butcher shop"],
    [".reel--more span", "More reels"],
    [".process__left > span", "How I work"],
    [".process .big-title", '<span class="mask"><span>From requirement</span></span><span class="mask"><span>to delivery</span></span>'],
    [".process__left p", "The same method works for a web system, a support ticket or a client video."],
    ["#checklist", "<li><i></i><div><b>Listen</b><span>Understand the real need of the client or user.</span></div></li><li><i></i><div><b>Define</b><span>Scope, requirements and deliverables in writing.</span></div></li><li><i></i><div><b>Organize</b><span>Tasks, timelines and owners — Scrum when it fits.</span></div></li><li><i></i><div><b>Build</b><span>Code, design or production, with short reviews.</span></div></li><li><i></i><div><b>Deliver &amp; follow up</b><span>Document, close and handle what comes next.</span></div></li>"],
    [".edu-card > span", "Costa Rica Institute of Technology (TEC) · San Carlos"],
    [".edu-card h2", "Computer Engineering"],
    [".edu-card > p", "Final stage of the degree."],
    [".edu-certs div:nth-child(1) span", "Introduction to Cisco Packet Tracer"],
    [".edu-certs div:nth-child(2) span", "Transformational leadership &amp; soft skills · 15 h"],
    [".edu-certs div:nth-child(3) span", "English · Module 5 in progress"],
    [".ring__label .mono", "courses passed"],
    [".skill-group:nth-child(1) span", "Development"],
    [".skill-group:nth-child(2) span", "Management &amp; support"],
    [".skill-group:nth-child(2) p", "Scrum · PMBOK · Jira · requirements tracking · documentation · customer service · social media management"],
    [".skill-group:nth-child(3) span", "Tools"],
    [".skill-group:nth-child(4) span", "Languages"],
    [".skill-group:nth-child(4) p", "Spanish (native) · English: Module 5 in progress"],
    [".contact__title", "Let's talk<i class=\"dot\"></i>"],
    [".contact__links a:nth-child(4) span", "Résumé"],
    [".contact__links a:nth-child(4) b", "Download PDF"],
    [".footer a", "Back to top ↑"],
    ['[data-t="ghLive"]', "Live GitHub"],
    ['[data-t="ghRepos"]', "public repositories"],
    ['[data-t="ghLangs"]', "different languages"]
  ];
  T.forEach(([s, h]) => set(s, h));
  document.querySelectorAll(".orbit__ring span").forEach(s => { if (s.textContent === "Soporte") s.textContent = "Support"; });

  // Datos: proyectos y cursos
  const D = window.DATA;
  if (D) {
    D.projects.forEach(p => { if (p.en) Object.assign(p, p.en); });
    D.semesters.forEach(s => s.courses.forEach(c => { if (c[2]) c[1] = c[2]; }));
  }
})();
