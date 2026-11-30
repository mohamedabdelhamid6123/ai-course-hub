import React from 'react'
import Icon from '../lib/icons.jsx'
import { pad, scoreLabel } from '../lib/hooks.js'
import { Crumbs } from './shared.jsx'

export default function Progress({ lectures, progress, onReset }) {
  const done = lectures.filter((l) => progress[l.id]).length
  const scores = lectures.filter((l) => progress[l.id]).map((l) => progress[l.id].best)
  const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  const attempts = lectures.reduce((n, l) => n + (progress[l.id] ? progress[l.id].attempts : 0), 0)

  return (
    <>
      <section className="lecture-hero" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="lecture-hero__inner" style={{ paddingBottom: 44 }}>
            <Crumbs items={[{ label: 'Home', href: '#/' }, { label: 'My progress' }]} />
            <h1>Your learning record</h1>
            <p>Stored locally in this browser. Clearing site data will remove it.</p>
            <div className="lecture-hero__meta">
              <span className="chip"><Icon name="check" size={14} /> {done}/{lectures.length} lectures attempted</span>
              <span className="chip"><Icon name="trophy" size={14} /> Average best score {avg}%</span>
              <span className="chip"><Icon name="refresh" size={14} /> {attempts} total attempts</span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <div className="card card--pad">
            {lectures.map((l) => {
              const r = progress[l.id]
              return (
                <div className="prog-row" key={l.id}>
                  <div style={{ flex: 1 }}>
                    <h4><a href={`#/lecture/${l.id}`}>{pad(l.id)} · {l.title}</a></h4>
                    <div className="bar"><i style={{ width: `${r ? r.best : 0}%` }} /></div>
                    <div className="muted" style={{ fontSize: 12.5, marginTop: 7 }}>
                      {r ? `${r.attempts} attempt${r.attempts > 1 ? 's' : ''} · last ${new Date(r.updated).toLocaleDateString()}` : 'Not attempted yet'}
                    </div>
                  </div>
                  <div className="flex center gap">
                    <span className="prog-score">{r ? `${r.best}%` : '—'} <small>{r ? scoreLabel(r.best) : ''}</small></span>
                    {r
                      ? <a className="btn btn--line btn--sm" href={`#/lecture/${l.id}/results`}>Review</a>
                      : <a className="btn btn--primary btn--sm" href={`#/lecture/${l.id}/quiz`}>Start</a>}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex between center wrapf" style={{ marginTop: 22 }}>
            <a className="btn btn--line" href="#/lectures"><Icon name="grid" size={16} /> All lectures</a>
            <button className="btn btn--line btn--sm" onClick={onReset} style={{ color: 'var(--red)', borderColor: '#F3C9C9' }}>
              <Icon name="refresh" size={15} /> Reset all progress
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
