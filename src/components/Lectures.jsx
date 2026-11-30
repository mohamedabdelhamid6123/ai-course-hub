import React from 'react'
import Icon from '../lib/icons.jsx'
import { LectureCard, FooterCTA, Crumbs } from './shared.jsx'

export default function Lectures({ lectures, progress }) {
  const totalQ = lectures.reduce((n, l) => n + l.quiz.length, 0)
  const totalSlides = lectures.reduce((n, l) => n + l.slides.length, 0)

  return (
    <>
      <section className="lecture-hero" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="lecture-hero__inner" style={{ paddingBottom: 48 }}>
            <Crumbs items={[{ label: 'Home', href: '#/' }, { label: 'Lectures' }]} />
            <h1>The full syllabus</h1>
            <p>Eight lectures covering the classical core of AI, modern machine learning, language models and responsible practice. Each unit includes twenty-five slides, a quiz and readings.</p>
            <div className="lecture-hero__meta">
              <span className="chip"><Icon name="presentation" size={14} /> {lectures.length} decks · {totalSlides} slides</span>
              <span className="chip"><Icon name="quiz" size={14} /> {totalQ} questions</span>
              <span className="chip"><Icon name="clock" size={14} /> ≈ 13 hours</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="grid grid--4">
            {lectures.map((l) => <LectureCard key={l.id} lecture={l} record={progress[l.id]} />)}
          </div>
        </div>
      </section>
      <FooterCTA />
    </>
  )
}
