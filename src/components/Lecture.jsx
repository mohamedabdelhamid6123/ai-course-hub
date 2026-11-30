import React from 'react'
import Icon from '../lib/icons.jsx'
import { pad } from '../lib/hooks.js'
import { Crumbs } from './shared.jsx'

const TABS = [
  ['overview', 'Overview', 'book'],
  ['slides', 'Slides', 'presentation'],
  ['quiz', 'Quiz', 'quiz'],
  ['resources', 'Resources', 'link']
]

function Tabs({ lecture, active }) {
  return (
    <div className="tabs">
      {TABS.map(([k, label, ic]) => (
        <a key={k} className={`tab ${active === k ? 'is-active' : ''}`} href={`#/lecture/${lecture.id}/${k}`}>
          <Icon name={ic} size={15} /> {label}
        </a>
      ))}
    </div>
  )
}

function OverviewPanel({ lecture, course, record }) {
  const l = lecture
  const next = l.id < course.lectures.length ? l.id + 1 : null
  return (
    <div className="two-col">
      <div>
        <div className="prose">
          <span className="eyebrow">Lecture summary</span>
          <h2 style={{ marginTop: 12 }}>Why this lecture matters</h2>
          <p>{l.summary}</p>
        </div>

        <h2 style={{ fontSize: 22, margin: '34px 0 16px' }}>Learning objectives</h2>
        <ul className="objectives">
          {l.objectives.map((o, i) => (
            <li key={i}><Icon name="check" size={18} /><span>{o}</span></li>
          ))}
        </ul>

        <h2 style={{ fontSize: 22, margin: '38px 0 10px' }}>Lecture outline</h2>
        <div className="outline">
          {l.outline.map((o, i) => (
            <div className="outline__item" key={i}>
              <div><h4>{o.title}</h4><p>{o.detail}</p></div>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: 22, margin: '38px 0 14px' }}>Key terms</h2>
        <dl className="terms">
          {l.keyTerms.map((t, i) => (
            <div className="term" key={i}><dt>{t.term}</dt><dd>{t.def}</dd></div>
          ))}
        </dl>

        <div className="flex gap wrapf" style={{ marginTop: 38 }}>
          <a className="btn btn--dark" href={`#/lecture/${l.id}/slides`}><Icon name="presentation" size={17} /> View the slides</a>
          <a className="btn btn--primary" href={`#/lecture/${l.id}/quiz`}><Icon name="quiz" size={17} /> Take the quiz</a>
          {next && <a className="btn btn--line" href={`#/lecture/${next}`}>Next: {course.lectures[next - 1].title} <Icon name="arrow" size={16} /></a>}
        </div>
      </div>

      <aside className="sticky">
        <div className="side-card">
          <h4>Lecture details</h4>
          <div className="kv"><span>Code</span><span>{course.code} · L{pad(l.id)}</span></div>
          <div className="kv"><span>Level</span><span>{l.level}</span></div>
          <div className="kv"><span>Duration</span><span>{l.duration}</span></div>
          <div className="kv"><span>Slides</span><span>{l.slides.length}</span></div>
          <div className="kv"><span>Quiz questions</span><span>{l.quiz.length}</span></div>
          <div className="kv"><span>Your best score</span><span>{record ? `${record.best}%` : '—'}</span></div>
          <div className="kv"><span>Attempts</span><span>{record ? record.attempts : 0}</span></div>
          <a className="btn btn--line btn--sm" style={{ width: '100%', marginTop: 16 }} href={`slides/lecture-${l.id}.pptx`} download>
            <Icon name="download" size={15} /> Download PPTX
          </a>
        </div>
        <div className="side-card" style={{ marginTop: 16, background: 'linear-gradient(160deg,#0C1428,#16233F)', border: 0, color: '#fff' }}>
          <h4 style={{ color: 'rgba(255,255,255,.55)' }}>Instructor note</h4>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,.78)', margin: 0 }}>{l.slides[l.slides.length - 1].note}</p>
        </div>
      </aside>
    </div>
  )
}

