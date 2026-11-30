import React, { useCallback, useEffect, useMemo, useState } from 'react'
import Icon from './lib/icons.jsx'
import { useRoute, useProgress, useTitle, navigate, pct } from './lib/hooks.js'
import { store } from './lib/store.js'
import Home from './components/Home.jsx'
import Lectures from './components/Lectures.jsx'
import Lecture from './components/Lecture.jsx'
import Quiz from './components/Quiz.jsx'
import Results from './components/Results.jsx'
import Progress from './components/Progress.jsx'
import About from './components/About.jsx'
import Viewer from './components/Viewer.jsx'

const COURSE = window.COURSE
const LECTURES = COURSE.lectures

function BrandMark() {
  return (
    <span className="brand__mark">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="6" r="2" /><circle cx="19" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" /><circle cx="19" cy="18" r="2" />
        <path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3" />
      </svg>
    </span>
  )
}

function Topbar({ active }) {
  const [open, setOpen] = useState(false)
  useEffect(() => { setOpen(false) }, [active])
  const links = [['home', '#/', 'Home'], ['lectures', '#/lectures', 'Lectures'], ['progress', '#/progress', 'My progress'], ['about', '#/about', 'About']]
  return (
    <header className="topbar">
      <div className="wrap topbar__inner">
        <a className="brand" href="#/">
          <BrandMark />
          <span>AI 201<small>Course Hub</small></span>
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} onClick={() => setOpen(false)}>
          {links.map(([k, href, label]) => (
            <a key={k} href={href} className={active === k ? 'is-active' : ''}>{label}</a>
          ))}
        </nav>
        <a className="topbar__cta" href="#/lectures">
          Start learning
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
        <button className="burger" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <a className="brand" href="#/" style={{ marginBottom: 14 }}>
              <BrandMark />
              <span>AI 201<small>Course Hub</small></span>
            </a>
            <p>A complete, self-paced introduction to artificial intelligence for undergraduate students — eight lectures, 25-slide decks, quizzes with full explanations, and curated readings.</p>
          </div>
          <div>
            <h4>Course</h4>
            <a href="#/lectures">All lectures</a>
            <a href="#/progress">My progress</a>
            <a href="#/about">About the course</a>
          </div>
          <div>
            <h4>Materials</h4>
            <a href="#/lecture/1">Lecture 1 — Foundations</a>
            <a href="#/lecture/4">Lecture 4 — ML fundamentals</a>
            <a href="#/lecture/7">Lecture 7 — NLP &amp; LLMs</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 AI 201 Course Hub · Faculty of Computers and Information</span>
          <span>Built with React · front-end only</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const parts = useRoute()
  const progress = useProgress()
  const [viewer, setViewer] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    window.clearTimeout(showToast._t)
    showToast._t = window.setTimeout(() => setToast(null), 2600)
  }, [])

  /* route resolution */
  const route = useMemo(() => {
    if (parts.length === 0) return { name: 'home', active: 'home' }
    if (parts[0] === 'lectures') return { name: 'lectures', active: 'lectures' }
    if (parts[0] === 'progress') return { name: 'progress', active: 'progress' }
    if (parts[0] === 'about') return { name: 'about', active: 'about' }
    if (parts[0] === 'lecture') {
      const lecture = LECTURES.find((x) => x.id === Number(parts[1]))
      if (!lecture) return { name: 'notfound', active: 'lectures' }
      const sub = parts[2] || 'overview'
      if (sub === 'quiz' && parts[3] === 'run') return { name: 'quiz', lecture, active: 'lectures' }
      if (sub === 'results') return { name: 'results', lecture, active: 'lectures' }
      if (['slides', 'resources', 'quiz', 'overview'].includes(sub)) return { name: 'lecture', lecture, tab: sub, active: 'lectures' }
      return { name: 'redirect', to: `/lecture/${lecture.id}`, active: 'lectures' }
    }
    return { name: 'redirect', to: '/', active: 'home' }
  }, [parts])

  /* redirects + scroll reset */
  useEffect(() => {
    if (route.name === 'redirect') { navigate(route.to); return }
    if (route.name === 'notfound') { navigate('/lectures'); return }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [route])

  /* titles */
  useTitle(
    route.name === 'home' ? 'AI 201 — Introduction to Artificial Intelligence'
      : route.name === 'lectures' ? 'Lectures — AI 201'
        : route.name === 'progress' ? 'My progress — AI 201'
          : route.name === 'about' ? 'About — AI 201'
            : route.lecture ? `${route.lecture.title} — AI 201` : 'AI 201'
  )

  const openViewer = useCallback((lectureId, index) => {
    const l = LECTURES.find((x) => x.id === Number(lectureId))
    if (!l) return
    setViewer({ lectureId: l.id, index: Math.max(0, Math.min(index || 0, l.slides.length - 1)) })
  }, [])

  const moveSlide = useCallback((delta) => {
    setViewer((v) => {
      if (!v) return v
      const l = LECTURES.find((x) => x.id === v.lectureId)
      const next = v.index + delta
      if (next < 0 || next >= l.slides.length) return v
      return { ...v, index: next }
    })
  }, [])

  const startQuiz = useCallback((id) => {
    navigate(`/lecture/${id}/quiz/run`)
  }, [])

  const finishQuiz = useCallback((lecture, answers, elapsed) => {
    let correct = 0
    lecture.quiz.forEach((item, i) => { if (answers[i] === item.answer) correct++ })
    const attempt = {
      score: pct(correct, lecture.quiz.length),
      correct,
      total: lecture.quiz.length,
      elapsed,
      answers: answers.slice(),
      date: Date.now()
    }
    store.save(lecture.id, attempt)
    navigate(`/lecture/${lecture.id}/results`)
  }, [])

  const resetProgress = useCallback(() => {
    if (window.confirm('Delete all saved quiz results and progress?')) {
      store.reset()
      showToast('Progress cleared')
    }
  }, [showToast])

  let page = null
  if (route.name === 'home') page = <Home course={COURSE} lectures={LECTURES} progress={progress} />
  else if (route.name === 'lectures') page = <Lectures lectures={LECTURES} progress={progress} />
  else if (route.name === 'progress') page = <Progress lectures={LECTURES} progress={progress} onReset={resetProgress} />
  else if (route.name === 'about') page = <About course={COURSE} lectures={LECTURES} />
  else if (route.name === 'lecture') {
    page = <Lecture lecture={route.lecture} tab={route.tab} course={COURSE}
      record={progress[route.lecture.id]} onOpenViewer={openViewer} onStartQuiz={startQuiz} />
  } else if (route.name === 'quiz') {
    page = <Quiz key={route.lecture.id} lecture={route.lecture}
      onFinish={(answers, elapsed) => finishQuiz(route.lecture, answers, elapsed)} />
  } else if (route.name === 'results') {
    page = <Results lecture={route.lecture} record={progress[route.lecture.id]} course={COURSE} onStartQuiz={startQuiz} />
  }

  const viewerLecture = viewer ? LECTURES.find((x) => x.id === viewer.lectureId) : null

  return (
    <>
      <Topbar active={route.active} />
      <main id="app">{page}</main>
      <Footer />

      {viewer && viewerLecture && (
        <Viewer lecture={viewerLecture} index={viewer.index}
          onClose={() => setViewer(null)} onMove={moveSlide}
          onGoto={(i) => setViewer((v) => ({ ...v, index: i }))} />
      )}

      <div className={`toast ${toast ? 'is-on' : ''}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M20 6L9 17l-5-5" /></svg>
        <span>{toast}</span>
      </div>
    </>
  )
}
