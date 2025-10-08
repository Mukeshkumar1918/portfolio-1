import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Content from './Content.jsx'
import './index.css'
import Header from './Header.jsx'
import 'bootstrap-icons/font/bootstrap-icons.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    <Content/>
  </StrictMode>,
)
