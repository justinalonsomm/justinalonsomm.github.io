/* GitHub en vivo — lee los repos públicos desde la API de GitHub */
(() => {
  const USER = "justinalonsomm";
  const el = document.getElementById("gh");
  if (!el) return;
  const en = (window.LANG || "es") === "en";
  const COLORS = { HTML: "#e34c26", CSS: "#663399", JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219", "C#": "#178600", Prolog: "#74283c", Racket: "#3c5caa", ShaderLab: "#222c37", Go: "#00ADD8" };
  const color = l => COLORS[l] || "#9a9aa2";

  // Copia de respaldo por si la API no responde (límite de peticiones, sin red).
  const FALLBACK = [
    { name: "catalogos", description: "Catálogos y precios de JSportCode", language: "HTML", pushed_at: "2026-11-25", size: 900, html_url: "https://github.com/justinalonsomm/catalogos" },
    { name: "rifa-jsportcode", description: "Números disponibles de la Rifa JSportCode", language: "HTML", pushed_at: "2026-11-24", size: 300, html_url: "https://github.com/justinalonsomm/rifa-jsportcode" },
    { name: "tecverse-platform", description: "Plataforma web de TEC Innovation Labs", language: "TypeScript", pushed_at: "2026-05-29", size: 4000, html_url: "https://github.com/justinalonsomm/tecverse-platform" },
    { name: "LenguajesProgramaci-n", description: "Trabajos del curso de Lenguajes de Programación", language: "Python", pushed_at: "2024-05-23", size: 500, html_url: "https://github.com/justinalonsomm/LenguajesProgramaci-n" },
    { name: "-Othello-Game-Implementation-with-Prolog-and-Python-GUI-", description: "Othello con Prolog y GUI en Python", language: "Python", pushed_at: "2024-04-29", size: 400, html_url: "https://github.com/justinalonsomm/-Othello-Game-Implementation-with-Prolog-and-Python-GUI-" },
    { name: "Trabajos-de-POO", description: "Trabajos del curso de POO", language: "Java", pushed_at: "2023-05-27", size: 600, html_url: "https://github.com/justinalonsomm/Trabajos-de-POO" }
  ];

  const ago = iso => {
    const d = (Date.now() - new Date(iso)) / 864e5;
    const rtf = new Intl.RelativeTimeFormat(en ? "en" : "es", { numeric: "auto" });
    if (d < 1) return rtf.format(0, "day");
    if (d < 30) return rtf.format(-Math.round(d), "day");
    if (d < 365) return rtf.format(-Math.round(d / 30), "month");
    return rtf.format(-Math.round(d / 365), "year");
  };
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pretty = n => n.replace(/^-+|-+$/g, "").replace(/[-_]+/g, " ");

  const render = (repos, live) => {
    repos = repos.filter(r => !r.fork && (r.language || r.description));
    document.getElementById("ghRepos").textContent = repos.length;
    const w = {};
    repos.forEach(r => { if (r.language) w[r.language] = (w[r.language] || 0) + Math.max(r.size, 50); });
    const total = Object.values(w).reduce((a, b) => a + b, 0) || 1;
    const langs = Object.entries(w).sort((a, b) => b[1] - a[1]);
    document.getElementById("ghLangsN").textContent = langs.length;
    const bar = document.getElementById("ghBar");
    bar.innerHTML = langs.map(([l]) => `<span style="background:${color(l)}" data-w="${(w[l] / total * 100).toFixed(1)}"></span>`).join("");
    document.getElementById("ghLegend").innerHTML = langs.map(([l, v]) =>
      `<li><i style="background:${color(l)}"></i>${esc(l)} <em>${(v / total * 100).toFixed(0)}%</em></li>`).join("");
    const list = repos.slice().sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 5);
    document.getElementById("ghList").innerHTML = list.map(r => `
      <li><a href="${esc(r.html_url)}" target="_blank" rel="noopener" data-cursor="${en ? "Open" : "Abrir"}">
        <b>${esc(pretty(r.name))}<small>${esc(r.description || "")}</small></b>
        <span class="lang">${r.language ? `<i style="background:${color(r.language)}"></i>${esc(r.language)}` : ""}</span>
        <time datetime="${esc(r.pushed_at)}">${ago(r.pushed_at)}</time>
      </a></li>`).join("");
    if (!live) el.querySelector(".gh__live i").style.background = "#c9c9cd";

    const grow = () => [...bar.children].forEach(s => s.style.width = s.dataset.w + "%");
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; io.disconnect();
      requestAnimationFrame(grow);
      if (window.gsap) gsap.from("#ghList li", { y: 24, opacity: 0, duration: .9, ease: "expo.out", stagger: .07 });
    }, { threshold: .2 });
    io.observe(el);
  };

  const KEY = "gh-cache-v1";
  try {
    const c = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (c && Date.now() - c.t < 30 * 60e3) { render(c.d, true); return; }
  } catch (e) {}

  fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, { headers: { Accept: "application/vnd.github+json" } })
    .then(r => r.ok ? r.json() : Promise.reject(r.status))
    .then(d => {
      const slim = d.map(r => ({ name: r.name, description: r.description, language: r.language, pushed_at: r.pushed_at, size: r.size, html_url: r.html_url, fork: r.fork }));
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: slim })); } catch (e) {}
      render(slim, true);
    })
    .catch(() => render(FALLBACK, false));
})();
