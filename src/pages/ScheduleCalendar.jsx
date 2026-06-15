import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import MonthGrid from '../components/MonthGrid'
import EventTile from '../components/EventTile'
import { useEvents } from '../context/EventContext'

function buildDateKey(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function ScheduleCalendar() {
  const { events, loading } = useEvents()
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth())
  const [year, setYear] = useState(now.getFullYear())
  const [activeDate, setActiveDate] = useState(
    buildDateKey(now.getFullYear(), now.getMonth(), now.getDate()),
  )

  const displayMonth = new Date(year, month).toLocaleString('default', {
    month: 'long',
  })

  const dayEvents = useMemo(
    () => events.filter((e) => e.date === activeDate),
    [events, activeDate],
  )

  function shiftMonth(dir) {
    const next = new Date(year, month + dir, 1)
    setMonth(next.getMonth())
    setYear(next.getFullYear())
    setActiveDate(buildDateKey(next.getFullYear(), next.getMonth(), 1))
  }

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="loader-spinner" />
      </div>
    )
  }

  return (
    <>
      <div className="section-header">
        <div>
          <h1 className="section-heading">Calendar</h1>
          <p className="section-desc">
            Tap on a day to explore events scheduled for that date.
          </p>
        </div>
        <div className="month-navigator">
          <button
            className="btn btn--ghost"
            type="button"
            onClick={() => shiftMonth(-1)}
          >
            ← Prev
          </button>
          <h2 className="month-navigator__label">
            {displayMonth} {year}
          </h2>
          <button
            className="btn btn--ghost"
            type="button"
            onClick={() => shiftMonth(1)}
          >
            Next →
          </button>
        </div>
      </div>

      <MonthGrid
        month={month}
        year={year}
        events={events}
        activeDate={activeDate}
        onPickDate={setActiveDate}
      />

      <section className="date-events-section">
        <div className="date-events-bar">
          <h2>Events on {activeDate}</h2>
          <Link className="btn btn--primary" to={`/create?date=${activeDate}`}>
            + Add Event
          </Link>
        </div>
        {dayEvents.length > 0 ? (
          <div className="event-feed">
            {dayEvents.map((e) => (
              <EventTile event={e} key={e.id} />
            ))}
          </div>
        ) : (
          <p className="placeholder-msg">No events scheduled for this day</p>
        )}
      </section>
    </>
  )
}

export default ScheduleCalendar
