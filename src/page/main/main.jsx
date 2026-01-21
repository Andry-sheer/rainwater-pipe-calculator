import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/index.scss';
import MainApp from '../app/MainApp.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MainApp />
  </StrictMode>,
)
