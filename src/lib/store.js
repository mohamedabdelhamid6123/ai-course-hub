/* Progress storage — same key and same shape as the original vanilla app,
   so any results already saved in a visitor's browser keep working. */
export const STORE_KEY = 'ai201.progress.v1'

const listeners = new Set()

function read() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {}
  } catch (e) {
    return {}
  }
}

let cache = read()

export const store = {
  all() {
    return cache
  },
  get(id) {
    return cache[id] || null
  },
  save(id, attempt) {
    const prev = cache[id] || { attempts: 0, best: 0 }
    cache = {
      ...cache,
      [id]: {
        attempts: prev.attempts + 1,
        best: Math.max(prev.best || 0, attempt.score),
        last: attempt,
        updated: Date.now()
      }
    }
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(cache))
    } catch (e) { /* storage full or blocked */ }
    emit()
  },
  reset() {
    cache = {}
    try {
      localStorage.removeItem(STORE_KEY)
    } catch (e) { /* ignore */ }
    emit()
  },
  subscribe(fn) {
    listeners.add(fn)
    return () => listeners.delete(fn)
  }
}

function emit() {
  listeners.forEach((fn) => fn())
}

/* Re-read when another tab changes the record. */
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORE_KEY) {
      cache = read()
      emit()
    }
  })
}
