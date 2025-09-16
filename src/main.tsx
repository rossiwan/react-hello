import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Grade from './components/grade.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/*<App />*/}
    {<Grade />}
  </StrictMode>,
)
