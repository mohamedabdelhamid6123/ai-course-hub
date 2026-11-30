import React from 'react'
import Icon from '../lib/icons.jsx'
import { LectureCard, FooterCTA } from './shared.jsx'

export default function Home({ course, lectures, progress }) {
  const done = lectures.filter((l) => progress[l.id]).length
  const totalQ = lectures.reduce((n, l) => n + l.quiz.length, 0)
  const totalSlides = lectures.reduce((n, l) => n + l.slides.length, 0)

  return (
    <>
      <section className="hero">
        <div className="hero__bg" />
        <div className="wrap">
          <div className="hero__inner">
            <span className="eyebrow">{course.code} · {course.term}</span>
            <h1>Learn how machines <em>actually</em> learn.</h1>
            <p className="lead">
              A complete university-level introduction to artificial intelligence — eight lectures,
              presentable slide decks of twenty-five slides each, eighty explained quiz questions and
              curated readings, all in one place.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#/lecture/1"><Icon name="play" size={17} /> Start the course</a>
              <a className="btn btn--ghost" href="#/lectures">Browse lectures <Icon name="arrow" size={16} /></a>
            </div>
            <div className="hero__stats">
              <div><strong>{lectures.length}</strong><span>LECTURES</span></div>
              <div><strong>{totalQ}</strong><span>QUIZ QUESTIONS</span></div>
              <div><strong>{totalSlides}</strong><span>SLIDES</span></div>
              <div><strong>{done}/{lectures.length}</strong><span>COMPLETED</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What is inside</span>
            <h2>Everything a student needs, nothing they do not.</h2>
            <p>Each lecture is a self-contained unit: a deck you can present or download, key terminology, a graded quiz with a full review page, and selected readings and videos for depth.</p>
          </div>
          <div className="grid grid--4">
            <div className="card card--pad feature">
              <div className="feature__icon"><Icon name="presentation" size={22} /></div>
              <h3>Slides on site &amp; PPTX</h3>
              <p>Present in the browser with keyboard navigation, or download the editable PowerPoint deck for class.</p>
            </div>
            <div className="card card--pad feature">
              <div className="feature__icon"><Icon name="quiz" size={22} /></div>
              <h3>10 questions per lecture</h3>
              <p>Every answer is explained. Your result is saved and the review page shows what you missed and why.</p>
            </div>
            <div className="card card--pad feature">
              <div className="feature__icon"><Icon name="book" size={22} /></div>
              <h3>Readings &amp; videos</h3>
              <p>Two to four curated articles and video lectures per topic, chosen for accuracy rather than popularity.</p>
            </div>
            <div className="card card--pad feature">
              <div className="feature__icon"><Icon name="target" size={22} /></div>
              <h3>Progress that persists</h3>
              <p>Best score, attempts and per-question review are stored locally in your browser. No login required.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight" style={{ background: '#fff', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap">
          <div className="section-head" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, maxWidth: 'none', flexWrap: 'wrap' }}>
            <div>
              <span className="eyebrow">Syllabus</span>
              <h2 style={{ marginBottom: 6 }}>Eight lectures, one coherent arc.</h2>
              <p>From the definition of intelligence to the governance of deployed systems.</p>
            </div>
            <a className="btn btn--line btn--sm" href="#/lectures">View all <Icon name="arrow" size={15} /></a>
          </div>
          <div className="grid grid--4">
            {lectures.map((l) => <LectureCard key={l.id} lecture={l} record={progress[l.id]} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How it works</span>
            <h2>Three steps per lecture.</h2>
          </div>
          <div className="grid grid--3">
            <div className="card card--pad">
              <span className="pill pill--indigo">Step 01</span>
              <h3 style={{ margin: '14px 0 8px', fontSize: 18 }}>Read the overview</h3>
              <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>Learning objectives, the lecture outline and the key terms you are expected to define in the exam.</p>
            </div>
            <div className="card card--pad">
              <span className="pill pill--indigo">Step 02</span>
              <h3 style={{ margin: '14px 0 8px', fontSize: 18 }}>Watch the deck</h3>
              <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>Twenty-five slides with diagrams, presenter notes and a downloadable PPTX for revision or teaching.</p>
            </div>
            <div className="card card--pad">
              <span className="pill pill--indigo">Step 03</span>
              <h3 style={{ margin: '14px 0 8px', fontSize: 18 }}>Take the quiz</h3>
              <p className="muted" style={{ fontSize: 14.5, margin: 0 }}>Ten questions, instant scoring and a review page that explains every correct answer.</p>
            </div>
          </div>
        </div>
      </section>
      <FooterCTA />
    </>
  )
}
