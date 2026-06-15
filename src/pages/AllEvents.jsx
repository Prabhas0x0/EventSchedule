import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import EventTile from '../components/EventTile'
import { useEvents } from '../context/EventContext'

function AllEvents() {
  const { events, loading } = useEvents()
  const [filter, setFilter] = useState('all')

  const visible = useMemo(() => {
    if (filter === 'all') return events
    return events.filter((e) => e.category === filter)
  }, [filter, events])

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="loader-spinner" />
      </div>
    )
  }

  return (
    <>
      <div className="toolbar-strip">
        <div>
          <h1 className="section-heading">All Events</h1>
          <p className="section-desc">Browse and manage your scheduled events.</p>
        </div>
        <div className="toolbar-actions">
          <div className="filter-group">
            <label htmlFor="cat-filter">Filter</label>
            <select
              id="cat-filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="college">College</option>
              <option value="personal">Personal</option>
              <option value="exam">Exam</option>
            </select>
          </div>
          <Link className="btn btn--primary" to="/create">
            + New Event
          </Link>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="event-feed">
          {visible.map((e) => (
            <EventTile event={e} key={e.id} />
          ))}
        </div>
      ) : (
        <p className="placeholder-msg">No events to display</p>
      )}
    </>
  )
}

export default AllEvents