function SlidesPanel({ lecture, onOpenViewer }) {
  const l = lecture
  return (
    <>
      <div className="flex between center wrapf" style={{ marginBottom: 24, gap: 14 }}>
        <div>
          <span className="eyebrow">Deck</span>
          <h2 style={{ fontSize: 26, marginTop: 10 }}>{l.slides.length} slides · presentable in the browser</h2>
          <p className="muted" style={{ margin: '6px 0 0', fontSize: 14.5 }}>Use ← → to navigate, F for fullscreen, Esc to close. The PPTX is editable.</p>
        </div>
        <div className="flex gap wrapf">
          <button className="btn btn--primary" onClick={() => onOpenViewer(l.id, 0)}><Icon name="play" size={17} /> Start presentation</button>
          <a className="btn btn--line" href={`slides/lecture-${l.id}.pptx`} download><Icon name="download" size={16} /> Download PPTX</a>
        </div>
      </div>
      <div className="grid grid--3">
        {l.slides.map((s, i) => (
          <button key={i} className="card card--pad card--hover" style={{ textAlign: 'left' }} onClick={() => onOpenViewer(l.id, i)}>
            <span className="pill pill--teal" style={{ marginBottom: 12 }}>Slide {pad(i + 1)}</span>
            <h3 style={{ fontSize: 16, lineHeight: 1.35, marginBottom: 6 }}>{s.title}</h3>
            <p className="muted" style={{ fontSize: 13, margin: 0 }}>{s.kicker}</p>
          </button>
        ))}
      </div>
    </>
  )
}

function QuizIntroPanel({ lecture, record, onStartQuiz }) {
  const l = lecture
  return (
    <div className="quiz-shell">
      <div className="card card--pad" style={{ textAlign: 'center', padding: '44px 28px' }}>
        <div className="feature__icon" style={{ margin: '0 auto 18px', width: 56, height: 56 }}><Icon name="quiz" size={26} /></div>
        <span className="eyebrow" style={{ justifyContent: 'center' }}>Lecture {pad(l.id)} assessment</span>
        <h2 style={{ fontSize: 'clamp(22px,3vw,30px)', margin: '12px 0 10px' }}>{l.quiz.length} questions on {l.title}</h2>
        <p className="muted" style={{ maxWidth: 520, margin: '0 auto 26px', fontSize: 15 }}>
          Every question is followed by an explanation. Your answers and score are saved in this browser so you can review your mistakes afterwards.
        </p>
        <div className="flex center gap wrapf" style={{ justifyContent: 'center', marginBottom: 26 }}>
          <span className="pill pill--indigo"><Icon name="clock" size={12} /> No time limit</span>
          <span className="pill pill--teal"><Icon name="check" size={12} /> Instant feedback</span>
          <span className="pill"><Icon name="refresh" size={12} /> Unlimited retakes</span>
        </div>
        <div className="flex center gap wrapf" style={{ justifyContent: 'center' }}>
          <button className="btn btn--primary" onClick={() => onStartQuiz(l.id)}><Icon name="play" size={17} /> Start quiz</button>
          {record && (
            <a className="btn btn--line" href={`#/lecture/${l.id}/results`}>
              <Icon name="trophy" size={16} /> Review last attempt ({record.last.score}%)
            </a>
          )}
        </div>
      </div>
      {record && (
        <div className="card card--pad" style={{ marginTop: 18 }}>
          <div className="flex between center wrapf">
            <div>
              <h4 style={{ fontSize: 15, marginBottom: 4 }}>Your record for this lecture</h4>
              <p className="muted" style={{ fontSize: 13.5, margin: 0 }}>
                Best score {record.best}% · {record.attempts} attempt{record.attempts > 1 ? 's' : ''} · last on {new Date(record.updated).toLocaleDateString()}
              </p>
            </div>
            <a className="btn btn--line btn--sm" href={`#/lecture/${l.id}/results`}>Open review <Icon name="arrow" size={14} /></a>
          </div>
        </div>
      )}
    </div>
  )
}

