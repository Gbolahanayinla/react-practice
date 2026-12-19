import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './ColorPicker.css'
import './CounterProgram.css'
import './ToDoList.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
