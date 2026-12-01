import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// order matters: tokens, then base, then the drawn art, then sections
import './styles/tokens.css'
import './styles/base.css'
import './styles/art.css'
import './styles/chrome.css'
import './styles/sections.css'
import './styles/scroll-story.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
