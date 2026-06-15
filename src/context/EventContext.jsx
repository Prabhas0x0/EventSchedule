/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

const EventContext = createContext()

export function EventProvider({ children }) {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setEvents([])
      setLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  function addEvent(event) {
    const newEvent = {
      ...event,
      id: Date.now().toString(),
    }

    setEvents((currentEvents) => [...currentEvents, newEvent])
  }

  function deleteEvent(id) {
    setEvents((currentEvents) => currentEvents.filter((event) => event.id !== id))
  }

  return (
    <EventContext.Provider value={{ events, loading, addEvent, deleteEvent }}>
      {children}
    </EventContext.Provider>
  )
}

export function useEvents() {
  return useContext(EventContext)
}
