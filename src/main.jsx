import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { applyTheme } from './theme.js'

applyTheme(document.documentElement.dataset.theme || 'claro')
hydrateRoot(document.getElementById('root'), <StrictMode><App /></StrictMode>)
