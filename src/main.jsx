import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// Source Serif 4 (OFL), servie par le site lui-même : alphabet latin, 400, 400 italique et 600 (charte.md).
import '@fontsource/source-serif-4/latin-400.css'
import '@fontsource/source-serif-4/latin-400-italic.css'
import '@fontsource/source-serif-4/latin-600.css'
import './index.css'

const racine = document.getElementById('root')
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// Page pré-rendue (HM-17) : React reprend le HTML en place. Sinon (npm run dev, adresse inconnue), il part de zéro.
if (racine.hasChildNodes()) ReactDOM.hydrateRoot(racine, app)
else ReactDOM.createRoot(racine).render(app)