function ResourcesPanel({ lecture }) {
  const l = lecture
  return (
    <div className="two-col">
      <div>
        <span className="eyebrow">Further reading</span>
        <h2 style={{ fontSize: 24, margin: '10px 0 8px' }}>Articles &amp; papers</h2>
        <p className="muted" style={{ fontSize: 14.5, marginBottom: 20 }}>Primary sources and high-quality references. Read at least one before the next lecture.</p>
        <div className="res-list">
          {l.articles.map((a, i) => (
            <a className="res" key={i} href={a.url} target="_blank" rel="noopener noreferrer">
              <span className="res__icon"><Icon name="file" size={20} /></span>
              <div style={{ flex: 1 }}>
                <h4>{a.title}</h4>
                <p>{a.note}</p>
                <span className="res__src">{a.source}</span>
              </div>
              <Icon name="arrow" size={16} />
            </a>
          ))}
        </div>
      </div>
      <aside>
        <div className="side-card">
          <h4>Watch</h4>
          <div className="res-list">
            {l.videos.map((v, i) => (
              <a className="res" key={i} href={v.url} target="_blank" rel="noopener noreferrer" style={{ padding: 14 }}>
                <span className="res__icon res__icon--red"><Icon name="youtube" size={20} /></span>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: 14 }}>{v.title}</h4>
                  <p style={{ fontSize: 12.8 }}>{v.note}</p>
                  <span className="res__src">{v.source}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="side-card" style={{ marginTop: 16 }}>
          <h4>Materials</h4>
          <a className="btn btn--line btn--sm" style={{ width: '100%', marginBottom: 8 }} href={`slides/lecture-${l.id}.pptx`} download>
            <Icon name="download" size={15} /> Download the deck
          </a>
          <a className="btn btn--line btn--sm" style={{ width: '100%' }} href={`#/lecture/${l.id}/quiz`}>
            <Icon name="quiz" size={15} /> Take the quiz
          </a>
        </div>
      </aside>
    </div>
  )
}

export default function Lecture({ lecture, tab, course, record, onOpenViewer, onStartQuiz }) {
  const l = lecture
  const plainBg = l.image ? undefined : { background: 'radial-gradient(90% 120% at 80% 0%, #1E3054 0%, #0C1428 60%)' }

  return (
    <>
      <section className="lecture-hero" style={plainBg}>
        {l.image && <img className="lecture-hero__img" src={l.image} alt="" />}
        <div className="wrap">
          <div className="lecture-hero__inner">
            <Crumbs items={[
              { label: 'Home', href: '#/' },
              { label: 'Lectures', href: '#/lectures' },
              { label: `Lecture ${pad(l.id)}` }
            ]} />
            <span className="eyebrow" style={{ color: '#2BD9C6' }}>Lecture {pad(l.id)} · {l.level}</span>
            <h1 style={{ marginTop: 12 }}>{l.title}</h1>
            <p>{l.subtitle}</p>
            <div className="lecture-hero__meta">
              <span className="chip"><Icon name="clock" size={14} /> {l.duration}</span>
              <span className="chip"><Icon name="presentation" size={14} /> {l.slides.length} slides</span>
              <span className="chip"><Icon name="quiz" size={14} /> {l.quiz.length} questions</span>
              <span className="chip"><Icon name="book" size={14} /> {l.articles.length + l.videos.length} resources</span>
              {record && <span className="chip" style={{ borderColor: 'rgba(43,217,198,.5)', color: '#2BD9C6' }}><Icon name="trophy" size={14} /> Best {record.best}%</span>}
            </div>
            <Tabs lecture={l} active={tab} />
          </div>
        </div>
      </section>
      <section className="panel">
        <div className="wrap">
          {tab === 'overview' && <OverviewPanel lecture={l} course={course} record={record} />}
          {tab === 'slides' && <SlidesPanel lecture={l} onOpenViewer={onOpenViewer} />}
          {tab === 'quiz' && <QuizIntroPanel lecture={l} record={record} onStartQuiz={onStartQuiz} />}
          {tab === 'resources' && <ResourcesPanel lecture={l} />}
        </div>
      </section>
    </>
  )
}
