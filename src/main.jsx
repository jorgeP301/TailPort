import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import About from './pages/About.jsx'
import MoreAbout from './pages/MoreAbout.jsx'
import Projects from './pages/Projects.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <About />
      <MoreAbout />
      <Projects />
  </StrictMode>,
)
