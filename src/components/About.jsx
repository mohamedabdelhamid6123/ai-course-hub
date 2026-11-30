import React from 'react'
import { Crumbs } from './shared.jsx'

export default function About({ course, lectures }) {
  const totalQ = lectures.reduce((n, l) => n + l.quiz.length, 0)
  const totalSlides = lectures.reduce((n, l) => n + l.slides.length, 0)

  return (
    <>
      <section className="lecture-hero" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="lecture-hero__inner" style={{ paddingBottom: 44 }}>
            <Crumbs items={[{ label: 'Home', href: '#/' }, { label: 'About' }]} />
            <h1>About this course</h1>
            <p>{course.description}</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="two-col">
            <div className="prose">
              <h2 style={{ marginTop: 0 }}>Design principles</h2>
              <p>The course is built around three constraints that matter in a real classroom: limited contact hours, uneven preparation, and the need for assessable outcomes. Each lecture therefore has the same structure — objectives, a presentable deck, key terminology, a ten-question quiz and a short reading list — so that students always know what is expected of them.</p>
              <p>Explanations are deliberately moderate in length. A slide carries one idea and four or five supporting points; the presenter notes carry the nuance. This keeps the deck usable in a ninety-minute session without turning it into a script. Each lecture runs to twenty-five slides, enough to fill a full session and to serve as a revision document on its own.</p>
              <h3>Assessment</h3>
              <ul>
                <li>Attendance — 20%</li>
                <li>Quiz average across the eight lectures — 20%</li>
                <li>Midterm examination, lectures 1–4 — 20%</li>
                <li>Final project, an applied AI prototype with documentation — 40%</li>
              </ul>
             
            </div>
            <aside className="sticky">
              <div className="side-card">
                <h4>Course facts</h4>
                <div className="kv"><span>Code</span><span>{course.code}</span></div>
                <div className="kv"><span>Institution</span><span>{course.institution}</span></div>
                <div className="kv"><span>Term</span><span>{course.term}</span></div>
                <div className="kv"><span>Lectures</span><span>{lectures.length}</span></div>
                <div className="kv"><span>Slides</span><span>{totalSlides}</span></div>
                <div className="kv"><span>Questions</span><span>{totalQ}</span></div>
                <div className="kv"><span>Level</span><span>3rd</span></div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
