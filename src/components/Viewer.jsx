import React, { useEffect, useRef } from 'react'
import { pad } from '../lib/hooks.js'

function IconBtn({ title, onClick, children, href, download }) {
  if (href) {
    return <a className="icon-btn" href={href} download={download} title={title}>{children}</a>
  }
  return <button className="icon-btn" onClick={onClick} title={title} aria-label={title}>{children}</button>
}

export default function Viewer({ lecture, index, onClose, onMove, onGoto }) {
  const l = lecture
  const slide = l.slides[index]
  const stageRef = useRef(null)
  const boxRef = useRef(null)
  const total = l.slides.length

  const diagram = slide.diagram && window.DIAGRAMS && window.DIAGRAMS[slide.diagram]
    ? window.DIAGRAMS[slide.diagram]()
    : null

  /* lock body scroll while open */
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  /* keyboard navigation */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); onMove(1) }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); onMove(-1) }
      else if (e.key === 'Escape') onClose()
      else if (e.key.toLowerCase() === 'f') toggleFull()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onMove, onClose])

  const toggleFull = () => {
    const el = boxRef.current
    if (!document.fullscreenElement) {
      if (el && el.requestFullscreen) el.requestFullscreen()
    } else if (document.exitFullscreen) {
      document.exitFullscreen()
    }
  }

  return (
    <div className="viewer is-open" ref={boxRef} role="dialog" aria-modal="true" aria-label="Slide viewer"
      onClick={(e) => { if (e.target === boxRef.current) onClose() }}>
      <div className="viewer__top">
        <span className="viewer__title">L{pad(l.id)} · {l.title}</span>
        <span className="viewer__count">{index + 1} / {total}</span>
        <IconBtn href={`slides/lecture-${l.id}.pptx`} download title="Download deck (PPTX)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>
        </IconBtn>
        <IconBtn onClick={toggleFull} title="Fullscreen">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
        </IconBtn>
        <IconBtn onClick={onClose} title="Close (Esc)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </IconBtn>
      </div>

      <div className="viewer__stage" ref={stageRef}>
        <div className="slide">
          <div className="slide__kicker">{slide.kicker}</div>
          <h3>{slide.title}</h3>
          <div className={`slide__body ${diagram ? '' : 'slide__body--full'}`}>
            <ul>{slide.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
            {diagram && <div className="slide__figure" dangerouslySetInnerHTML={{ __html: diagram }} />}
          </div>
          {slide.note && <div className="slide__note">{slide.note}</div>}
        </div>
      </div>

      <div className="viewer__nav">
        <IconBtn onClick={() => onMove(-1)} title="Previous">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 5l-7 7 7 7" /></svg>
        </IconBtn>
        <div className="viewer__bar"><i style={{ width: `${((index + 1) / total) * 100}%` }} /></div>
        <IconBtn onClick={() => onMove(1)} title="Next">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 5l7 7-7 7" /></svg>
        </IconBtn>
      </div>

      <div className="thumbs">
        {l.slides.map((s, i) => (
          <button key={i} className={i === index ? 'is-active' : ''} title={s.title} onClick={() => onGoto(i)}>
            {pad(i + 1)} · {s.title}
          </button>
        ))}
      </div>
    </div>
  )
}
