import { useEffect, useState, useSyncExternalStore } from 'react'
import { store } from './store.js'

/* ---------- tiny helpers (ported from app.js) ---------- */
export const pad = (n) => String(n).padStart(2, '0')
export const fmtTime = (s) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0)

export function scoreLabel(score) {
  if (score >= 90) return 'Excellent'
  if (score >= 75) return 'Strong'
  if (score >= 60) return 'Pass'
  return 'Needs review'
}

/* ---------- hash routing ---------- */
function currentParts() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  return raw.split('/').filter(Boolean)
}

export function useRoute() {
  const [parts, setParts] = useState(currentParts)
  useEffect(() => {
    const onHash = () => setParts(currentParts())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return parts
}

export function navigate(path) {
  if (window.location.hash !== `#${path}`) window.location.hash = `#${path}`
}

/* ---------- progress ---------- */
export function useProgress() {
  return useSyncExternalStore(store.subscribe, store.all, store.all)
}

/* ---------- document title ---------- */
export function useTitle(title) {
  useEffect(() => {
    if (title) document.title = title
  }, [title])
}
