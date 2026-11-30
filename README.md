# AI 201 — Introduction to Artificial Intelligence

A complete, **front-end-only** university course website built with **React + Vite**.
No backend, no database, no login. Everything runs in the browser.

---

## What is inside

| Area | Detail |
|---|---|
| Lectures | 8 lectures, **25 slides each (200 slides total)** |
| Quizzes | 10 questions per lecture (80 questions), every answer explained |
| Slide decks | On-site presenter + downloadable `.pptx` (editable, 25 slides each) |
| Readings | 3–4 curated articles per lecture, with links |
| Videos | 2 YouTube lectures per lecture |
| Progress | Saved in `localStorage`, no login needed |
| Design | Navy / teal academic theme, fully responsive, print styles |

### The eight lectures

1. Foundations of Artificial Intelligence
2. Intelligent Agents
3. Problem Solving and Search
4. Machine Learning Fundamentals
5. Supervised Learning Algorithms
6. Neural Networks and Deep Learning
7. Natural Language Processing and Large Language Models
8. AI Ethics, Bias and Responsible Practice

---

## File structure

```
ai-course-hub/
├── index.html                  # Vite entry (mounts #root)
├── package.json                # React 18 + Vite 5
├── vite.config.js
├── src/
│   ├── main.jsx                # mounts React, imports the existing CSS + data
│   ├── App.jsx                 # hash router, topbar, footer, toast, viewer state
│   ├── lib/
│   │   ├── icons.jsx           # 24 inline SVG icons
│   │   ├── store.js            # localStorage progress (same key as v1)
│   │   └── hooks.js            # useRoute, useProgress, formatters
│   └── components/
│       ├── Home.jsx            ├── Lecture.jsx     ├── Results.jsx
│       ├── Lectures.jsx        ├── Quiz.jsx        ├── Progress.jsx
│       ├── About.jsx           ├── Viewer.jsx      └── shared.jsx
├── assets/
│   ├── css/styles.css          # full design system (reused unchanged)
│   ├── js/
│   │   ├── diagrams.js         # 20 hand-written inline SVG diagrams
│   │   ├── data.js             # lectures 1–4 (content, quizzes, resources)
│   │   ├── data2.js            # lectures 5–8
│   │   ├── data3.js            # slides 10–25 for lectures 1–4
│   │   └── data4.js            # slides 10–25 for lectures 5–8
│   └── img/                    # 5 optimised JPEG illustrations
├── public/                     # static files served as-is
│   ├── assets/img/             # images referenced by the data
│   └── slides/                 # lecture-1.pptx … lecture-8.pptx (25 slides each)
├── dist/                       # production build (npm run build)
└── README.md
```

---

## How it works

**React + Vite.** `src/main.jsx` imports the existing stylesheet and the four
content files (which attach `window.COURSE`) plus `diagrams.js`. React then
renders the whole site from that data — the content files were **not rewritten**,
so the copy, quizzes and diagrams are exactly the ones already reviewed.

**Routing.** A small hash router (`useRoute`) handles `#/`, `#/lectures`,
`#/lecture/:id/:tab`, `#/lecture/:id/quiz/run`, `#/lecture/:id/results`,
`#/progress`, `#/about`. Hash routing means the build can be hosted on any
static server, including a sub-folder, with no rewrite rules.

**Content model.** Every lecture is one object in `data.js` / `data2.js`
(extended by `data3.js` / `data4.js`):

```js
{
  id, title, subtitle, duration, level, image, icon, summary,
  objectives: [ … ],
  outline:    [ { title, detail } ],
  keyTerms:   [ { term, def } ],
  slides:     [ { kicker, title, bullets: […], diagram?, note } ],   // 25
  quiz:       [ { q, options: [4], answer, explain } ],              // 10
  articles:   [ { title, source, url, note } ],
  videos:     [ { title, source, url, note } ]
}
```

The same object drives the lecture page, the slide viewer, the quiz and the
PowerPoint deck — edit once, everything updates.

**Slide viewer.** Full-screen overlay, 16:9 stage, keyboard navigation
(`←` `→` `Space` `PageUp` `PageDown`, `F` fullscreen, `Esc` close), thumbnail
strip, progress bar and a download button for the matching `.pptx`.

**Quiz engine.** One question at a time, A–D options, question palette for
jumping, live timer, previous/next, finish. On submit it computes the score,
saves the attempt (`ai201.progress.v1`) and opens the results page.

**Results & review.** Score ring, correct / incorrect / unanswered counts,
time taken, best-ever score, then a per-question review: *your answer*, *the
correct answer*, and *why* — the explanation is always shown, even when you
were right.

**Progress.** Best score, attempt count and last-attempt date per lecture,
plus a reset button.

---

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build:

```bash
npm run build      # → dist/
npm run preview    # serve dist/ locally
```

Because `base: './'` is set, `dist/` can be uploaded to any folder on any host
(S3, GitHub Pages, Netlify, Cloudflare Pages, shared hosting) and it just works.

---

## Editing content

* **Change a question** → edit the `quiz` array in `data.js` / `data2.js`.
  `answer` is the zero-based index of the correct option.
* **Add a slide** → append to `slides` in the relevant data file (or in
  `data3.js` / `data4.js` for the extension slides). Keep `kicker`, `title`,
  `bullets` and optional `diagram` / `note`.
* **Add a lecture** → copy a lecture object, give it a new `id`, and it appears
  everywhere automatically (list, home syllabus, progress page).
* **Add a diagram** → add a function to `window.DIAGRAMS` in `diagrams.js` and
  reference its key from a slide's `diagram` field.
* **Change the palette** → the CSS custom properties at the top of `styles.css`.

---

## Regenerating the PowerPoint decks

The decks are generated from the same JSON as the site:

```bash
node -e "global.window={};require('./assets/js/data.js');require('./assets/js/data2.js');
require('./assets/js/data3.js');require('./assets/js/data4.js');
require('fs').writeFileSync('/tmp/course.json',JSON.stringify(window.COURSE,null,1))"

python3 .build/build_pptx.py     # writes public/slides/lecture-1.pptx … lecture-8.pptx (25 slides each)
npm run build
```

Requires `python-pptx` and `cairosvg` (`pip install python-pptx cairosvg`).

---

## Browser support

Chrome, Edge, Firefox and Safari (last two versions). Uses CSS custom
properties, `backdrop-filter`, the Fullscreen API and `localStorage` — all
widely supported. No polyfills required.

---

## Notes for the client

* Everything is static after `npm run build`: hosting is free on GitHub Pages,
  Netlify, Cloudflare Pages or any shared host.
* No student data leaves the browser — progress lives in `localStorage`.
* The `.pptx` files are fully editable in PowerPoint, Keynote or LibreOffice.
* All quiz explanations are original text written for this course.
