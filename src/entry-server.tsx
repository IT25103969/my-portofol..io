import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './app/App'

/** The page as HTML, used at build time by scripts/prerender.mjs. */
export const render = () =>
  renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
