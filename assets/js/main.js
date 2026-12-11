/* Behaviour for the static portfolio. Content comes from content.js; markup uses Tailwind classes. */
(function () {
  "use strict";

  const C = CONTENT;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Number(n).toLocaleString("en-GB");
  const img = (name) => imageSrc(name);
  const icon = (name, cls = "size-5") => `<i data-lucide="${esc(name)}" class="${cls}" aria-hidden="true"></i>`;
  const html = (s) => { const t = document.createElement("template"); t.innerHTML = s.trim(); return t.content.firstElementChild; };

  /* ---------- Navigation ---------- */
  /* Five key links for the header and mobile menu. Work Samples is not listed, because Case Studies links to it. */
  const NAV = [["services", "Services"], ["work", "Case Studies"], ["about", "About"], ["faq", "FAQ"], ["contact", "Contact"]];
  const HEADER_NAV = NAV;
  /* Footer keeps the full list of sections, without Work Samples or Tools. */
  const FOOTER_NAV = [["services", "Services"], ["process", "How I Work"], ["work", "Case Studies"], ["about", "About"], ["experience", "Experience"], ["certificates", "Certificates"], ["testimonials", "Testimonials"], ["faq", "FAQ"], ["contact", "Contact"]];
  const linkClass = "rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-soft hover:text-primary";
  $("#nav-links").innerHTML = HEADER_NAV.map(([id, label]) => `<li><a href="#${id}" data-nav="${id}" class="${linkClass} text-muted-foreground">${esc(label)}</a></li>`).join("");
  $("#mobile-links").innerHTML = NAV.map(([id, label]) => `<li><a href="#${id}" data-nav="${id}" class="block rounded-xl px-4 py-4 font-medium transition-colors hover:bg-soft hover:text-primary">${esc(label)}</a></li>`).join("");
  $("#footer-links").innerHTML = FOOTER_NAV.map(([id, label]) => `<li><a href="#${id}" class="hover:text-accent">${esc(label)}</a></li>`).join("");

  function setActive(id) {
    $$("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === id;
      a.classList.toggle("bg-soft", on);
      a.classList.toggle("text-primary", on);
      a.classList.toggle("text-muted-foreground", !on);
      on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
    });
  }
  const navObserver = new IntersectionObserver((entries) => {
    const best = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (best) setActive(best.target.id);
  }, { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.2, 0.5, 1] });
  NAV.forEach(([id]) => { const s = document.getElementById(id); if (s) navObserver.observe(s); });

  const menuBtn = $("#menu-toggle"), mobileNav = $("#mobile-nav"), menuCloseBtn = $("#mobile-nav-close");
  const updateMenuButton = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = icon(open ? "x" : "menu", "size-5");
    if (window.lucide) lucide.createIcons({ attrs: {} });
  };
  const setMenu = (open) => {
    if (open === mobileNav.open) return;
    if (open) {
      mobileNav.showModal();
      document.body.classList.add("mobile-menu-open");
      updateMenuButton(true);
      menuCloseBtn.focus();
    } else {
      mobileNav.close();
    }
  };
  menuBtn.addEventListener("click", () => setMenu(!mobileNav.open));
  menuCloseBtn.addEventListener("click", () => setMenu(false));
  mobileNav.addEventListener("close", () => {
    document.body.classList.remove("mobile-menu-open");
    updateMenuButton(false);
    if (window.innerWidth < 1024) menuBtn.focus();
  });
  mobileNav.addEventListener("click", (event) => {
    const bounds = mobileNav.getBoundingClientRect();
    if (event.target === mobileNav && event.clientX < bounds.left) setMenu(false);
  });
  $$("#mobile-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && mobileNav.open) setMenu(false);
  });
  $("#back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  /* ---------- Theme ---------- */
  const themeBtn = $("#theme-toggle");
  function paintTheme() {
    const light = document.documentElement.classList.contains("theme-light");
    themeBtn.innerHTML = icon(light ? "moon" : "sun", "size-4");
    themeBtn.setAttribute("aria-pressed", String(light));
    themeBtn.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
    if (window.lucide) lucide.createIcons();
  }
  themeBtn.addEventListener("click", () => {
    const light = !document.documentElement.classList.contains("theme-light");
    document.documentElement.classList.toggle("theme-light", light);
    try { localStorage.setItem("ou-theme", light ? "light" : "dark"); } catch (e) {}
    paintTheme();
  });

  /* ---------- Trust strip: fixed band under the hero, contents scroll right to left ---------- */
  const trackEl = $("#trust-track");
  const trustItems = C.stats.map((s) => `<span class="flex shrink-0 items-baseline gap-3 px-8 whitespace-nowrap"><span class="font-display text-2xl font-bold text-white">${esc(Number(s.value).toLocaleString("en-US"))}${esc(s.suffix)}</span><span class="text-sm text-white/85">${esc(s.label)}</span></span>`).join("");
  /* Two identical copies so the -50% marquee loop is seamless */
  trackEl.innerHTML = trustItems + trustItems;
  /* ---------- Reveal on scroll (directional) ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  const observeReveal = (root = document) => $$("[data-reveal]:not(.is-in)", root).forEach((el) => revealObserver.observe(el));
  const DIRS = ["left", "up", "right"];

  /* ---------- Render: problems, services, process ---------- */
  $("#problem-grid").innerHTML = C.problems.items.map((p, i) => `
    <div data-reveal="${DIRS[i]}" style="--d:${i * 120}ms" class="h-full">
      <article class="glass h-full rounded-3xl p-7">${icon(p.icon, "size-7 text-primary")}<h3 class="mt-5 text-xl font-bold">${esc(p.title)}</h3><p class="mt-3 leading-relaxed text-muted-foreground">${esc(p.text)}</p></article>
    </div>`).join("");
  $("#problem-closing").textContent = C.problems.closing;

  $("#services-intro").textContent = C.services.intro;
  $("#service-grid").innerHTML = C.services.items.map((s, i) => `
    <div data-reveal="${DIRS[i]}" style="--d:${i * 100}ms" class="h-full">
      <article class="tilt-card glass relative isolate h-full overflow-hidden rounded-3xl p-6 md:p-7 ${i === 0 ? "border-primary/60 shadow-lift" : ""}">
        <span aria-hidden="true" class="pointer-events-none absolute inset-0 -z-10" style="background: radial-gradient(260px circle at var(--lx,50%) var(--ly,50%), rgb(45 212 191 / 14%), transparent 70%)"></span>
        ${i === 0 ? '<span class="absolute right-5 top-5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">Featured</span>' : ""}
        <span class="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">${icon(s.icon, "size-6")}</span>
        <h3 class="mt-5 text-xl font-bold">${esc(s.title)}</h3>
        <p class="mt-2 text-sm font-semibold text-primary">Best for: ${esc(s.bestFor)}</p>
        <p class="mt-4 text-sm leading-relaxed text-muted-foreground">${esc(s.intro)}</p>
        <ul class="mt-5 space-y-3">${s.bullets.map((b) => `<li class="flex gap-2.5 text-sm">${icon("check", "mt-0.5 size-4 shrink-0 text-primary")}${esc(b)}</li>`).join("")}</ul>
        <p class="mt-5 text-sm font-semibold">${esc(C.services.pricing)}</p>
        <a href="${esc(C.links.booking)}" target="_blank" rel="noopener noreferrer" data-track="click_book_call" data-label="${esc(s.title)}" class="btn btn-primary mt-5 w-full">${icon("calendar-check", "size-4")}Book an intro call</a>
      </article>
    </div>`).join("");

  // Process: a timeline whose line fills with scroll.
  $("#process-list").innerHTML = `
    <span aria-hidden="true" class="absolute left-5 right-5 top-5 hidden h-px bg-primary/20 md:block"><span class="line-x block h-full bg-primary"></span></span>
    <span aria-hidden="true" class="absolute bottom-5 left-5 top-5 w-px bg-primary/20 md:hidden"><span class="line-y block h-full w-full bg-primary"></span></span>
    ${C.process.map((p, i) => `
      <li data-reveal="up" style="--d:${i * 120}ms" class="group relative flex gap-4 md:block">
        <span class="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-primary/50 bg-background font-display font-bold text-primary transition-shadow duration-500 group-[.is-in]:shadow-[0_0_0_8px_rgb(45_212_191/0.14)]">${String(i + 1).padStart(2, "0")}</span>
        <div class="pb-2 md:mt-5"><h3 class="font-bold">${esc(p.title)}</h3><p class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(p.text)}</p></div>
      </li>`).join("")}`;
  const processList = $("#process-list");
  function updateTimeline() {
    const r = processList.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.75, end = vh * 0.45;
    const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
    processList.style.setProperty("--p", reduce ? 1 : p.toFixed(3));
  }

  /* ---------- Case studies ---------- */
  const caseBody = $("#case-body"), caseDialog = $("#case-dialog");
  $("#case-grid").innerHTML = C.caseStudies.map((c, i) => `
    <div data-reveal="${DIRS[i % 2 === 0 ? 0 : 2]}" style="--d:${(i % 2) * 100}ms" class="h-full">
      <article class="glass flex h-full flex-col overflow-hidden rounded-3xl">
        <div class="relative grid aspect-[16/9] place-items-center overflow-hidden bg-soft">
          ${c.images[0] ? `<img src="${img(c.images[0])}" alt="${esc(c.title)} work sample" width="1200" height="675" loading="lazy" class="h-full w-full object-contain">` : icon("sparkles", "size-8 text-primary")}
          <span class="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-primary">CASE ${String(i + 1).padStart(2, "0")}</span>
        </div>
        <div class="flex flex-1 flex-col p-6">
          <h3 class="text-xl font-bold">${esc(c.title)}</h3>
          <p class="mt-3 flex-1 leading-relaxed text-muted-foreground">${esc(c.result)}</p>
          <button type="button" data-case="${i}" class="mt-4 inline-flex items-center gap-2 self-start font-semibold text-primary">View case study ${icon("arrow-down", "size-4")}</button>
        </div>
      </article>
    </div>`).join("");
  $("#case-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-case]");
    if (!btn) return;
    const c = C.caseStudies[Number(btn.dataset.case)];
    $("#case-title").textContent = c.title;
    caseBody.innerHTML = [["Problem", c.problem], ["What I did", c.action], ["Result", c.result]].map(([h, t]) => `<div><h4 class="font-bold text-primary">${h}</h4><p class="mt-2 leading-relaxed">${esc(t)}</p></div>`).join("")
      + c.images.map((n) => `<img src="${img(n)}" alt="${esc(c.title)} supporting evidence" width="1200" height="900" loading="lazy" class="w-full object-contain">`).join("");
    caseDialog.showModal();
    track("open_case_study", { title: c.title });
  });
  $("#case-close").addEventListener("click", () => caseDialog.close());
  caseDialog.addEventListener("click", (e) => { if (e.target === caseDialog) caseDialog.close(); });

  /* ---------- Work samples + viewer ---------- */
  const PAGE = 6;
  let filter = "All", shown = PAGE, list = [];
  const filtersEl = $("#filters");
  const countFor = (cat) => (cat === "All" ? C.workSamples : C.workSamples.filter((s) => s.category === cat)).length;
  filtersEl.innerHTML = ["All", ...C.workCategories].map((c) => `<button type="button" data-filter="${esc(c)}" aria-pressed="false" class="btn min-h-11 rounded-lg px-4 py-2 text-sm font-semibold"><span>${esc(c)}</span> <span class="tabular-nums opacity-70">${countFor(c)}</span></button>`).join("");

  function renderWork() {
    const all = filter === "All" ? C.workSamples : C.workSamples.filter((s) => s.category === filter);
    list = all.slice(0, shown);
    $$("[data-filter]", filtersEl).forEach((b) => {
      const on = b.dataset.filter === filter;
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("bg-primary", on);
      b.classList.toggle("text-primary-foreground", on);
      b.classList.toggle("bg-soft", !on);
      b.classList.toggle("text-foreground", !on);
    });
    $("#work-status").textContent = `${list.length} of ${all.length} work samples`;
    $("#work-grid").innerHTML = list.map((w, i) => `
      <li data-reveal="${DIRS[i % 3]}" style="--d:${(i % 3) * 70}ms" class="w-[82%] shrink-0 snap-center sm:w-auto sm:shrink">
        <button type="button" data-work="${i}" class="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-border bg-background text-left shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
          <span class="block aspect-[16/10] w-full overflow-hidden bg-soft">
            <img src="${img(w.image)}" alt="${esc(w.title)} work sample" loading="lazy" class="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105">
          </span>
          <span class="flex flex-1 flex-col p-6">
            <span class="text-xs font-bold uppercase tracking-wider text-primary">${esc(w.category)}</span>
            <span class="mt-2 font-bold leading-snug">${esc(w.title)}</span>
            <span class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(w.description)}</span>
          </span>
        </button>
      </li>`).join("");
    const more = $("#load-more");
    more.classList.toggle("hidden", shown >= all.length);
    observeReveal($("#work-grid"));
  }
  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    filter = b.dataset.filter; shown = PAGE;
    track("filter_work_category", { category: filter });
    renderWork();
  });
  $("#load-more").addEventListener("click", () => { shown += PAGE; renderWork(); });
  $("#work-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-work]");
    if (!b) return;
    const items = list.map((w) => ({ title: w.title, desc: w.description, category: w.category, image: img(w.image), sampleId: w.id }));
    openViewer(items, Number(b.dataset.work), true);
    track("open_work_sample", { title: list[Number(b.dataset.work)].title });
  });

  /* Viewer dialog */
  const viewer = $("#viewer");
  let vItems = [], vIndex = 0, vExplain = false;
  function openViewer(items, index, explain) {
    vItems = items; vExplain = explain;
    showViewer(index);
    viewer.showModal();
  }
  function showViewer(index) {
    vIndex = (index + vItems.length) % vItems.length;
    const it = vItems[vIndex];
    $("#viewer-img").src = it.image;
    $("#viewer-img").alt = it.title;
    $("#viewer-category").textContent = it.category || "";
    $("#viewer-pos").textContent = `${vIndex + 1} / ${vItems.length}`;
    $("#viewer-title").textContent = it.title;
    $("#viewer-desc").textContent = it.desc;
    const many = vItems.length > 1;
    $("#viewer-nav").classList.toggle("hidden", !many);
    const useExplain = vExplain && it.sampleId && C.config.aiEndpoint;
    $("#explain").classList.toggle("hidden", !useExplain);
    if (useExplain) resetExplain(it.sampleId);
    if (window.lucide) lucide.createIcons();
  }
  $("#viewer-prev").addEventListener("click", () => showViewer(vIndex - 1));
  $("#viewer-next").addEventListener("click", () => showViewer(vIndex + 1));
  $("#viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("keydown", (e) => {
    if (e.target.closest("textarea, input")) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); showViewer(vIndex - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); showViewer(vIndex + 1); }
  });
  let touchX = null;
  const vImgWrap = $("#viewer-img").parentElement;
  vImgWrap.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  vImgWrap.addEventListener("touchend", (e) => {
    if (touchX === null || vItems.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) showViewer(vIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* AI explanation (streams from the Edge Function) */
  let explainCtrl = null, explainSample = null;
  function resetExplain(sampleId) {
    if (explainCtrl) explainCtrl.abort();
    explainSample = sampleId;
    $("#explain-q").value = "";
    $("#explain-count").textContent = "0 / 1500";
    $("#explain-text").textContent = "";
    $("#explain-answer").classList.add("hidden");
    $("#explain-status").classList.add("hidden");
    $("#explain-error").classList.add("hidden");
    setExplainBusy(false);
  }
  function setExplainBusy(busy) {
    $("#explain-submit").classList.toggle("hidden", busy);
    $("#explain-stop").classList.toggle("hidden", !busy);
  }
  $("#explain-q").addEventListener("input", (e) => { $("#explain-count").textContent = `${e.target.value.length} / 1500`; });
  $("#explain-stop").addEventListener("click", () => {
    if (explainCtrl) explainCtrl.abort();
    setExplainBusy(false);
    $("#explain-status").classList.add("hidden");
    showExplainError("Explanation stopped.");
  });
  function showExplainError(msg) { const e = $("#explain-error"); e.textContent = msg; e.classList.remove("hidden"); }
  $("#explain-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const question = $("#explain-q").value.trim();
    if (!question || !explainSample || !C.config.aiEndpoint) return;
    const ctrl = new AbortController();
    explainCtrl = ctrl;
    $("#explain-answer").classList.remove("hidden");
    $("#explain-text").textContent = "";
    $("#explain-error").classList.add("hidden");
    $("#explain-status").classList.remove("hidden");
    setExplainBusy(true);
    try {
      const res = await fetch(C.config.aiEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sampleId: explainSample, question }), signal: ctrl.signal });
      if (!res.ok) { const d = await res.json().catch(() => ({})); throw new Error(d.message || "The explanation could not be completed. Please try again later."); }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let pending = "";
      while (true) {
        const { value, done } = await reader.read();
        pending += decoder.decode(value || new Uint8Array(), { stream: !done });
        const lines = pending.split("\n");
        pending = lines.pop() || "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.type === "text") $("#explain-text").textContent += ev.text;
          if (ev.type === "error") showExplainError(ev.message);
        }
        if (done) break;
      }
    } catch (err) {
      if (err.name !== "AbortError") showExplainError(err.message || "The explanation could not be completed.");
    } finally {
      if (explainCtrl === ctrl) explainCtrl = null;
      $("#explain-status").classList.add("hidden");
      setExplainBusy(false);
    }
  });

  /* ---------- Certificates ---------- */
  const certItems = C.certificates.map((c) => ({ title: c.title, desc: [c.issuer, c.note, c.year].filter(Boolean).join(" · "), image: img(c.image), alt: `${c.title} — ${c.issuer}` }));
  $("#cert-grid").innerHTML = C.certificates.map((c, i) => `
    <article data-reveal="${DIRS[i % 3]}" style="--d:${(i % 3) * 70}ms" class="w-[78%] shrink-0 snap-center overflow-hidden rounded-2xl border border-border bg-background sm:w-auto">
      <button type="button" data-cert="${i}" aria-label="View ${esc(c.title)}" class="block w-full"><img src="${img(c.image)}" alt="${esc(c.title)} certificate from ${esc(c.issuer)}" loading="lazy" class="aspect-[4/3] w-full object-contain"></button>
      <div class="p-5"><h3 class="font-bold">${esc(c.title)}</h3><p class="mt-2 text-sm text-muted-foreground">${esc(c.issuer)}${c.year ? " · " + esc(c.year) : ""}</p>${c.note ? `<p class="mt-2 text-sm text-muted-foreground">${esc(c.note)}</p>` : ""}</div>
    </article>`).join("");
  $("#cert-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cert]");
    if (b) openViewer(certItems, Number(b.dataset.cert), false);
  });
  if ($("#edu-aside")) $("#edu-aside").innerHTML = C.experience.education.map((e) => `
    <div class="mt-6 border-t border-border pt-5">${icon("graduation-cap", "size-6 text-primary")}<h4 class="mt-3 font-bold">${esc(e.school)}</h4><p class="mt-2 text-muted-foreground">${esc(e.degree)}</p><p class="mt-1 text-sm text-primary">${esc(e.year)}</p></div>`).join("");

  /* ---------- Experience tabs ---------- */
  $("#panel-work").innerHTML = C.experience.roles.map((r) => `
    <article data-reveal="up" class="glass rounded-3xl p-7">
      <p class="text-sm font-semibold text-primary">${esc(r.period || "")}</p>
      <h3 class="mt-1 text-xl font-bold">${esc(r.title)}</h3>
      <p class="mt-1 font-medium text-muted-foreground">${esc(r.org)}</p>
      <p class="mt-3 text-muted-foreground">${esc(r.summary)}</p>
      <ul class="mt-4 space-y-2">${r.bullets.map((b) => `<li class="flex gap-2.5">${icon("check", "mt-0.5 size-5 shrink-0 text-primary")}${esc(b)}</li>`).join("")}</ul>
    </article>`).join("");
  $("#panel-education").innerHTML = C.experience.education.map((e) => `
    <article class="glass rounded-3xl p-6">${icon("graduation-cap", "size-7 text-primary")}<h4 class="mt-3 font-bold">${esc(e.degree)}</h4><p class="mt-1 text-muted-foreground">${esc(e.school)} · ${esc(e.year)}</p></article>`).join("");
  $("#panel-training").innerHTML = C.experience.development.map((d) => `
    <div class="glass flex items-center gap-3 rounded-2xl p-5 font-medium">${icon("award", "size-5 shrink-0 text-primary")}${esc(d)}</div>`).join("");
  $$("[data-tab]").forEach((tab) => tab.addEventListener("click", () => {
    const name = tab.dataset.tab;
    $$("[data-tab]").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
    $$("[data-panel]").forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== name));
    observeReveal($(`[data-panel="${name}"]`));
  }));

  /* ---------- Testimonials carousel ---------- */
  const tBox = $("#testimonial-box");
  let tIndex = 0, tTimer = null, tPaused = false, dragX = null;
  const tCount = C.testimonials.length;
  function renderTestimonial(dir) {
    const t = C.testimonials[tIndex];
    tBox.innerHTML = `
      <figure class="glass ${dir ? (dir > 0 ? "t-enter-next" : "t-enter-prev") : ""} rounded-3xl p-7 text-center sm:p-10">
        ${t.image ? `<button type="button" data-tview="${tIndex}" aria-label="View original recommendation from ${esc(t.name)}" class="mb-6 block w-full overflow-hidden rounded-xl bg-background"><img src="${img(t.image)}" alt="${esc(t.imageAlt)}" width="1000" height="700" loading="lazy" class="h-56 w-full object-contain"></button>` : ""}
        ${icon("quote", "mx-auto size-8 text-primary")}
        <blockquote class="mt-5 font-display text-xl leading-relaxed sm:text-2xl">“${esc(t.quote)}”</blockquote>
        <figcaption class="mt-6"><p class="font-bold">${esc(t.name)}</p><p class="text-sm text-muted-foreground">${esc(t.role)}</p></figcaption>
      </figure>`;
    $("#t-count").textContent = `${tIndex + 1} / ${tCount}`;
    if (window.lucide) lucide.createIcons();
  }
  function goTo(step) {
    tIndex = (tIndex + step + tCount) % tCount;
    renderTestimonial(step);
  }
  function startAuto() {
    stopAuto();
    if (reduce || tCount < 2) return;
    tTimer = setInterval(() => { if (!tPaused) goTo(1); }, 7000);
  }
  function stopAuto() { if (tTimer) clearInterval(tTimer); tTimer = null; }
  if (tCount) {
    renderTestimonial(0);
    $("#t-prev").addEventListener("click", () => { goTo(-1); startAuto(); });
    $("#t-next").addEventListener("click", () => { goTo(1); startAuto(); });
    tBox.addEventListener("mouseenter", () => { tPaused = true; });
    tBox.addEventListener("mouseleave", () => { tPaused = false; });
    tBox.addEventListener("focusin", () => { tPaused = true; });
    tBox.addEventListener("focusout", () => { tPaused = false; });
    tBox.addEventListener("pointerdown", (e) => { dragX = e.clientX; });
    tBox.addEventListener("pointerup", (e) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = null;
      if (dx < -60) { goTo(1); startAuto(); } else if (dx > 60) { goTo(-1); startAuto(); }
    });
    tBox.addEventListener("pointercancel", () => { dragX = null; });
    tBox.addEventListener("click", (e) => {
      const b = e.target.closest("[data-tview]");
      if (!b) return;
      const withImg = C.testimonials.filter((t) => t.image);
      const items = withImg.map((t) => ({ title: t.name, desc: `“${t.quote}” — ${t.role}`, image: img(t.image), alt: t.imageAlt }));
      openViewer(items, withImg.indexOf(C.testimonials[Number(b.dataset.tview)]), false);
    });
    startAuto();
  } else {
    tBox.innerHTML = `<p class="text-center text-muted-foreground">Testimonials will be published when verified feedback and permission to share are available.</p>`;
    $("#t-prev").closest("div").classList.add("hidden");
  }

  /* ---------- Tools (marquee), FAQ ---------- */
  const toolChips = C.toolStrip.map((t) => `<li class="tool-chip shrink-0 rounded-full px-5 py-2 text-sm font-semibold">${esc(t)}</li>`).join("");
  $("#tools").innerHTML = toolChips + toolChips.replace(/<li /g, '<li aria-hidden="true" ');
  $("#faq-list").innerHTML = C.faq.map((f, i) => `
    <details class="group py-4" ${i === 0 ? "open" : ""}>
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold">${esc(f.q)}${icon("plus", "size-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45")}</summary>
      <p class="mt-3 leading-relaxed text-muted-foreground">${esc(f.a)}</p>
    </details>`).join("");

  /* ---------- Count-up figures ---------- */
  const counters = $$("[data-count]");
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countObserver.unobserve(e.target);
      const el = e.target, to = Number(el.dataset.count), suffix = el.dataset.suffix || "";
      if (reduce) return;
      const start = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - start) / 1200);
        el.textContent = fmt(Math.round(to * k)) + suffix;
        if (k < 1) requestAnimationFrame(step);
      };
      el.textContent = "0" + suffix;
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => countObserver.observe(c));

  /* ---------- Pointer effects: magnetic buttons and tilt cards (mouse only) ---------- */
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.22}px)`;
      });
      btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
    });
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".tilt-card");
      $$(".tilt-card").forEach((c) => { if (c !== card) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); c.classList.remove("tilt"); } });
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      card.classList.add("tilt");
      card.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 8).toFixed(2)}deg`);
      card.style.setProperty("--lx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--ly", `${(py * 100).toFixed(1)}%`);
    });
  }

  /* ---------- Scroll handling ---------- */
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateTimeline();
      const hd = document.getElementById("site-header");
      if (hd) hd.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateTimeline);

  /* ---------- Analytics and cookie consent ---------- */
  const CONSENT = "ou-cookie-consent";
  let gaLoaded = false;
  function loadAnalytics() {
    const id = C.config.ga4MeasurementId;
    if (gaLoaded || !id) return;
    gaLoaded = true;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }
  function track(name, params = {}) { if (gaLoaded && window.gtag) window.gtag("event", name, params); }
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-track]");
    if (el) track(el.dataset.track, el.dataset.label ? { label: el.dataset.label } : {});
  });
  const banner = $("#cookie-banner");
  let consent = null;
  try { consent = localStorage.getItem(CONSENT); } catch (e) {}
  if (consent === "accepted") loadAnalytics();
  if (C.config.ga4MeasurementId && consent !== "accepted" && consent !== "declined") banner.classList.remove("hidden");
  const decide = (v) => {
    try { localStorage.setItem(CONSENT, v); } catch (e) {}
    banner.classList.add("hidden");
    if (v === "accepted") loadAnalytics();
  };
  $("#cookie-accept").addEventListener("click", () => decide("accepted"));
  $("#cookie-decline").addEventListener("click", () => decide("declined"));

  /* ---------- Startup ---------- */
  $$("[data-img]").forEach((el) => { el.src = imageSrc(el.dataset.img); });
  if (!C.config.aiEndpoint) $("#explain")?.classList.add("hidden");
  paintTheme();
  renderWork();
  observeReveal();
  updateTimeline();
  setActive("home");
  if (window.lucide) lucide.createIcons();
})();