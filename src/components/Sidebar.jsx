import { NavLink } from 'react-router-dom'

function Sidebar({ lightMode, setLightMode, isOpen, closeSidebar }) {
  const sidebarClass = isOpen ? 'sidebar-shell open' : 'sidebar-shell'

  return (
    <aside className={sidebarClass}>
      <NavLink className="sidebar-brand" to="/calendar" onClick={closeSidebar}>
        <span className="sidebar-brand-icon">⚡</span>
        <span className="sidebar-brand-text">Chronos</span>
      </NavLink>

      <nav className="sidebar-nav">
        <NavLink
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
          to="/calendar"
          onClick={closeSidebar}
        >
          <span className="sidebar-link-icon">📅</span>
          Calendar
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
          to="/events"
          onClick={closeSidebar}
        >
          <span className="sidebar-link-icon">📋</span>
          All Events
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
          to="/create"
          onClick={closeSidebar}
        >
          <span className="sidebar-link-icon">✏️</span>
          New Event
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button
          className="theme-switch"
          type="button"
          onClick={() => setLightMode(!lightMode)}
        >
          {lightMode ? '🌙' : '☀️'}
          {lightMode ? 'Dark Mode' : 'Light Mode'}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
