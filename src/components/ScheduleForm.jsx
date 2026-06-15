import { useState } from 'react'

const blankEntry = {
  title: '',
  date: '',
  time: '',
  category: 'college',
  description: '',
}

function ScheduleForm({ onSave, prefill }) {
  const [fields, setFields] = useState(prefill || blankEntry)
  const [issues, setIssues] = useState({})

  function updateField(evt) {
    const { name, value } = evt.target
    setFields((prev) => ({ ...prev, [name]: value }))
  }

  function submitForm(evt) {
    evt.preventDefault()

    const found = {}
    if (!fields.title.trim()) found.title = 'Please enter a title.'
    if (!fields.date) found.date = 'Please pick a date.'
    if (!fields.time) found.time = 'Please set a time.'
    if (!fields.category) found.category = 'Please choose a category.'
    if (!fields.description.trim()) found.description = 'Please add a description.'

    setIssues(found)

    if (Object.keys(found).length === 0) {
      onSave(fields)
    }
  }

  return (
    <form className="schedule-form" onSubmit={submitForm}>
      <div className="field-group">
        <label htmlFor="event-title">Title</label>
        <input
          id="event-title"
          name="title"
          type="text"
          placeholder="e.g. Team Meeting"
          value={fields.title}
          onChange={updateField}
        />
        {issues.title && <p className="validation-msg">{issues.title}</p>}
      </div>

      <div className="field-group">
        <label htmlFor="event-date">Date</label>
        <input
          id="event-date"
          name="date"
          type="date"
          value={fields.date}
          onChange={updateField}
        />
        {issues.date && <p className="validation-msg">{issues.date}</p>}
      </div>

      <div className="field-group">
        <label htmlFor="event-time">Time</label>
        <input
          id="event-time"
          name="time"
          type="time"
          value={fields.time}
          onChange={updateField}
        />
        {issues.time && <p className="validation-msg">{issues.time}</p>}
      </div>

      <div className="field-group">
        <label htmlFor="event-category">Category</label>
        <select
          id="event-category"
          name="category"
          value={fields.category}
          onChange={updateField}
        >
          <option value="college">College</option>
          <option value="personal">Personal</option>
          <option value="exam">Exam</option>
        </select>
        {issues.category && <p className="validation-msg">{issues.category}</p>}
      </div>

      <div className="field-group">
        <label htmlFor="event-desc">Description</label>
        <textarea
          id="event-desc"
          name="description"
          placeholder="Describe the event..."
          value={fields.description}
          onChange={updateField}
        />
        {issues.description && (
          <p className="validation-msg">{issues.description}</p>
        )}
      </div>

      <button className="btn btn--primary" type="submit">
        Save Event
      </button>
    </form>
  )
}

export default ScheduleForm
