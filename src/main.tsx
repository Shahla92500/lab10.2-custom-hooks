import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import DebounceSearchDemo from './component/DebounceSearchDemo.tsx'
import { PaginationDemo } from './component/PaginationDemo.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <DebounceSearchDemo />;
    <PaginationDemo/>
  </StrictMode>,
)
