import React from 'react'
import ReactDOM from 'react-dom/client'
import { initializeIcons } from '@fluentui/react'
import { HashRouter, Route, Routes } from 'react-router-dom'

import Chat from './pages/chat/Chat'
import Layout from './pages/layout/Layout'
import NoPage from './pages/NoPage'
import ServiceUnavailable from './pages/ServiceUnavailable'
import { AppStateProvider } from './state/AppProvider'

import './index.css'

initializeIcons()

const isServiceUnavailable = true

export default function App() {
  if (isServiceUnavailable) {
    return <ServiceUnavailable />
  }

  return (
    <AppStateProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Chat />} />
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppStateProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
