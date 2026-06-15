import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Sidebar from './components/Sidebar'
import { EventProvider } from './context/EventContext'
import ScheduleCalendar from './pages/ScheduleCalendar'
import NewEvent from './pages/NewEvent'
import EventDetails from './pages/EventDetails'
import AllEvents from './pages/AllEvents'

function App() {
  const [lightMode, setLightMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const themeClass = lightMode ? 'chronos-shell light-theme' : 'chronos-shell'

  return (
    <EventProvider>
      <BrowserRouter>
        <div className={themeClass}>
          {/* Mobile overlay */}
          <div
            className={sidebarOpen ? 'sidebar-overlay visible' : 'sidebar-overlay'}
            onClick={() => setSidebarOpen(false)}
          />

          {/* Mobile hamburger */}
          <button
            className="mobile-toggle"
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            {sidebarOpen ? '✕' : '☰'}
          </button>

          <Sidebar
            lightMode={lightMode}
            setLightMode={setLightMode}
            isOpen={sidebarOpen}
            closeSidebar={() => setSidebarOpen(false)}
          />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/calendar" replace />} />
              <Route path="/calendar" element={<ScheduleCalendar />} />
              <Route path="/events" element={<AllEvents />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/create" element={<NewEvent />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </EventProvider>
  )
}

export default App
