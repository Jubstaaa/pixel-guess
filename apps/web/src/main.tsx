import './global.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './app'
import { initGlitchtip } from './glitchtip'

initGlitchtip(import.meta.env.VITE_GLITCHTIP_DSN)

const root = document.getElementById('root')
if (!root) throw new Error('Root element not found')

createRoot(root).render(
    <StrictMode>
        <App />
    </StrictMode>
)
