import React, { useEffect, useRef, useState } from 'react'
import Icon from '../lib/icons.jsx'
import { fmtTime } from '../lib/hooks.js'

export default function Quiz({ lecture, onFinish }) {
  const l = lecture
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(() => new Array(l.quiz.length).fill(null))
  const [elapsed, setElapsed] = useState(0)
  const startedAt = useRef(Date.now())

  useEffect(() => {
    const id = setInterval(() => setElapsed((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const item = l.quiz[index]
  const chosen = answers[index]
  const isLast = index === l.quiz.length - 1
  const answered = answers.filter((a) => a !== null).length

  const choose = (i) => {
    setAnswers((prev) => {
      const next = prev.slice()
      next[index] = i
      return next
    })
  }

  const finish = () => {
    onFinish(answers, Math.max(elapsed, Math.round((Date.now() - startedAt.current) / 1000)))
  }

  return (
    <section className="panel" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="quiz-shell">
          <div className="quiz-top">
            <div>
              <a className="muted" href={`#/lecture/${l.id}`} style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Icon name="chevron" size={13} /> Back to lecture
              </a>
              <h2 style={{ fontSize: 22, marginTop: 8 }}>{l.title}</h2>
            </div>
            <div className="flex center gap">
              <span className="quiz-timer"><Icon name="clock" size={15} /> <span>{fmtTime(elapsed)}</span></span>
              <span className="pill pill--indigo">{answered}/{l.quiz.length} answered</span>
            </div>
          </div>
          <div className="quiz-progress"><i style={{ width: `${((index + 1) / l.quiz.length) * 100}%` }} /></div>

          <div className="q-card">
            <div className="q-card__num">Question {index + 1} of {l.quiz.length}</div>
            <h3>{item.q}</h3>
            <div className="options">
              {item.options.map((opt, i) => (
                <button key={i} className={`option ${chosen === i ? 'is-selected' : ''}`} onClick={() => choose(i)}>
                  <span className="option__key">{String.fromCharCode(65 + i)}</span>
                  <span>{opt}</span>
                </button>
              ))}
            </div>
            <div className="quiz-foot">
              <button className="btn btn--line btn--sm" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0}>
                <Icon name="chevron" size={15} /> Previous
              </button>
              <div className="flex gap">
                {isLast
                  ? <button className="btn btn--primary" onClick={finish} disabled={chosen === null}>Finish &amp; see results <Icon name="check" size={16} /></button>
                  : <button className="btn btn--dark" onClick={() => setIndex((i) => Math.min(l.quiz.length - 1, i + 1))} disabled={chosen === null}>Next question <Icon name="arrow" size={16} /></button>}
              </div>
            </div>
          </div>

          <div className="flex center gap wrapf" style={{ justifyContent: 'center', marginTop: 18 }}>
            {l.quiz.map((_, i) => (
              <button key={i}
                className={`pill ${i === index ? 'pill--teal' : answers[i] !== null ? 'pill--green' : ''}`}
                style={{ width: 30, height: 30, justifyContent: 'center', padding: 0 }}
                onClick={() => setIndex(i)}>{i + 1}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
