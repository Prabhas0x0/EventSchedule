import { useNavigate } from 'react-router-dom'

const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function buildDateKey(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function MonthGrid({ month, year, events, activeDate, onPickDate }) {
  const navigate = useNavigate()
  const startOffset = new Date(year, month, 1).getDay()
  const totalDays = new Date(year, month + 1, 0).getDate()

  const slots = []
  for (let i = 0; i < startOffset; i++) slots.push(null)
  for (let d = 1; d <= totalDays; d++) slots.push(d)

  function hasScheduled(day) {
    const key = buildDateKey(year, month, day)
    return events.some((e) => e.date === key)
  }

  function pickDay(day) {
    const key = buildDateKey(year, month, day)
    const matching = events.filter((e) => e.date === key)

    if (matching.length === 1) {
      navigate(`/events/${matching[0].id}`)
      return
    }

    onPickDate(key)
  }

  return (
    <section className="glass-panel cal-container">
      <div className="cal-weekdays">
        {dayLabels.map((label) => (
          <div key={label}>{label}</div>
        ))}
      </div>

      <div className="cal-grid">
        {slots.map((day, idx) =>
          day ? (
            <button
              className={
                activeDate === buildDateKey(year, month, day)
                  ? 'cal-cell cal-cell--active'
                  : 'cal-cell'
              }
              key={`${year}-${month}-${day}`}
              type="button"
              onClick={() => pickDay(day)}
            >
              <span className="cal-num">{day}</span>
              {hasScheduled(day) && <span className="cal-indicator" />}
            </button>
          ) : (
            <div className="cal-cell cal-cell--blank" key={`gap-${idx}`} />
          ),
        )}
      </div>
    </section>
  )
}

export default MonthGrid
