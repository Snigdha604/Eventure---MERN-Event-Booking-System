import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/Authcontext'
import axios from 'axios'

const Adminpanel = () => {
  const { user } = useAuth()
  const [events, setEvents] = useState([])
  const [newEvent, setNewEvent] = useState({ title: '', description: '', date: '' })

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // Simulated data for now
        const fakeEvents = [
          {
            _id: '1',
            title: 'Startup Meetup',
            description: 'A meetup for startup founders',
            date: new Date().toISOString(),
          },
          {
            _id: '2',
            title: 'Tech Fair',
            description: 'Showcase of latest technologies',
            date: new Date().toISOString(),
          },
        ]
        setEvents(fakeEvents)

        // In real backend:
        // const res = await axios.get('/api/events')
        // setEvents(res.data)
      } catch (err) {
        console.error('Error fetching events:', err)
      }
    }

    fetchEvents()
  }, [])

  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      // Simulate new event creation
      const eventWithId = { ...newEvent, _id: Date.now().toString() }
      setEvents([...events, eventWithId])
      setNewEvent({ title: '', description: '', date: '' })

      // In real backend:
      // const res = await axios.post('/api/events', newEvent)
      // setEvents([...events, res.data])
    } catch (err) {
      console.error('Error creating event:', err)
    }
  }

  if (!user?.isAdmin) {
    return <p className="text-center text-red-600">Access denied. Admins only.</p>
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel</h2>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-xl mx-auto mb-8">
        <h3 className="text-lg font-semibold mb-4">Create New Event</h3>
        <input
          name="title"
          placeholder="Title"
          value={newEvent.title}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={newEvent.description}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
          required
        />
        <input
          type="date"
          name="date"
          value={newEvent.date}
          onChange={handleChange}
          className="border p-2 w-full mb-3"
          required
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
          Create Event
        </button>
      </form>

      <div className="grid gap-4">
        {events.map((event) => (
          <div key={event._id} className="border p-4 rounded shadow">
            <h3 className="font-bold text-lg">{event.title}</h3>
            <p>{event.description}</p>
            <p className="text-sm text-gray-600">Date: {new Date(event.date).toDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Adminpanel
