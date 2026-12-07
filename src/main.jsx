import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import 'bootstrap/dist/css/bootstrap.min.css';
import ToDoMainPage from './to-do-app/ToDoMainPage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToDoMainPage />
  </StrictMode>,
)
