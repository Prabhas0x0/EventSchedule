import { useNavigate, useSearchParams } from 'react-router-dom'
import ScheduleForm from '../components/ScheduleForm'
import { useEvents } from '../context/EventContext'

function NewEvent() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { addEvent } = useEvents()
  const presetDate = params.get('date') || ''

  const prefill = {
    title: '',
    date: presetDate,
    time: '',
    category: 'college',
    description: '',
  }

  function handleSave(data) {
    addEvent(data)
    navigate('/events')
  }

  return (
    <>
      <div className="section-header">
        <div>
          <h1 className="section-heading">New Event</h1>
          <p className="section-desc">Fill in the details below and hit save.</p>
        </div>
      </div>

      <section className="glass-panel form-wrapper">
        <ScheduleForm onSave={handleSave} prefill={prefill} />
      </section>
    </>
  )
}

export default NewEvent
