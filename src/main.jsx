import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Maincontext from './Maincontext/Maincontext.jsx'
import {BrowserRouter} from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Maincontext>
    <App />
</Maincontext>
  </BrowserRouter>


)
