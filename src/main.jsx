import React from 'react'
import ReactDOM from 'react-dom/client'
import Root from './App.jsx'
import './index.css' // This line loads all of your Tailwind styles.

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)