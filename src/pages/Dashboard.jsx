import React, { useEffect, useState } from 'react';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('bookings')) || [];
    setBookings(stored);
  }, []);

  const handleDelete = (index) => {
    const updated = [...bookings];
    updated.splice(index, 1);
    localStorage.setItem('bookings', JSON.stringify(updated));
    setBookings(updated);
  };

  return (
    <div className="max-w-5xl mx-auto mt-12 p-6 text-white">
      <h2 className="text-3xl font-bold mb-6">Your Bookings</h2>

      {bookings.length === 0 ? (
        <p className="text-gray-300">No bookings found. Go explore some events!</p>
      ) : (
        <div className="grid gap-6">
          {bookings.map((booking, index) => (
            <div
              key={index}
              className="flex bg-white/10 rounded-xl overflow-hidden shadow-md backdrop-blur-md"
            >
              <img
                src={booking.image}
                alt={booking.eventTitle}
                className="w-36 h-36 object-cover"
              />
              <div className="flex flex-col justify-between p-4 flex-grow">
                <div>
                  <h3 className="text-xl font-semibold">{booking.eventTitle}</h3>
                  <p className="text-sm text-gray-300">{booking.date} • {booking.location}</p>
                  <p className="text-sm mt-1">🎟 Tickets: {booking.tickets}</p>
                  <p className="text-xs text-gray-400 mt-2">👤 Booked by: {booking.name}</p>
                </div>
                <div className="text-right">
                  <button
                    onClick={() => handleDelete(index)}
                    className="mt-2 text-sm bg-red-600 hover:bg-red-700 px-4 py-1 rounded-full"
                  >
                    Cancel Booking
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
