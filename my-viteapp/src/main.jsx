import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Naps from './Nap.jsx';

createRoot(document.getElementById('root')).
render(
  <StrictMode>
    <><App />
    <Naps />
    </>
    
  </StrictMode>,
)
