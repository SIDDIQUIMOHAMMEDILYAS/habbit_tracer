import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'
import { Workbox } from 'workbox-window'

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const wb = new Workbox('/sw.js')
    wb.addEventListener('waiting', () => {
      if (confirm('Update available. Reload now?')) wb.messageSW({type: 'SKIP_WAITING'})
    })
    wb.register()
  })
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
