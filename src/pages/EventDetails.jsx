import { Link, useNavigate, useParams } from 'react-router-dom'
import { useEvents } from '../context/EventContext'

function EventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { events, loading, deleteEvent } = useEvents()
  const entry = events.find((e) => e.id === id)

  function removeEntry() {
    deleteEvent(id)
    navigate('/events')
  }

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="loader-spinner" />
      </div>
    )
  }

  if (!entry) {
    return (
      <section className="glass-panel detail-wrapper">
        <h1>Event not found</h1>
        <Link className="btn btn--primary" to="/events">
          ← Back to Events
        </Link>
      </section>
    )
  }

  return (
    <>
      <div className="section-header">
        <div>
          <h1 className="section-heading">Event Details</h1>
        </div>
        <Link className="btn btn--ghost" to="/events">
          ← All Events
        </Link>
      </div>

      <section className="glass-panel detail-wrapper">
        <span className={`tag tag--${entry.category}`}>
          {entry.category}
        </span>
        <h1>{entry.title}</h1>
        <p className="detail-field">
          <strong>Date:</strong> {entry.date}
        </p>
        <p className="detail-field">
          <strong>Time:</strong> {entry.time}
        </p>
        <p className="detail-field">
          <strong>Category:</strong> {entry.category}
        </p>
        <p className="detail-body">{entry.description}</p>
        <button className="btn btn--remove" type="button" onClick={removeEntry}>
          Delete Event
        </button>
      </section>
    </>
  )
}

export default EventDetails
