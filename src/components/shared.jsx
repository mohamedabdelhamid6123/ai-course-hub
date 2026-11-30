import React from 'react'
import Icon from '../lib/icons.jsx'
import { pad } from '../lib/hooks.js'

export function LectureCard({ lecture, record }) {
  const l = lecture
  return (
    <a className="lecture-card" href={`#/lecture/${l.id}`}>
      {l.image
        ? <div className="lecture-card__media"><img src={l.image} alt="" loading="lazy" /></div>
        : <div className="lecture-card__media lecture-card__media--plain"><Icon name={l.icon} size={64} /></div>}
      <span className="lecture-card__num">LECTURE {pad(l.id)}</span>
      <div className="lecture-card__body">
        <h3>{l.title}</h3>
        <p>{l.subtitle}</p>
        <div className="lecture-card__meta">
          <span><Icon name="clock" size={13} /> {l.duration}</span>
          <span><Icon name="presentation" size={13} /> {l.slides.length} slides</span>
          <span><Icon name="quiz" size={13} /> {l.quiz.length} Q</span>
        </div>
        <div className="lecture-card__foot">
          {record
            ? <span className="pill pill--green"><Icon name="check" size={12} /> {record.best}% best</span>
            : <span className="pill">Not started</span>}
          <span className="pill pill--teal">Open <Icon name="arrow" size={12} /></span>
        </div>
      </div>
    </a>
  )
}

export function Crumbs({ items }) {
  return (
    <div className="crumbs">
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <Icon name="chevron" size={12} />}
          {it.href ? <a href={it.href}>{it.label}</a> : <span>{it.label}</span>}
        </React.Fragment>
      ))}
    </div>
  )
}

export function FooterCTA() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="card card--pad" style={{ background: 'linear-gradient(135deg,#0C1428,#16233F)', border: 0, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 560 }}>
            <span className="eyebrow" style={{ color: '#2BD9C6' }}>Ready when you are</span>
            <h2 style={{ fontSize: 'clamp(22px,2.8vw,30px)', margin: '10px 0 8px', color: '#fff' }}>Start with Lecture 1 and build the vocabulary.</h2>
            <p style={{ color: 'rgba(255,255,255,.68)', margin: 0, fontSize: 15 }}>Twenty-five slides, ten explained questions and a curated reading list.</p>
          </div>
          <div className="flex gap wrapf">
            <a className="btn btn--primary" href="#/lecture/1"><Icon name="play" size={17} /> Begin Lecture 1</a>
            <a className="btn btn--ghost" href="#/lectures">All lectures <Icon name="arrow" size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
