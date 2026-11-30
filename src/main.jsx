import React from 'react'
import { createRoot } from 'react-dom/client'

/* Reuse the existing design system and content files unchanged. */
import '../assets/css/styles.css'
import '../assets/js/diagrams.js'
import '../assets/js/data.js'
import '../assets/js/data2.js'
import '../assets/js/data3.js'
import '../assets/js/data4.js'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
