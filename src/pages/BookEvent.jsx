import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsData } from '../data/events';

const BookEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = eventsData.find((e) => e.id === id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    tickets: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBooking = {
      ...formData,
      eventId: event.id,
      eventTitle: event.title,
      date: event.date,
      location: event.location,
      image: event.image,
    };

    const existingBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    localStorage.setItem('bookings', JSON.stringify([...existingBookings, newBooking]));

    alert(`🎉 Booking confirmed for ${formData.name} (${formData.tickets} tickets)!`);
    navigate('/dashboard');
  };

  if (!event) return <div className="text-center py-10 text-white">Event not found</div>;

  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white/10 p-6 rounded-xl shadow-md text-white">
      <h2 className="text-2xl font-bold mb-4">{event.title}</h2>
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-64 object-cover rounded-lg mb-4"
      />
      <p className="text-sm mb-2">📍 {event.location} | 📅 {event.date}</p>
      <p className="text-gray-300 mb-6">{event.description}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Number of Tickets</label>
          <input
            type="number"
            name="tickets"
            min="1"
            required
            value={formData.tickets}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-white/20 text-white placeholder-gray-300 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded-full font-semibold transition"
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookEvent;
