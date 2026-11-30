/* ============================================================
   AI Course Hub — application logic
   Vanilla JS, hash router, localStorage progress, no backend.
   ============================================================ */
(function () {
  "use strict";

  const COURSE = window.COURSE;
  const LECTURES = COURSE.lectures;
  const STORE_KEY = "ai201.progress.v1";
  const app = document.getElementById("app");

  /* ---------------- Icons ---------------- */
  const P = {
    spark: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/><circle cx="12" cy="12" r="3.2"/>',
    agent: '<circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16.7 16.7"/>',
    chart: '<path d="M4 20V11M10 20V4M16 20v-6M22 20H2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5"/>',
    network: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 11l3-3M7 13l3 3M14 7l3 3M14 17l3-3"/>',
    language: '<path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 9h8M8 12h5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    book: '<path d="M4 5a2 2 0 012-2h12v18H6a2 2 0 01-2-2V5z"/><path d="M8 3v18"/>',
    play: '<path d="M8 5.5l11 6.5-11 6.5v-13z"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 0c0 1.7-2.5 2-2.5 4"/><path d="M12 17h.01"/>',
    file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/>',
    link: '<path d="M10 13a5 5 0 007 0l2-2a5 5 0 00-7-7l-1 1"/><path d="M14 11a5 5 0 00-7 0l-2 2a5 5 0 007 7l1-1"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5l5 2.5-5 2.5v-5z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0V4z"/><path d="M8 5H5v2a3 3 0 003 3M16 5h3v2a3 3 0 01-3 3"/><path d="M12 13v4M9 21h6M10 17h4"/>',
    refresh: '<path d="M20 11a8 8 0 10-2.3 5.7"/><path d="M20 4v7h-7"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    presentation: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v5M8 21h8"/>'
  };
  const icon = (name, size = 18, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[name] || P.spark}</svg>`;

  /* ---------------- Storage ---------------- */
  const store = {
    all() {
      try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
      catch (e) { return {}; }
    },
    get(id) { return this.all()[id] || null; },
    save(id, attempt) {
      const data = this.all();
      const prev = data[id] || { attempts: 0, best: 0 };
      data[id] = {
        attempts: prev.attempts + 1,
        best: Math.max(prev.best || 0, attempt.score),
        last: attempt,
        updated: Date.now()
      };
      try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) {}
    },
    reset() { try { localStorage.removeItem(STORE_KEY); } catch (e) {} }
  };

  /* ---------------- Helpers ---------------- */
  const pad = (n) => String(n).padStart(2, "0");
  const fmtTime = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function toast(msg) {
    const t = document.getElementById("toast");
    document.getElementById("toastText").textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  function scoreLabel(score) {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Strong";
    if (score >= 60) return "Pass";
    return "Needs review";
  }

  const state = { tab: "overview", quiz: null, viewer: null, timer: null, lastLecture: null };

  /* ---------------- Shared partials ---------------- */
  function lectureCard(l) {
    const rec = store.get(l.id);
    const media = l.image
      ? `<div class="lecture-card__media"><img src="${l.image}" alt="" loading="lazy"></div>`
      : `<div class="lecture-card__media lecture-card__media--plain">${icon(l.icon, 64)}</div>`;
    const badge = rec
      ? `<span class="pill pill--green">${icon("check", 12)} ${rec.best}% best</span>`
      : `<span class="pill">Not started</span>`;
    return `
      <a class="lecture-card" href="#/lecture/${l.id}">
        ${media}
        <span class="lecture-card__num">LECTURE ${pad(l.id)}</span>
        <div class="lecture-card__body">
          <h3>${l.title}</h3>
          <p>${l.subtitle}</p>
          <div class="lecture-card__meta">
            <span>${icon("clock", 13)} ${l.duration}</span>
            <span>${icon("presentation", 13)} ${l.slides.length} slides</span>
            <span>${icon("quiz", 13)} 10 Q</span>
          </div>
          <div class="lecture-card__foot">
            ${badge}
            <span class="pill pill--teal">Open ${icon("arrow", 12)}</span>
          </div>
        </div>
      </a>`;
  }

  function footerCTA() {
    return `
      <section class="section" style="padding-top:0">
        <div class="wrap">
          <div class="card card--pad" style="background:linear-gradient(135deg,#0C1428,#16233F); border:0; color:#fff; display:flex; align-items:center; justify-content:space-between; gap:24px; flex-wrap:wrap">
            <div style="max-width:560px">
              <span class="eyebrow" style="color:#2BD9C6">Ready when you are</span>
              <h2 style="font-size:clamp(22px,2.8vw,30px); margin:10px 0 8px; color:#fff">Start with Lecture 1 and build the vocabulary.</h2>
              <p style="color:rgba(255,255,255,.68); margin:0; font-size:15px">Nine slides, ten explained questions and a curated reading list. No account, no backend — your progress stays in this browser.</p>
            </div>
            <div class="flex gap wrapf">
              <a class="btn btn--primary" href="#/lecture/1">${icon("play", 17)} Begin Lecture 1</a>
              <a class="btn btn--ghost" href="#/lectures">All lectures ${icon("arrow", 16)}</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- Home ---------------- */
  function renderHome() {
    const done = LECTURES.filter((l) => store.get(l.id)).length;
    const totalQ = LECTURES.reduce((n, l) => n + l.quiz.length, 0);
    document.title = "AI 201 — Introduction to Artificial Intelligence";
    app.innerHTML = `
      <section class="hero">
        <div class="hero__bg"></div>
        <div class="wrap">
          <div class="hero__inner">
            <span class="eyebrow">${COURSE.code} · ${COURSE.term}</span>
            <h1>Learn how machines <em>actually</em> learn.</h1>
            <p class="lead">A complete university-level introduction to artificial intelligence — eight lectures, presentable slide decks, eighty explained quiz questions and curated readings, all in one place.</p>
            <div class="hero__actions">
              <a class="btn btn--primary" href="#/lecture/1">${icon("play", 17)} Start the course</a>
              <a class="btn btn--ghost" href="#/lectures">Browse lectures ${icon("arrow", 16)}</a>
            </div>
            <div class="hero__stats">
              <div><strong>${LECTURES.length}</strong><span>LECTURES</span></div>
              <div><strong>${totalQ}</strong><span>QUIZ QUESTIONS</span></div>
              <div><strong>${LECTURES.length}</strong><span>SLIDE DECKS</span></div>
              <div><strong>${done}/${LECTURES.length}</strong><span>COMPLETED</span></div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">What is inside</span>
            <h2>Everything a student needs, nothing they do not.</h2>
            <p>Each lecture is a self-contained unit: a deck you can present or download, key terminology, a graded quiz with a full review page, and selected readings and videos for depth.</p>
          </div>
          <div class="grid grid--4">
            <div class="card card--pad feature">
              <div class="feature__icon">${icon("presentation", 22)}</div>
              <h3>Slides on site &amp; PPTX</h3>
              <p>Present in the browser with keyboard navigation, or download the editable PowerPoint deck for class.</p>
            </div>
            <div class="card card--pad feature">
              <div class="feature__icon">${icon("quiz", 22)}</div>
              <h3>10 questions per lecture</h3>
              <p>Every answer is explained. Your result is saved and the review page shows what you missed and why.</p>
            </div>
            <div class="card card--pad feature">
              <div class="feature__icon">${icon("book", 22)}</div>
              <h3>Readings &amp; videos</h3>
              <p>Two to four curated articles and video lectures per topic, chosen for accuracy rather than popularity.</p>
            </div>
            <div class="card card--pad feature">
              <div class="feature__icon">${icon("target", 22)}</div>
              <h3>Progress that persists</h3>
              <p>Best score, attempts and per-question review are stored locally in your browser. No login required.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--tight" style="background:#fff; border-top:1px solid var(--line); border-bottom:1px solid var(--line)">
        <div class="wrap">
          <div class="section-head" style="display:flex; align-items:flex-end; justify-content:space-between; gap:20px; max-width:none; flex-wrap:wrap">
            <div>
              <span class="eyebrow">Syllabus</span>
              <h2 style="margin-bottom:6px">Eight lectures, one coherent arc.</h2>
              <p>From the definition of intelligence to the governance of deployed systems.</p>
            </div>
            <a class="btn btn--line btn--sm" href="#/lectures">View all ${icon("arrow", 15)}</a>
          </div>
          <div class="grid grid--4">${LECTURES.map(lectureCard).join("")}</div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">How it works</span>
            <h2>Three steps per lecture.</h2>
          </div>
          <div class="grid grid--3">
            <div class="card card--pad">
              <span class="pill pill--indigo">Step 01</span>
              <h3 style="margin:14px 0 8px; font-size:18px">Read the overview</h3>
              <p class="muted" style="font-size:14.5px; margin:0">Learning objectives, the lecture outline and the key terms you are expected to define in the exam.</p>
            </div>
            <div class="card card--pad">
              <span class="pill pill--indigo">Step 02</span>
              <h3 style="margin:14px 0 8px; font-size:18px">Watch the deck</h3>
              <p class="muted" style="font-size:14.5px; margin:0">Nine slides with diagrams, presenter notes and a downloadable PPTX for revision or teaching.</p>
            </div>
            <div class="card card--pad">
              <span class="pill pill--indigo">Step 03</span>
              <h3 style="margin:14px 0 8px; font-size:18px">Take the quiz</h3>
              <p class="muted" style="font-size:14.5px; margin:0">Ten questions, instant scoring and a review page that explains every correct answer.</p>
            </div>
          </div>
        </div>
      </section>
      ${footerCTA()}`;
  }

  /* ---------------- Lectures list ---------------- */
  function renderLectures() {
    document.title = "Lectures — AI 201";
    app.innerHTML = `
      <section class="lecture-hero" style="padding-bottom:0">
        <div class="wrap">
          <div class="lecture-hero__inner" style="padding-bottom:48px">
            <div class="crumbs"><a href="#/">Home</a> ${icon("chevron", 12)} <span>Lectures</span></div>
            <h1>The full syllabus</h1>
            <p>Eight lectures covering the classical core of AI, modern machine learning, language models and responsible practice. Each unit includes slides, a quiz and readings.</p>
            <div class="lecture-hero__meta">
              <span class="chip">${icon("presentation", 14)} ${LECTURES.length} decks</span>
              <span class="chip">${icon("quiz", 14)} ${LECTURES.reduce((n, l) => n + l.quiz.length, 0)} questions</span>
              <span class="chip">${icon("clock", 14)} ≈ 13 hours</span>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="wrap">
          <div class="grid grid--4">${LECTURES.map(lectureCard).join("")}</div>
        </div>
      </section>
      ${footerCTA()}`;
  }

  /* ---------------- Lecture detail ---------------- */
  function lectureTabs(l, active) {
    const tabs = [
      ["overview", "Overview", "book"],
      ["slides", "Slides", "presentation"],
      ["quiz", "Quiz", "quiz"],
      ["resources", "Resources", "link"]
    ];
    return `<div class="tabs">${tabs.map(([k, label, ic]) =>
      `<a class="tab ${active === k ? "is-active" : ""}" href="#/lecture/${l.id}/${k}">${icon(ic, 15)} ${label}</a>`).join("")}</div>`;
  }

  function renderLecture(l, tab) {
    document.title = `${l.title} — AI 201`;
    const rec = store.get(l.id);
    const media = l.image
      ? `<img class="lecture-hero__img" src="${l.image}" alt="">`
      : "";
    const plainBg = l.image ? "" : "background:radial-gradient(90% 120% at 80% 0%, #1E3054 0%, #0C1428 60%)";

    let panel = "";
    if (tab === "overview") panel = overviewPanel(l, rec);
    else if (tab === "slides") panel = slidesPanel(l);
    else if (tab === "quiz") panel = quizIntroPanel(l, rec);
    else panel = resourcesPanel(l);

    app.innerHTML = `
      <section class="lecture-hero" style="${plainBg}">
        ${media}
        <div class="wrap">
          <div class="lecture-hero__inner">
            <div class="crumbs"><a href="#/">Home</a> ${icon("chevron", 12)} <a href="#/lectures">Lectures</a> ${icon("chevron", 12)} <span>Lecture ${pad(l.id)}</span></div>
            <span class="eyebrow" style="color:#2BD9C6">Lecture ${pad(l.id)} · ${l.level}</span>
            <h1 style="margin-top:12px">${l.title}</h1>
            <p>${l.subtitle}</p>
            <div class="lecture-hero__meta">
              <span class="chip">${icon("clock", 14)} ${l.duration}</span>
              <span class="chip">${icon("presentation", 14)} ${l.slides.length} slides</span>
              <span class="chip">${icon("quiz", 14)} ${l.quiz.length} questions</span>
              <span class="chip">${icon("book", 14)} ${l.articles.length + l.videos.length} resources</span>
              ${rec ? `<span class="chip" style="border-color:rgba(43,217,198,.5); color:#2BD9C6">${icon("trophy", 14)} Best ${rec.best}%</span>` : ""}
            </div>
            ${lectureTabs(l, tab)}
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="wrap">${panel}</div>
      </section>`;
  }

  function overviewPanel(l, rec) {
    const next = LECTURES.find((x) => x.id === l.id + 1);
    return `
      <div class="two-col">
        <div>
          <div class="prose">
            <span class="eyebrow">Lecture summary</span>
            <h2 style="margin-top:12px">Why this lecture matters</h2>
            <p>${l.summary}</p>
          </div>

          <h2 style="font-size:22px; margin:34px 0 16px">Learning objectives</h2>
          <ul class="objectives">
            ${l.objectives.map((o) => `<li>${icon("check", 18)}<span>${o}</span></li>`).join("")}
          </ul>

          <h2 style="font-size:22px; margin:38px 0 10px">Lecture outline</h2>
          <div class="outline">
            ${l.outline.map((o) => `<div class="outline__item"><div><h4>${o.title}</h4><p>${o.detail}</p></div></div>`).join("")}
          </div>

          <h2 style="font-size:22px; margin:38px 0 14px">Key terms</h2>
          <dl class="terms">
            ${l.keyTerms.map((t) => `<div class="term"><dt>${t.term}</dt><dd>${t.def}</dd></div>`).join("")}
          </dl>

          <div class="flex gap wrapf" style="margin-top:38px">
            <a class="btn btn--dark" href="#/lecture/${l.id}/slides">${icon("presentation", 17)} View the slides</a>
            <a class="btn btn--primary" href="#/lecture/${l.id}/quiz">${icon("quiz", 17)} Take the quiz</a>
            ${next ? `<a class="btn btn--line" href="#/lecture/${next.id}">Next: ${esc(next.title)} ${icon("arrow", 16)}</a>` : ""}
          </div>
        </div>

        <aside class="sticky">
          <div class="side-card">
            <h4>Lecture details</h4>
            <div class="kv"><span>Code</span><span>${COURSE.code} · L${pad(l.id)}</span></div>
            <div class="kv"><span>Level</span><span>${l.level}</span></div>
            <div class="kv"><span>Duration</span><span>${l.duration}</span></div>
            <div class="kv"><span>Slides</span><span>${l.slides.length}</span></div>
            <div class="kv"><span>Quiz questions</span><span>${l.quiz.length}</span></div>
            <div class="kv"><span>Your best score</span><span>${rec ? rec.best + "%" : "—"}</span></div>
            <div class="kv"><span>Attempts</span><span>${rec ? rec.attempts : 0}</span></div>
            <a class="btn btn--line btn--sm" style="width:100%; margin-top:16px" href="slides/lecture-${l.id}.pptx" download>${icon("download", 15)} Download PPTX</a>
          </div>
          <div class="side-card" style="margin-top:16px; background:linear-gradient(160deg,#0C1428,#16233F); border:0; color:#fff">
            <h4 style="color:rgba(255,255,255,.55)">Instructor note</h4>
            <p style="font-size:14px; color:rgba(255,255,255,.78); margin:0">${l.slides[l.slides.length - 1].note}</p>
          </div>
        </aside>
      </div>`;
  }

  function slidesPanel(l) {
    return `
      <div class="flex between center wrapf" style="margin-bottom:24px; gap:14px">
        <div>
          <span class="eyebrow">Deck</span>
          <h2 style="font-size:26px; margin-top:10px">${l.slides.length} slides · presentable in the browser</h2>
          <p class="muted" style="margin:6px 0 0; font-size:14.5px">Use ← → to navigate, F for fullscreen, Esc to close. The PPTX is editable.</p>
        </div>
        <div class="flex gap wrapf">
          <button class="btn btn--primary" data-action="open-viewer" data-lecture="${l.id}" data-slide="0">${icon("play", 17)} Start presentation</button>
          <a class="btn btn--line" href="slides/lecture-${l.id}.pptx" download>${icon("download", 16)} Download PPTX</a>
        </div>
      </div>
      <div class="grid grid--3">
        ${l.slides.map((s, i) => `
          <button class="card card--pad card--hover" style="text-align:left" data-action="open-viewer" data-lecture="${l.id}" data-slide="${i}">
            <span class="pill pill--teal" style="margin-bottom:12px">Slide ${pad(i + 1)}</span>
            <h3 style="font-size:16px; line-height:1.35; margin-bottom:6px">${s.title}</h3>
            <p class="muted" style="font-size:13px; margin:0">${s.kicker}</p>
          </button>`).join("")}
      </div>`;
  }

  function quizIntroPanel(l, rec) {
    return `
      <div class="quiz-shell">
        <div class="card card--pad" style="text-align:center; padding:44px 28px">
          <div class="feature__icon" style="margin:0 auto 18px; width:56px; height:56px">${icon("quiz", 26)}</div>
          <span class="eyebrow" style="justify-content:center">Lecture ${pad(l.id)} assessment</span>
          <h2 style="font-size:clamp(22px,3vw,30px); margin:12px 0 10px">${l.quiz.length} questions on ${esc(l.title)}</h2>
          <p class="muted" style="max-width:520px; margin:0 auto 26px; font-size:15px">Every question is followed by an explanation. Your answers and score are saved in this browser so you can review your mistakes afterwards.</p>
          <div class="flex center gap wrapf" style="justify-content:center; margin-bottom:26px">
            <span class="pill pill--indigo">${icon("clock", 12)} No time limit</span>
            <span class="pill pill--teal">${icon("check", 12)} Instant feedback</span>
            <span class="pill">${icon("refresh", 12)} Unlimited retakes</span>
          </div>
          <div class="flex center gap wrapf" style="justify-content:center">
            <button class="btn btn--primary" data-action="start-quiz" data-lecture="${l.id}">${icon("play", 17)} Start quiz</button>
            ${rec ? `<a class="btn btn--line" href="#/lecture/${l.id}/results">${icon("trophy", 16)} Review last attempt (${rec.last.score}%)</a>` : ""}
          </div>
        </div>
        ${rec ? `
        <div class="card card--pad" style="margin-top:18px">
          <div class="flex between center wrapf">
            <div>
              <h4 style="font-size:15px; margin-bottom:4px">Your record for this lecture</h4>
              <p class="muted" style="font-size:13.5px; margin:0">Best score ${rec.best}% · ${rec.attempts} attempt${rec.attempts > 1 ? "s" : ""} · last on ${new Date(rec.updated).toLocaleDateString()}</p>
            </div>
            <a class="btn btn--line btn--sm" href="#/lecture/${l.id}/results">Open review ${icon("arrow", 14)}</a>
          </div>
        </div>` : ""}
      </div>`;
  }

  function resourcesPanel(l) {
    return `
      <div class="two-col">
        <div>
          <span class="eyebrow">Further reading</span>
          <h2 style="font-size:24px; margin:10px 0 8px">Articles &amp; papers</h2>
          <p class="muted" style="font-size:14.5px; margin-bottom:20px">Primary sources and high-quality references. Read at least one before the next lecture.</p>
          <div class="res-list">
            ${l.articles.map((a) => `
              <a class="res" href="${a.url}" target="_blank" rel="noopener">
                <span class="res__icon">${icon("file", 20)}</span>
                <div style="flex:1">
                  <h4>${a.title}</h4>
                  <p>${a.note}</p>
                  <span class="res__src">${a.source}</span>
                </div>
                ${icon("arrow", 16)}
              </a>`).join("")}
          </div>
        </div>
        <aside>
          <div class="side-card">
            <h4>Watch</h4>
            <div class="res-list">
              ${l.videos.map((v) => `
                <a class="res" href="${v.url}" target="_blank" rel="noopener" style="padding:14px">
                  <span class="res__icon res__icon--red">${icon("youtube", 20)}</span>
                  <div style="flex:1">
                    <h4 style="font-size:14px">${v.title}</h4>
                    <p style="font-size:12.8px">${v.note}</p>
                    <span class="res__src">${v.source}</span>
                  </div>
                </a>`).join("")}
            </div>
          </div>
          <div class="side-card" style="margin-top:16px">
            <h4>Materials</h4>
            <a class="btn btn--line btn--sm" style="width:100%; margin-bottom:8px" href="slides/lecture-${l.id}.pptx" download>${icon("download", 15)} Download the deck</a>
            <a class="btn btn--line btn--sm" style="width:100%" href="#/lecture/${l.id}/quiz">${icon("quiz", 15)} Take the quiz</a>
          </div>
        </aside>
      </div>`;
  }

  /* ---------------- Quiz ---------------- */
  function startQuiz(l) {
    state.quiz = {
      lectureId: l.id,
      index: 0,
      answers: new Array(l.quiz.length).fill(null),
      startedAt: Date.now(),
      elapsed: 0
    };
    location.hash = `#/lecture/${l.id}/quiz/run`;
  }

  function stopTimer() {
    if (state.timer) { clearInterval(state.timer); state.timer = null; }
  }

  function renderQuizRun(l) {
    const q = state.quiz;
    if (!q || q.lectureId !== l.id) { startQuiz(l); return; }
    document.title = `Quiz — ${l.title}`;
    const item = l.quiz[q.index];
    const chosen = q.answers[q.index];
    const isLast = q.index === l.quiz.length - 1;
    const answered = q.answers.filter((a) => a !== null).length;

    app.innerHTML = `
      <section class="panel" style="padding-top:40px">
        <div class="wrap">
          <div class="quiz-shell">
            <div class="quiz-top">
              <div>
                <a class="muted" href="#/lecture/${l.id}" style="font-size:13px; display:inline-flex; align-items:center; gap:6px">${icon("chevron", 13)} Back to lecture</a>
                <h2 style="font-size:22px; margin-top:8px">${esc(l.title)}</h2>
              </div>
              <div class="flex center gap">
                <span class="quiz-timer">${icon("clock", 15)} <span id="quizTimer">${fmtTime(q.elapsed)}</span></span>
                <span class="pill pill--indigo">${answered}/${l.quiz.length} answered</span>
              </div>
            </div>
            <div class="quiz-progress"><i style="width:${((q.index + 1) / l.quiz.length) * 100}%"></i></div>

            <div class="q-card">
              <div class="q-card__num">Question ${q.index + 1} of ${l.quiz.length}</div>
              <h3>${item.q}</h3>
              <div class="options">
                ${item.options.map((opt, i) => `
                  <button class="option ${chosen === i ? "is-selected" : ""}" data-action="answer" data-index="${i}">
                    <span class="option__key">${String.fromCharCode(65 + i)}</span>
                    <span>${opt}</span>
                  </button>`).join("")}
              </div>
              <div class="quiz-foot">
                <button class="btn btn--line btn--sm" data-action="prev-q" ${q.index === 0 ? "disabled" : ""}>${icon("chevron", 15)} Previous</button>
                <div class="flex gap">
                  ${isLast
                    ? `<button class="btn btn--primary" data-action="finish" ${chosen === null ? "disabled" : ""}>Finish &amp; see results ${icon("check", 16)}</button>`
                    : `<button class="btn btn--dark" data-action="next-q" ${chosen === null ? "disabled" : ""}>Next question ${icon("arrow", 16)}</button>`}
                </div>
              </div>
            </div>

            <div class="flex center gap wrapf" style="justify-content:center; margin-top:18px">
              ${l.quiz.map((_, i) => `<button class="pill ${i === q.index ? "pill--teal" : q.answers[i] !== null ? "pill--green" : ""}" style="width:30px; height:30px; justify-content:center; padding:0" data-action="goto-q" data-index="${i}">${i + 1}</button>`).join("")}
            </div>
          </div>
        </div>
      </section>`;

    if (!state.timer) {
      state.timer = setInterval(() => {
        if (!state.quiz) return;
        state.quiz.elapsed++;
        const el = document.getElementById("quizTimer");
        if (el) el.textContent = fmtTime(state.quiz.elapsed);
      }, 1000);
    }
  }

  function finishQuiz(l) {
    const q = state.quiz;
    if (!q) return;
    stopTimer();
    let correct = 0;
    const detail = l.quiz.map((item, i) => {
      const given = q.answers[i];
      const ok = given === item.answer;
      if (ok) correct++;
      return { i, given, ok };
    });
    const attempt = {
      score: pct(correct, l.quiz.length),
      correct,
      total: l.quiz.length,
      elapsed: q.elapsed,
      answers: q.answers.slice(),
      date: Date.now()
    };
    store.save(l.id, attempt);
    state.quiz = null;
    location.hash = `#/lecture/${l.id}/results`;
  }

  /* ---------------- Results ---------------- */
  function renderResults(l) {
    document.title = `Results — ${l.title}`;
    const rec = store.get(l.id);
    if (!rec || !rec.last) {
      app.innerHTML = `<section class="section"><div class="wrap"><div class="empty">${icon("quiz", 44)}<h3>No attempt yet</h3><p>Take the quiz first to see your results and review.</p><a class="btn btn--primary" style="margin-top:18px" href="#/lecture/${l.id}/quiz">Start quiz</a></div></div></section>`;
      return;
    }
    const a = rec.last;
    const p = a.score;
    const C = 2 * Math.PI * 64;
    const offset = C * (1 - p / 100);
    const wrong = a.total - a.correct;
    const unanswered = a.answers.filter((x) => x === null).length;
    const next = LECTURES.find((x) => x.id === l.id + 1);
    const ringColor = p >= 75 ? "#2BD9C6" : p >= 50 ? "#E8B44A" : "#FF8A8A";

    app.innerHTML = `
      <section class="result-hero">
        <div class="wrap">
          <div class="result-hero__inner">
            <div class="ring">
              <svg width="150" height="150" viewBox="0 0 150 150">
                <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10"/>
                <circle cx="75" cy="75" r="64" fill="none" stroke="${ringColor}" stroke-width="10" stroke-linecap="round"
                  stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
              </svg>
              <div class="ring__val"><strong>${p}%</strong><span>${scoreLabel(p)}</span></div>
            </div>
            <div style="flex:1; min-width:260px">
              <div class="crumbs"><a href="#/lectures">Lectures</a> ${icon("chevron", 12)} <a href="#/lecture/${l.id}">Lecture ${pad(l.id)}</a> ${icon("chevron", 12)} <span>Results</span></div>
              <h1>${a.correct} of ${a.total} correct</h1>
              <p>${esc(l.title)} · attempt saved on ${new Date(a.date).toLocaleString()}</p>
              <div class="result-stats">
                <div><strong>${a.correct}</strong>Correct</div>
                <div><strong>${wrong}</strong>Incorrect</div>
                <div><strong>${unanswered}</strong>Unanswered</div>
                <div><strong>${fmtTime(a.elapsed)}</strong>Time</div>
                <div><strong>${rec.best}%</strong>Best ever</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap" style="max-width:900px">
          <div class="flex between center wrapf" style="margin-bottom:24px; gap:12px">
            <div>
              <span class="eyebrow">Review</span>
              <h2 style="font-size:24px; margin-top:8px">Every question, explained</h2>
            </div>
            <div class="flex gap wrapf">
              <button class="btn btn--primary btn--sm" data-action="start-quiz" data-lecture="${l.id}">${icon("refresh", 15)} Retake quiz</button>
              <a class="btn btn--line btn--sm" href="#/lecture/${l.id}/slides">${icon("presentation", 15)} Slides</a>
            </div>
          </div>

          ${l.quiz.map((item, i) => {
            const given = a.answers[i];
            const ok = given === item.answer;
            const yourText = given === null ? "Not answered" : item.options[given];
            return `
              <div class="review-item ${ok ? "ok" : "bad"}">
                <div class="review-item__head">
                  <span class="review-item__badge">${ok ? icon("check", 12) : icon("x", 12)}</span>
                  <h4><span class="muted" style="font-weight:600">Q${i + 1}.</span> ${item.q}</h4>
                </div>
                <div class="answer-row ${ok ? "is-right" : "is-wrong"}"><b>Your answer</b><span>${yourText}</span></div>
                ${!ok ? `<div class="answer-row is-right"><b>Correct answer</b><span>${item.options[item.answer]}</span></div>` : ""}
                <div class="explain"><b>Why:</b> ${item.explain}</div>
              </div>`;
          }).join("")}

          <div class="flex between center wrapf" style="margin-top:30px; gap:12px">
            <a class="btn btn--line" href="#/lecture/${l.id}">${icon("book", 16)} Back to lecture</a>
            ${next ? `<a class="btn btn--dark" href="#/lecture/${next.id}">Next lecture: ${esc(next.title)} ${icon("arrow", 16)}</a>` : `<a class="btn btn--dark" href="#/progress">See my progress ${icon("arrow", 16)}</a>`}
          </div>
        </div>
      </section>`;
  }

  /* ---------------- Progress ---------------- */
  function renderProgress() {
    document.title = "My progress — AI 201";
    const data = store.all();
    const done = LECTURES.filter((l) => data[l.id]).length;
    const scores = LECTURES.filter((l) => data[l.id]).map((l) => data[l.id].best);
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    const attempts = LECTURES.reduce((n, l) => n + (data[l.id] ? data[l.id].attempts : 0), 0);

    app.innerHTML = `
      <section class="lecture-hero" style="padding-bottom:0">
        <div class="wrap">
          <div class="lecture-hero__inner" style="padding-bottom:44px">
            <div class="crumbs"><a href="#/">Home</a> ${icon("chevron", 12)} <span>My progress</span></div>
            <h1>Your learning record</h1>
            <p>Stored locally in this browser. Clearing site data will remove it.</p>
            <div class="lecture-hero__meta">
              <span class="chip">${icon("check", 14)} ${done}/${LECTURES.length} lectures attempted</span>
              <span class="chip">${icon("trophy", 14)} Average best score ${avg}%</span>
              <span class="chip">${icon("refresh", 14)} ${attempts} total attempts</span>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="wrap" style="max-width:900px">
          <div class="card card--pad">
            ${LECTURES.map((l) => {
              const r = data[l.id];
              return `
                <div class="prog-row">
                  <div style="flex:1">
                    <h4><a href="#/lecture/${l.id}">${pad(l.id)} · ${esc(l.title)}</a></h4>
                    <div class="bar"><i style="width:${r ? r.best : 0}%"></i></div>
                    <div class="muted" style="font-size:12.5px; margin-top:7px">
                      ${r ? `${r.attempts} attempt${r.attempts > 1 ? "s" : ""} · last ${new Date(r.updated).toLocaleDateString()}` : "Not attempted yet"}
                    </div>
                  </div>
                  <div class="flex center gap">
                    <span class="prog-score">${r ? r.best + "%" : "—"} <small>${r ? scoreLabel(r.best) : ""}</small></span>
                    ${r
                      ? `<a class="btn btn--line btn--sm" href="#/lecture/${l.id}/results">Review</a>`
                      : `<a class="btn btn--primary btn--sm" href="#/lecture/${l.id}/quiz">Start</a>`}
                  </div>
                </div>`;
            }).join("")}
          </div>
          <div class="flex between center wrapf" style="margin-top:22px">
            <a class="btn btn--line" href="#/lectures">${icon("grid", 16)} All lectures</a>
            <button class="btn btn--line btn--sm" data-action="reset-progress" style="color:var(--red); border-color:#F3C9C9">${icon("refresh", 15)} Reset all progress</button>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- About ---------------- */
  function renderAbout() {
    document.title = "About — AI 201";
    app.innerHTML = `
      <section class="lecture-hero" style="padding-bottom:0">
        <div class="wrap">
          <div class="lecture-hero__inner" style="padding-bottom:44px">
            <div class="crumbs"><a href="#/">Home</a> ${icon("chevron", 12)} <span>About</span></div>
            <h1>About this course</h1>
            <p>${COURSE.description}</p>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="wrap">
          <div class="two-col">
            <div class="prose">
              <h2 style="margin-top:0">Design principles</h2>
              <p>The course is built around three constraints that matter in a real classroom: limited contact hours, uneven preparation, and the need for assessable outcomes. Each lecture therefore has the same structure — objectives, a presentable deck, key terminology, a ten-question quiz and a short reading list — so that students always know what is expected of them.</p>
              <p>Explanations are deliberately moderate in length. A slide carries one idea and four or five supporting points; the presenter notes carry the nuance. This keeps the deck usable in a ninety-minute session without turning it into a script.</p>
              <h3>Assessment</h3>
              <ul>
                <li>Quiz average across the eight lectures — 40%</li>
                <li>Midterm examination, lectures 1–4 — 20%</li>
                <li>Final project, an applied AI prototype with documentation — 40%</li>
              </ul>
              <h3>Technical notes</h3>
              <p>The site is a static front end: HTML, CSS and vanilla JavaScript with no build step and no server. Progress is stored in <code>localStorage</code>, so it is private to the browser and disappears if site data is cleared. Slide decks are generated as editable PowerPoint files and mirrored in the browser viewer.</p>
            </div>
            <aside class="sticky">
              <div class="side-card">
                <h4>Course facts</h4>
                <div class="kv"><span>Code</span><span>${COURSE.code}</span></div>
                <div class="kv"><span>Institution</span><span>${COURSE.institution}</span></div>
                <div class="kv"><span>Term</span><span>${COURSE.term}</span></div>
                <div class="kv"><span>Lectures</span><span>${LECTURES.length}</span></div>
                <div class="kv"><span>Questions</span><span>${LECTURES.reduce((n, l) => n + l.quiz.length, 0)}</span></div>
                <div class="kv"><span>Level</span><span>Undergraduate</span></div>
              </div>
            </aside>
          </div>
        </div>
      </section>`;
  }

  /* ---------------- Slide viewer ---------------- */
  const viewer = document.getElementById("viewer");

  function openViewer(lectureId, index) {
    const l = LECTURES.find((x) => x.id === Number(lectureId));
    if (!l) return;
    state.viewer = { lectureId: l.id, index: Math.max(0, Math.min(index || 0, l.slides.length - 1)) };
    document.getElementById("vTitle").textContent = `L${pad(l.id)} · ${l.title}`;
    document.getElementById("vDownload").href = `slides/lecture-${l.id}.pptx`;
    document.getElementById("vThumbs").innerHTML = l.slides.map((s, i) =>
      `<button data-action="v-goto" data-index="${i}" title="${esc(s.title)}">${pad(i + 1)} · ${esc(s.title)}</button>`).join("");
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    drawSlide();
  }

  function closeViewer() {
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    state.viewer = null;
  }

  function drawSlide() {
    const v = state.viewer;
    if (!v) return;
    const l = LECTURES.find((x) => x.id === v.lectureId);
    const s = l.slides[v.index];
    const fig = s.diagram && window.DIAGRAMS && window.DIAGRAMS[s.diagram]
      ? `<div class="slide__figure">${window.DIAGRAMS[s.diagram]()}</div>` : "";
    document.getElementById("vStage").innerHTML = `
      <div class="slide">
        <div class="slide__kicker">${s.kicker}</div>
        <h3>${s.title}</h3>
        <div class="slide__body ${fig ? "" : "slide__body--full"}">
          <ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          ${fig}
        </div>
        ${s.note ? `<div class="slide__note">${s.note}</div>` : ""}
      </div>`;
    document.getElementById("vCount").textContent = `${v.index + 1} / ${l.slides.length}`;
    document.getElementById("vBar").style.width = `${((v.index + 1) / l.slides.length) * 100}%`;
    document.querySelectorAll("#vThumbs button").forEach((b, i) => b.classList.toggle("is-active", i === v.index));
  }

  function moveSlide(delta) {
    const v = state.viewer;
    if (!v) return;
    const l = LECTURES.find((x) => x.id === v.lectureId);
    const next = v.index + delta;
    if (next < 0 || next >= l.slides.length) return;
    v.index = next;
    drawSlide();
  }

  /* ---------------- Router ---------------- */
  function parseRoute() {
    const raw = location.hash.replace(/^#/, "") || "/";
    return raw.split("/").filter(Boolean);
  }

  function render() {
    const parts = parseRoute();
    const navLinks = document.querySelectorAll("[data-nav]");
    navLinks.forEach((a) => a.classList.remove("is-active"));

    if (parts.length === 0) {
      stopTimer(); renderHome();
      navLinks.forEach((a) => a.dataset.nav === "home" && a.classList.add("is-active"));
    } else if (parts[0] === "lectures") {
      stopTimer(); renderLectures();
      navLinks.forEach((a) => a.dataset.nav === "lectures" && a.classList.add("is-active"));
    } else if (parts[0] === "progress") {
      stopTimer(); renderProgress();
      navLinks.forEach((a) => a.dataset.nav === "progress" && a.classList.add("is-active"));
    } else if (parts[0] === "about") {
      stopTimer(); renderAbout();
      navLinks.forEach((a) => a.dataset.nav === "about" && a.classList.add("is-active"));
    } else if (parts[0] === "lecture") {
      const l = LECTURES.find((x) => x.id === Number(parts[1]));
      if (!l) { location.hash = "#/lectures"; return; }
      const sub = parts[2] || "overview";
      if (sub === "quiz" && parts[3] === "run") {
        renderQuizRun(l);
      } else if (sub === "results") {
        stopTimer(); renderResults(l);
      } else if (sub === "quiz") {
        stopTimer(); renderLecture(l, "quiz");
      } else if (["slides", "resources", "overview"].includes(sub)) {
        stopTimer(); renderLecture(l, sub);
      } else {
        location.hash = `#/lecture/${l.id}`;
        return;
      }
      navLinks.forEach((a) => a.dataset.nav === "lectures" && a.classList.add("is-active"));
    } else {
      location.hash = "#/";
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  /* ---------------- Events ---------------- */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;

    if (action === "open-viewer") {
      openViewer(el.dataset.lecture, Number(el.dataset.slide));
    } else if (action === "start-quiz") {
      const l = LECTURES.find((x) => x.id === Number(el.dataset.lecture));
      if (l) startQuiz(l);
    } else if (action === "answer") {
      const l = LECTURES.find((x) => x.id === state.quiz.lectureId);
      state.quiz.answers[state.quiz.index] = Number(el.dataset.index);
      renderQuizRun(l);
    } else if (action === "next-q") {
      const l = LECTURES.find((x) => x.id === state.quiz.lectureId);
      if (state.quiz.index < l.quiz.length - 1) { state.quiz.index++; renderQuizRun(l); }
    } else if (action === "prev-q") {
      const l = LECTURES.find((x) => x.id === state.quiz.lectureId);
      if (state.quiz.index > 0) { state.quiz.index--; renderQuizRun(l); }
    } else if (action === "goto-q") {
      const l = LECTURES.find((x) => x.id === state.quiz.lectureId);
      state.quiz.index = Number(el.dataset.index);
      renderQuizRun(l);
    } else if (action === "finish") {
      const l = LECTURES.find((x) => x.id === state.quiz.lectureId);
      finishQuiz(l);
    } else if (action === "v-goto") {
      state.viewer.index = Number(el.dataset.index);
      drawSlide();
    } else if (action === "reset-progress") {
      if (confirm("Delete all saved quiz results and progress?")) {
        store.reset();
        toast("Progress cleared");
        renderProgress();
      }
    }
  });

  document.getElementById("vClose").addEventListener("click", closeViewer);
  document.getElementById("vPrev").addEventListener("click", () => moveSlide(-1));
  document.getElementById("vNext").addEventListener("click", () => moveSlide(1));
  document.getElementById("vFull").addEventListener("click", () => {
    if (!document.fullscreenElement) viewer.requestFullscreen && viewer.requestFullscreen();
    else document.exitFullscreen && document.exitFullscreen();
  });
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });

  document.addEventListener("keydown", (e) => {
    if (!state.viewer) return;
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); moveSlide(1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); moveSlide(-1); }
    if (e.key === "Escape") closeViewer();
    if (e.key.toLowerCase() === "f") document.getElementById("vFull").click();
  });

  document.getElementById("burger").addEventListener("click", () => {
    document.getElementById("nav").classList.toggle("is-open");
  });
  document.getElementById("nav").addEventListener("click", (e) => {
    if (e.target.tagName === "A") document.getElementById("nav").classList.remove("is-open");
  });

  window.addEventListener("hashchange", render);
  render();
})();
