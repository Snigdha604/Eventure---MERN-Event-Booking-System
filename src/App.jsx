import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/Adminpanel';
import EventDetails from './pages/Eventdetails';
import BookEvent from './pages/BookEvent';

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-r from-black via-[#0F172A] to-[#1A1A40] bg-[length:400%_400%] animate-gradient-x text-white">
      <Navbar onSearch={(value) => setSearchQuery(value)} />

      <main className="flex-1 p-4">
        <Routes>
          <Route path="/" element={<Home searchQuery={searchQuery} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/book/:id" element={<BookEvent />} />
        </Routes>

      </main>
      {/* 🌟 Call to Action Section */}
<section className="bg-gradient-to-r from-purple-900 via-indigo-800 to-blue-900 p-6 rounded-xl shadow-2xl mx-4 mt-10 mb-6 text-center animate-fade-in">
  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-2 drop-shadow-lg">
    Eventure: Where Every Event Becomes an Adventure 🎉
  </h2>
  <p className="text-lg md:text-xl text-gray-200 mb-4">
    Don't miss out on the biggest shows, concerts & festivals. Grab your tickets now!
  </p>
  <button
    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded-full text-lg shadow-lg transition-all duration-300 hover:scale-105"
  >
    Book Tickets Now
  </button>
</section>

      <Footer />
    </div>
  );
};

export default App;
