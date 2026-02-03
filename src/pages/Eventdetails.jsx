import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsData } from '../data/events';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = eventsData.find((e) => e.id === id);

  if (!event) {
    return <div className="p-4 text-red-500">Event not found.</div>;
  }

  const handleBooking = () => {
    navigate(`/book/${event.id}`);
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* Event Image */}
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-64 object-cover rounded-xl shadow-lg mb-6"
      />

      {/* Event Info */}
      <h1 className="text-3xl font-bold text-gray-900 mb-2">{event.title}</h1>
      <p className="text-gray-600 mb-1"><strong>Date:</strong> {event.date}</p>
      <p className="text-gray-600 mb-4"><strong>Location:</strong> {event.location}</p>
      <p className="text-gray-700 mb-6">{event.description}</p>

      {/* Book Now Button */}
      <button
        onClick={handleBooking}
        className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition duration-300"
      >
        Book Now
      </button>
    </div>
  );
};

export default EventDetail;
