import React from 'react'
import Icon from '../lib/icons.jsx'
import { pad, fmtTime, scoreLabel } from '../lib/hooks.js'
import { Crumbs } from './shared.jsx'

export default function Results({ lecture, record, course, onStartQuiz }) {
  const l = lecture

  if (!record || !record.last) {
    return (
      <section className="section">
        <div className="wrap">
          <div className="empty">
            <Icon name="quiz" size={44} />
            <h3>No attempt yet</h3>
            <p>Take the quiz first to see your results and review.</p>
            <a className="btn btn--primary" style={{ marginTop: 18 }} href={`#/lecture/${l.id}/quiz`}>Start quiz</a>
          </div>
        </div>
      </section>
    )
  }

  const a = record.last
  const p = a.score
  const C = 2 * Math.PI * 64
  const offset = C * (1 - p / 100)
  const wrong = a.total - a.correct
  const unanswered = a.answers.filter((x) => x === null).length
  const next = l.id < course.lectures.length ? course.lectures[l.id] : null
  const ringColor = p >= 75 ? '#2BD9C6' : p >= 50 ? '#E8B44A' : '#FF8A8A'

  return (
    <>
      <section className="result-hero">
        <div className="wrap">
          <div className="result-hero__inner">
            <div className="ring">
              <svg width="150" height="150" viewBox="0 0 150 150">
                <circle cx="75" cy="75" r="64" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="10" />
                <circle cx="75" cy="75" r="64" fill="none" stroke={ringColor} strokeWidth="10" strokeLinecap="round"
                  strokeDasharray={C.toFixed(1)} strokeDashoffset={offset.toFixed(1)} />
              </svg>
              <div className="ring__val"><strong>{p}%</strong><span>{scoreLabel(p)}</span></div>
            </div>
            <div style={{ flex: 1, minWidth: 260 }}>
              <Crumbs items={[
                { label: 'Lectures', href: '#/lectures' },
                { label: `Lecture ${pad(l.id)}`, href: `#/lecture/${l.id}` },
                { label: 'Results' }
              ]} />
              <h1>{a.correct} of {a.total} correct</h1>
              <p>{l.title} · attempt saved on {new Date(a.date).toLocaleString()}</p>
              <div className="result-stats">
                <div><strong>{a.correct}</strong>Correct</div>
                <div><strong>{wrong}</strong>Incorrect</div>
                <div><strong>{unanswered}</strong>Unanswered</div>
                <div><strong>{fmtTime(a.elapsed)}</strong>Time</div>
                <div><strong>{record.best}%</strong>Best ever</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="flex between center wrapf" style={{ marginBottom: 24, gap: 12 }}>
            <div>
              <span className="eyebrow">Review</span>
              <h2 style={{ fontSize: 24, marginTop: 8 }}>Every question, explained</h2>
            </div>
            <div className="flex gap wrapf">
              <button className="btn btn--primary btn--sm" onClick={() => onStartQuiz(l.id)}><Icon name="refresh" size={15} /> Retake quiz</button>
              <a className="btn btn--line btn--sm" href={`#/lecture/${l.id}/slides`}><Icon name="presentation" size={15} /> Slides</a>
            </div>
          </div>

          {l.quiz.map((item, i) => {
            const given = a.answers[i]
            const ok = given === item.answer
            const yourText = given === null || given === undefined ? 'Not answered' : item.options[given]
            return (
              <div key={i} className={`review-item ${ok ? 'ok' : 'bad'}`}>
                <div className="review-item__head">
                  <span className="review-item__badge">{ok ? <Icon name="check" size={12} /> : <Icon name="x" size={12} />}</span>
                  <h4><span className="muted" style={{ fontWeight: 600 }}>Q{i + 1}.</span> {item.q}</h4>
                </div>
                <div className={`answer-row ${ok ? 'is-right' : 'is-wrong'}`}><b>Your answer</b><span>{yourText}</span></div>
                {!ok && <div className="answer-row is-right"><b>Correct answer</b><span>{item.options[item.answer]}</span></div>}
                <div className="explain"><b>Why:</b> {item.explain}</div>
              </div>
            )
          })}

          <div className="flex between center wrapf" style={{ marginTop: 30, gap: 12 }}>
            <a className="btn btn--line" href={`#/lecture/${l.id}`}><Icon name="book" size={16} /> Back to lecture</a>
            {next
              ? <a className="btn btn--dark" href={`#/lecture/${next.id}`}>Next lecture: {next.title} <Icon name="arrow" size={16} /></a>
              : <a className="btn btn--dark" href="#/progress">See my progress <Icon name="arrow" size={16} /></a>}
          </div>
        </div>
      </section>
    </>
  )
}
