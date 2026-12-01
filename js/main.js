/* Justin Martínez — Portafolio · interacciones */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof window.gsap !== "undefined";
  const D = window.DATA || { projects: [], semesters: [] };

  /* ---------- Render: proyectos ---------- */
  const cardsEl = $("#cards");
  const arrow = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const lock = '<svg viewBox="0 0 24 24" width="15" height="15"><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  D.projects.forEach((p, i) => {
    const tag = p.url ? "a" : "div";
    const el = document.createElement(tag);
    el.className = "card" + (p.featured ? " card--featured" : "");
    el.dataset.cat = p.cat;
    if (p.url) { el.href = p.url; el.target = "_blank"; el.rel = "noopener"; el.dataset.cursor = "Abrir"; }
    el.innerHTML = `
      <div class="card__top"><span class="card__num">${String(i + 1).padStart(2, "0")}</span>
        <span class="card__arrow ${p.url ? "" : "card__arrow--lock"}" title="${p.url ? "Ver" : "Repositorio privado"}">${p.url ? arrow : lock}</span></div>
      <h3>${p.title}</h3>
      ${p.role ? `<span class="card__role">${p.role}</span>` : ""}
      <p>${p.desc}</p>
      <div class="card__tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>`;
    cardsEl.appendChild(el);
  });

  /* ---------- Render: semestres ---------- */
  const tabs = $("#semTabs"), panel = $("#semPanel");
  const renderSem = (n, animate = true) => {
    $$("button", tabs).forEach(b => b.classList.toggle("is-active", b.dataset.sem === String(n)));
    const list = n === "all" ? D.semesters.flatMap(s => s.courses) : D.semesters.find(s => s.n === n).courses;
    panel.innerHTML = list.map(([code, name]) =>
      `<div class="course"><span class="course__code">${code}<i></i></span><b>${name}</b></div>`).join("");
    if (animate && hasGsap && !reduce) {
      gsap.fromTo($$(".course", panel),
        { y: 26, opacity: 0, rotateX: -35, transformPerspective: 600 },
        { y: 0, opacity: 1, rotateX: 0, duration: .7, ease: "expo.out", stagger: .04, clearProps: "transform" });
    }
  };
  D.semesters.forEach(s => {
    const b = document.createElement("button");
    b.dataset.sem = s.n; b.textContent = (window.LANG === "en" ? "Semester " : "Semestre ") + s.n;
    b.addEventListener("click", () => renderSem(s.n));
    tabs.appendChild(b);
  });
  const allBtn = document.createElement("button");
  allBtn.dataset.sem = "all"; allBtn.textContent = (window.LANG === "en" ? "All" : "Todos") + " · 39";
  allBtn.addEventListener("click", () => renderSem("all"));
  tabs.appendChild(allBtn);
  renderSem(1, false);

  /* ---------- Split text ---------- */
  const splitChars = el => {
    const text = el.textContent;
    el.innerHTML = "";
    [...text].forEach(ch => {
      const s = document.createElement("span");
      s.className = "char"; s.textContent = ch === " " ? " " : ch;
      el.appendChild(s);
    });
    return $$(".char", el);
  };
  $$("[data-split]").forEach(splitChars);
  const ct = $(".contact__title");
  if (ct) { const dot = ct.querySelector(".dot"); ct.removeChild(dot); const t = document.createElement("span"); t.textContent = ct.textContent; ct.textContent = ""; ct.appendChild(t); splitChars(t); ct.appendChild(dot); }

  const prof = $("#profileText");
  if (prof) prof.innerHTML = prof.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");

  /* ---------- Clock + year ---------- */
  const clock = $("#clock");
  const tick = () => { try { clock.textContent = new Date().toLocaleTimeString("es-CR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Costa_Rica" }); } catch (e) {} };
  tick(); setInterval(tick, 15000);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Copy mail ---------- */
  const toast = $("#toast");
  $("#copyMail").addEventListener("click", async () => {
    const mail = "justinalonsomm@gmail.com";
    try { await navigator.clipboard.writeText(mail); toast.textContent = window.LANG === "en" ? "Email copied" : "Correo copiado"; }
    catch (e) { location.href = "mailto:" + mail; toast.textContent = window.LANG === "en" ? "Opening email…" : "Abriendo correo…"; }
    toast.classList.add("is-on"); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove("is-on"), 2200);
  });

  /* ---------- Mobile menu ---------- */
  $("#burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  $$("[data-menu]").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ---------- Orbit layout ---------- */
  const layoutOrbit = () => {
    $$(".orbit__ring").forEach((ring, ri) => {
      const spans = $$(":scope > span", ring);
      const r = ring.offsetWidth / 2;
      spans.forEach((s, i) => {
        if (!s.querySelector("em")) s.innerHTML = `<em>${s.textContent}</em>`;
        s.style.setProperty("--a", (360 / spans.length * i + ri * 23) + "deg");
        s.style.setProperty("--r", -r + "px");
      });
    });
  };
  layoutOrbit(); addEventListener("resize", layoutOrbit);

  /* ---------- Fallback sin GSAP ---------- */
  if (!hasGsap) {
    $("#loader").remove(); document.body.classList.remove("is-loading");
    $$(".w").forEach(w => w.classList.add("is-lit"));
    $$(".checklist li").forEach(l => l.classList.add("is-done"));
    $$("[data-count]").forEach(c => c.textContent = c.dataset.count);
    $$("video[data-src]").forEach(v => { v.src = v.dataset.src; v.play().catch(() => {}); });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!reduce && typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  /* ---------- Curtain transition between modules ---------- */
  const curtain = $("#curtain"), cTitle = $("#curtainTitle"), cIdx = $("#curtainIdx");
  let curtainBusy = false;
  const jumpTo = (t, id) => {
    const off = id === "#inicio" ? 0 : -20;
    if (lenis) lenis.scrollTo(t, { offset: off, immediate: true, force: true });
    else scrollTo(0, t.getBoundingClientRect().top + scrollY + off);
    ScrollTrigger.update();
  };
  const goCurtain = (t, id, label) => {
    if (curtainBusy) return; curtainBusy = true;
    const idx = $(".sec-head__idx", t);
    cIdx.textContent = idx ? (idx.dataset.final || idx.textContent) : "00 / 08";
    cTitle.innerHTML = ""; const span = document.createElement("span"); span.textContent = label; cTitle.appendChild(span);
    const chars = splitChars(span);
    gsap.timeline({ onComplete: () => { curtainBusy = false; gsap.set(curtain, { visibility: "hidden" }); } })
      .set(curtain, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" })
      .set(chars, { yPercent: 110 })
      .to(curtain, { clipPath: "inset(0% 0% 0% 0%)", duration: .7, ease: "expo.inOut" })
      .to(chars, { yPercent: 0, duration: .6, ease: "expo.out", stagger: .025 }, "-=.25")
      .from(cIdx, { opacity: 0, y: 10, duration: .4 }, "<")
      .add(() => jumpTo(t, id))
      .to(chars, { yPercent: -110, duration: .45, ease: "expo.in", stagger: .015 }, "+=.25")
      .to(curtain, { clipPath: "inset(0% 0% 100% 0%)", duration: .8, ease: "expo.inOut" }, "-=.2");
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
    const id = a.getAttribute("href"); const t = id.length > 1 && $(id);
    if (!t) return; e.preventDefault();
    const label = a.dataset.label || (a.matches("[data-nav],[data-menu]") ? a.textContent.trim() : "");
    if (label && !reduce) { setTimeout(() => goCurtain(t, id, label), a.matches("[data-menu]") ? 350 : 0); return; }
    lenis ? lenis.scrollTo(t, { offset: id === "#inicio" ? 0 : -20, duration: 1.6 }) : t.scrollIntoView({ behavior: "smooth" });
  }));

  /* ---------- Initial states ---------- */
  gsap.set(".hero__title .char", { yPercent: 115, rotate: 6 });
  gsap.set(".reveal-up", { y: 30, opacity: 0 });
  gsap.set(".hero__top, .hero__wheel, .nav", { opacity: 0, y: -10 });

  /* ---------- Loader ---------- */
  const num = $("#loaderNum"), bar = $("#loaderBar");
  const counter = { v: 0 };
  const intro = gsap.timeline({ paused: true });
  intro
    .to(".hero__title .char", { yPercent: 0, rotate: 0, duration: 1.2, ease: "expo.out", stagger: .035 })
    .to(".hero__top, .hero__wheel, .nav", { opacity: 1, y: 0, duration: .9, ease: "expo.out", stagger: .08 }, "-=.9")
    .to(".hero .reveal-up", { opacity: 1, y: 0, duration: .9, ease: "expo.out", stagger: .1 }, "-=.8");

  const finishLoad = () => {
    document.body.classList.remove("is-loading");
    lenis && lenis.start();
    $("#loader").remove();
    intro.play();
    setTimeout(() => ScrollTrigger.refresh(), 0);
  };

  let skip = false;
  try { skip = sessionStorage.getItem("skipLoader") === "1"; sessionStorage.removeItem("skipLoader"); } catch (e) {}
  if (reduce || skip) {
    finishLoad();
    if (skip) { let y = 0; try { y = +sessionStorage.getItem("scrollY") || 0; } catch (e) {}
      const restore = () => { scrollTo(0, y); lenis && lenis.scrollTo(y, { immediate: true, force: true }); ScrollTrigger.update(); };
      setTimeout(restore, 80); setTimeout(restore, 400); }
  }
  else {
    gsap.timeline()
      .to(counter, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => {
        num.textContent = String(Math.round(counter.v)).padStart(3, "0");
        bar.style.width = counter.v + "%";
      } })
      .from(".loader__im", { yPercent: 60, opacity: 0, duration: .8, ease: "expo.out" }, 0)
      .to(".loader__im", { yPercent: -60, opacity: 0, duration: .6, ease: "expo.in" }, 1.1)
      .fromTo(".loader__name", { yPercent: 50, opacity: 0, filter: "blur(10px)" }, { yPercent: 0, opacity: 1, filter: "blur(0px)", duration: .8, ease: "expo.out" }, 1.55)
      .to(".loader__count, .loader__bar", { opacity: 0, duration: .3 }, 2.1)
      .to("#loader", { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, 2.4)
      .add(() => { document.body.classList.remove("is-loading"); intro.play(); lenis && lenis.start(); }, 2.85)
      .add(() => { $("#loader").remove(); ScrollTrigger.refresh(); });
    gsap.set("#loader", { clipPath: "inset(0 0 0% 0)" });
  }

  /* ---------- Cursor + magnetic ---------- */
  if (fine && !reduce) {
    const c = $("#cursor"), d = $("#cursorDot"), lab = $("#cursorLabel");
    const xc = gsap.quickTo(c, "x", { duration: .45, ease: "power3" }), yc = gsap.quickTo(c, "y", { duration: .45, ease: "power3" });
    const xd = gsap.quickTo(d, "x", { duration: .08 }), yd = gsap.quickTo(d, "y", { duration: .08 });
    addEventListener("pointermove", e => { xc(e.clientX); yc(e.clientY); xd(e.clientX); yd(e.clientY); });
    document.addEventListener("pointerover", e => {
      const lbl = e.target.closest("[data-cursor]");
      const link = e.target.closest("a, button");
      c.classList.toggle("is-label", !!lbl); lab.textContent = lbl ? lbl.dataset.cursor : "";
      c.classList.toggle("is-hover", !lbl && !!link);
      d.style.opacity = lbl ? 0 : 1;
    });
    $$("[data-magnetic]").forEach(el => {
      const xt = gsap.quickTo(el, "x", { duration: .6, ease: "elastic.out(1,.4)" }), yt = gsap.quickTo(el, "y", { duration: .6, ease: "elastic.out(1,.4)" });
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .3); yt((e.clientY - r.top - r.height / 2) * .35); });
      el.addEventListener("pointerleave", () => { xt(0); yt(0); });
    });
    // Hero spotlight
    const spot = $("#heroSpot");
    const xs = gsap.quickTo(spot, "x", { duration: 1.2, ease: "power3" }), ys = gsap.quickTo(spot, "y", { duration: 1.2, ease: "power3" });
    $(".hero").addEventListener("pointermove", e => { const r = e.currentTarget.getBoundingClientRect(); xs(e.clientX - r.left); ys(e.clientY - r.top); });
  }

  /* ---------- Role wheel ---------- */
  const items = $$("#wheel li"); let wi = 0;
  const wheelUl = $("#wheel ul");
  const setWheel = () => {
    items.forEach((li, i) => li.classList.toggle("is-on", i === wi));
    gsap.to(wheelUl, { y: `${(1 - wi) * 1.2}em`, duration: .9, ease: "expo.inOut" });
    items.forEach((li, i) => gsap.to(li, { rotateX: (i - wi) * -28, opacity: Math.max(0, 1 - Math.abs(i - wi) * .45), duration: .9, ease: "expo.inOut" }));
  };
  setWheel(); setInterval(() => { wi = (wi + 1) % items.length; setWheel(); }, 2200);

  /* ---------- Nav: progress, hide/show, active indicator ---------- */
  const nav = $("#nav"), progress = $("#progress"), ind = $("#navIndicator");
  let lastY = 0;
  const navLinks = $$("[data-nav]");
  const navSecs = navLinks.map(a => $(a.getAttribute("href")));
  let curInd;
  const moveInd = a => {
    if (a === curInd) return; curInd = a;
    navLinks.forEach(l => l.classList.toggle("is-active", l === a));
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1; ind.style.width = a.offsetWidth + "px"; ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  const updateNav = () => {
    let active = null;
    navSecs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) active = navLinks[i]; });
    moveInd(active);
  };
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: self => {
    gsap.set(progress, { scaleX: self.progress });
    const y = self.scroll();
    nav.classList.toggle("is-hidden", y > lastY && y > 300 && !document.body.classList.contains("menu-open"));
    lastY = y;
    updateNav();
  }, onRefresh: updateNav });

  /* ---------- Marquee (velocity-aware) ---------- */
  const track = $("#marquee");
  track.innerHTML += track.innerHTML;
  const mq = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: s => {
    const v = gsap.utils.clamp(-4, 4, s.getVelocity() / 400);
    gsap.to(mq, { timeScale: (v < 0 ? -1 : 1) * (1 + Math.abs(v)), duration: .3, overwrite: true });
    gsap.to(mq, { timeScale: v < 0 ? -1 : 1, duration: 1.2, delay: .3 });
  } });

  /* ---------- Scramble text ---------- */
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·";
  const scramble = el => {
    const final = el.dataset.final || (el.dataset.final = el.textContent);
    let f = 0; const total = 16;
    clearInterval(el._sc);
    el._sc = setInterval(() => {
      el.textContent = [...final].map((ch, i) => (ch === " " || i < (f / total) * final.length) ? ch : glyphs[Math.random() * glyphs.length | 0]).join("");
      if (++f > total) { clearInterval(el._sc); el.textContent = final; }
    }, 45);
  };

  /* ---------- Module enter transitions ---------- */
  $$(".module").forEach(mod => {
    const head = $(".sec-head", mod);
    const masks = $$(".big-title .mask > span", mod);
    const tl = gsap.timeline({ scrollTrigger: { trigger: mod, start: "top 78%", once: true } });
    if (head) {
      gsap.set(head, { borderBottomColor: "transparent" });
      head.style.backgroundImage = "linear-gradient(var(--ink), var(--ink))";
      head.style.backgroundRepeat = "no-repeat";
      head.style.backgroundPosition = "0 100%";
      tl.fromTo(head, { backgroundSize: "0% 1px" }, { backgroundSize: "100% 1px", duration: 1.4, ease: "expo.inOut" }, 0)
        .from($$("span", head), { y: 14, opacity: 0, duration: .8, ease: "expo.out", stagger: .08, onStart: () => $$("span", head).forEach(scramble) }, .1);
    }
    if (masks.length) tl.from(masks, { yPercent: 110, rotate: 3, duration: 1.2, ease: "expo.out", stagger: .09 }, .15);
    $$(".reveal-up", mod).forEach(el => tl.to(el, { y: 0, opacity: 1, duration: 1, ease: "expo.out" }, .35));
  });
  // reveal-up outside modules (fallback)
  $$(".reveal-up").filter(el => !el.closest(".module") && !el.closest(".hero")).forEach(el => gsap.to(el, { y: 0, opacity: 1, scrollTrigger: { trigger: el, start: "top 88%" } }));

  /* ---------- Counters ---------- */
  $$("[data-count]").forEach(el => {
    const o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () =>
      gsap.to(o, { v: +el.dataset.count, duration: 2, ease: "expo.out", onUpdate: () => el.textContent = Math.round(o.v) }) });
  });
  gsap.from(".stat", { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", stagger: .1, scrollTrigger: { trigger: ".stats", start: "top 85%", once: true } });

  /* ---------- Profile words light-up (scrub) ---------- */
  const words = $$("#profileText .w");
  ScrollTrigger.create({ trigger: "#profileText", start: "top 80%", end: "bottom 45%", scrub: true, onUpdate: s => {
    const n = Math.round(s.progress * words.length);
    words.forEach((w, i) => w.classList.toggle("is-lit", i < n));
  } });
  gsap.from(".profile .chip", { y: 20, opacity: 0, stagger: .06, duration: .8, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: ".profile .chips", start: "top 90%", once: true } });

  /* ---------- Timeline ---------- */
  gsap.to("#timelineFill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 60%", end: "bottom 60%", scrub: true } });
  $$(".tl-item").forEach(it => {
    ScrollTrigger.create({ trigger: it, start: "top 60%", onEnter: () => it.classList.add("is-on"), onLeaveBack: () => it.classList.remove("is-on") });
    gsap.from(it.querySelectorAll(".tl-item__meta, h3, li, .tl-item__tags"), { x: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .06, scrollTrigger: { trigger: it, start: "top 82%", once: true } });
  });

  /* ---------- Cards: entrance, tilt, spotlight ---------- */
  const cards = $$(".card");
  ScrollTrigger.batch(cards, { start: "top 90%", once: true, onEnter: b => gsap.fromTo(b,
    { y: 70, opacity: 0, clipPath: "inset(12% 6% 0% 6% round 22px)" },
    { y: 0, opacity: 1, clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.2, ease: "expo.out", stagger: .08, clearProps: "clipPath,transform" }) });
  gsap.set(cards, { opacity: 0 });
  if (fine && !reduce) cards.forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.style.setProperty("--mx", px * 100 + "%"); card.style.setProperty("--my", py * 100 + "%");
      card.style.setProperty("--rx", (.5 - py) * 7 + "deg"); card.style.setProperty("--ry", (px - .5) * 9 + "deg");
    });
    card.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
  });

  /* ---------- Filters ---------- */
  const fBtns = $$("#filters button"), pill = $("#filterPill");
  const movePill = b => { pill.style.width = b.offsetWidth + "px"; pill.style.transform = `translateX(${b.offsetLeft - 4}px)`; pill.style.left = "4px"; };
  requestAnimationFrame(() => movePill(fBtns[0]));
  addEventListener("resize", () => movePill($("#filters .is-active")));
  fBtns.forEach(b => b.addEventListener("click", () => {
    fBtns.forEach(x => x.classList.toggle("is-active", x === b)); movePill(b);
    const f = b.dataset.filter;
    gsap.to(cards, { opacity: 0, y: 20, scale: .97, duration: .3, ease: "power2.in", onComplete: () => {
      cards.forEach(c => c.classList.toggle("is-out", f !== "all" && c.dataset.cat !== f));
      const vis = cards.filter(c => !c.classList.contains("is-out"));
      gsap.fromTo(vis, { opacity: 0, y: 40, scale: .97 }, { opacity: 1, y: 0, scale: 1, duration: .8, ease: "expo.out", stagger: .05, clearProps: "transform" });
      ScrollTrigger.refresh();
    } });
  }));

  /* ---------- Content rail (pinned horizontal + swing) ---------- */
  const railTrack = $("#railTrack"), reels = $$(".reel", railTrack);
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    const gut = () => parseFloat(getComputedStyle($("#contenido")).paddingLeft) || 0;
    const dist = () => Math.max(0, railTrack.scrollWidth - innerWidth + gut() * 2);
    const st = gsap.to(railTrack, { x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: "#contenido", start: "top top", end: () => "+=" + dist(), pin: true, scrub: .8, invalidateOnRefresh: true,
        onUpdate: s => {
          const v = gsap.utils.clamp(-14, 14, s.getVelocity() / -120);
          reels.forEach((r, i) => gsap.to(r, { rotateZ: v * (1 + (i % 3) * .15), duration: .4, overwrite: "auto" }));
          clearTimeout(railTrack._t); railTrack._t = setTimeout(() => reels.forEach(r => gsap.to(r, { rotateZ: 0, duration: 1.6, ease: "elastic.out(1,.3)" })), 120);
        } } });
    return () => st.scrollTrigger && st.scrollTrigger.kill();
  });
  gsap.from(reels, { y: -60, rotateZ: -8, opacity: 0, duration: 1.4, ease: "elastic.out(1,.5)", stagger: .08, scrollTrigger: { trigger: "#rail", start: "top 85%", once: true } });
  // hover swing (desktop)
  if (fine) reels.forEach(r => {
    r.addEventListener("pointerenter", () => gsap.fromTo(r, { rotateZ: -4 }, { rotateZ: 0, duration: 1.4, ease: "elastic.out(1,.25)" }));
  });
  // lazy load + autoplay when visible
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src;
      v.play().then(() => v.closest(".reel").classList.add("is-playing")).catch(() => {});
    } else { v.pause(); v.closest(".reel").classList.remove("is-playing"); }
  }), { threshold: .35 });
  $$("video[data-src]").forEach(v => io.observe(v));

  /* ---------- Checklist ---------- */
  $$(".checklist li").forEach(li => ScrollTrigger.create({ trigger: li, start: "top 62%",
    onEnter: () => li.classList.add("is-done"), onLeaveBack: () => li.classList.remove("is-done") }));

  /* ---------- Education ring + certs ---------- */
  const C = 2 * Math.PI * 86;
  gsap.fromTo("#ringFg", { strokeDashoffset: C }, { strokeDashoffset: C * (1 - 39 / 45), duration: 2.2, ease: "expo.out", scrollTrigger: { trigger: ".ring-wrap", start: "top 85%", once: true } });
  gsap.from(".edu-certs div", { y: 30, opacity: 0, stagger: .08, duration: 1, ease: "expo.out", clearProps: "transform", scrollTrigger: { trigger: ".edu-certs", start: "top 90%", once: true } });
  gsap.from(".edu-card h2", { y: 40, opacity: 0, filter: "blur(8px)", duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".edu-card", start: "top 85%", once: true } });
  ScrollTrigger.create({ trigger: ".semesters", start: "top 85%", once: true, onEnter: () => renderSem(1) });

  /* ---------- Orbit entrance ---------- */
  gsap.from(".orbit__ring", { scale: .6, opacity: 0, duration: 1.6, ease: "expo.out", stagger: .12, scrollTrigger: { trigger: ".orbit", start: "top 85%", once: true } });
  gsap.from(".orbit__core", { scale: 0, duration: 1.2, ease: "back.out(1.6)", scrollTrigger: { trigger: ".orbit", start: "top 85%", once: true } });

  /* ---------- Contact ---------- */
  const tChars = $$(".contact__title .char");
  gsap.fromTo(tChars, { yPercent: 100, opacity: 0, rotate: 8 }, { yPercent: 0, opacity: 1, rotate: 0, duration: 1.2, ease: "expo.out", stagger: .04, scrollTrigger: { trigger: ".contact__title", start: "top 95%", once: true } });
  if (fine) tChars.forEach(ch => ch.addEventListener("pointerenter", () =>
    gsap.timeline().to(ch, { yPercent: -10, rotate: -5, duration: .35, ease: "power3.out" }).to(ch, { yPercent: 0, rotate: 0, duration: 1, ease: "elastic.out(1,.35)" })));
  gsap.from(".contact__mail, .contact__links a", { y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: .07, scrollTrigger: { trigger: ".contact__mail", start: "top 92%", once: true } });

  /* ---------- Hero parallax on scroll ---------- */
  gsap.to(".hero__title", { yPercent: 18, opacity: .15, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
