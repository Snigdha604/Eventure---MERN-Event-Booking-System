import React, { useState } from 'react'

const Bookingform = ({ onSubmit }) => {
  const [seats, setSeats] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(seats)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <label className="block mb-2">Number of Tickets:</label>
      <input
        type="number"
        min="1"
        value={seats}
        onChange={(e) => setSeats(e.target.value)}
        className="border p-2 rounded w-full"
        required
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded mt-3">
        Book Now
      </button>
    </form>
  )
}

export default Bookingform
