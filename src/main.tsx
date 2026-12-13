import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { getPage } from './routes.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    {getPage(window.location.pathname)}
  </StrictMode>
)

// Production HTML is prerendered; the dev server starts with an empty root.
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
