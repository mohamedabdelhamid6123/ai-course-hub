# AI Course Hub — build plan

## 1. Foundations
- [x] Inspect environment, install python-pptx + cairosvg
- [x] Generate visual assets (hero, ML pipeline, neural net, NLP, ethics)
- [x] Create project structure and copy assets

## 2. Design system
- [x] Write styles.css (navy/teal academic theme, responsive, print-friendly)
- [x] Write index.html shell + navigation + footer

## 3. Content (8 lectures, English)
- [x] course data: lectures 1–4 (slides, key terms, 10-question quizzes, resources)
- [x] course data: lectures 5–8
- [x] SVG diagram library (venn, agent loop, search tree, bias-variance, confusion matrix, perceptron, MLP, transformer, etc.)
- [x] Extend every lecture to 25 slides (data3.js / data4.js, +16 slides each)

## 4. Application logic
- [x] Router + home + lecture list + lecture detail tabs
- [x] Slide viewer (keyboard, thumbnails, fullscreen, download)
- [x] Quiz engine (10 Qs, timer, save to localStorage)
- [x] Results/review page (score, mistakes, correct answer + explanation)
- [x] Progress dashboard

## 5. React migration (continue on existing work)
- [x] Scaffold Vite + React 18 inside the same project
- [x] Reuse styles.css, diagrams.js, data.js/data2.js/data3.js/data4.js and images unchanged
- [x] Port router, topbar/footer, home, lectures, lecture tabs, viewer, quiz, results, progress, about to React components
- [x] Keep the same hash routes and the same localStorage key (ai201.progress.v1)
- [x] Production build succeeds (dist/)

## 6. Slide decks
- [x] Regenerate 8 PPTX decks at 25 slides each from the extended data
- [x] Verify page counts (25 each) and no text overflow (PDF text bounds)

## 7. Delivery
- [x] README updated for React + 25 slides
- [x] Kafiil project brief (Arabic) for the $10 order
- [x] Zip package, local preview, deploy

## 8. Verification
- [x] Smoke-test all routes in a real browser on the React build
- [x] Confirm 25 slides per lecture in the viewer and 25 thumbnails
- [x] Confirm zero overflow on all 25 slides of a lecture
- [x] Confirm quiz saves attempt and results page lists mistakes + explanations
- [x] Confirm live deployment serves HTML, JS, CSS, images and PPTX
