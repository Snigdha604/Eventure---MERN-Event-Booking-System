import React from 'react';
import { useNavigate } from 'react-router-dom';

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/event/${event.id}`)}
      className="relative min-w-[250px] max-w-[250px] rounded-xl overflow-hidden shadow-lg transform transition duration-300 hover:scale-105 hover:-translate-y-1 cursor-pointer group"
    >
      <img
        src={event.image}
        alt={event.title}
        className="w-full h-48 object-cover group-hover:brightness-75 transition duration-300"
      />

      {/* Caption Area */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10" />

      <div className="absolute bottom-4 left-4 right-4 z-20 text-white transition duration-300 group-hover:opacity-0">
        <span className="text-xs bg-blue-600 px-2 py-1 rounded-full uppercase font-semibold tracking-wide">
          {event.category}
        </span>
        <h3 className="mt-2 text-lg font-bold leading-tight">{event.title}</h3>
        <p className="text-sm text-gray-200">{event.date}</p>
      </div>

      {/* Book Now Button */}
      <div className="absolute inset-0 flex items-end justify-center p-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md transition duration-300"
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click from triggering too
            navigate(`/book/${event.id}`); // 👈 This is where you write it
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default EventCard;
