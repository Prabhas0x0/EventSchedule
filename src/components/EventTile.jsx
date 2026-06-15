import { Link } from 'react-router-dom'

function EventTile({ event }) {
  return (
    <Link className="event-tile" to={`/events/${event.id}`}>
      <div className="glass-panel glass-panel--accent">
        <div className="event-tile__header">
          <div>
            <h3 className="event-tile__title">{event.title}</h3>
            <p className="event-tile__info">
              {event.date} · {event.time}
            </p>
          </div>
          <span className={`tag tag--${event.category}`}>
            {event.category}
          </span>
        </div>
      </div>
    </Link>
  )
}

export default EventTile
