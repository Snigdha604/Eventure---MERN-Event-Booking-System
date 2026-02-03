import React from 'react';
import { Link } from 'react-router-dom';
import { Ticket } from 'lucide-react';

const Navbar = ({ onSearch }) => {
  return (
    <header className="bg-[#0F172A] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Left: Logo + Brand Name */}
        <Link
          to="/"
          className="flex items-center gap-2 text-3xl font-extrabold text-white hover:text-purple-400 transition duration-300"
        >
          <Ticket className="text-red-500" size={30} />
          <span>Eventure</span>
        </Link>

        {/* Center: Search Bar */}
        <div className="hidden md:flex items-center w-72">
          <input
            type="text"
            placeholder="Search events..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full px-5 py-2 rounded-full text-sm bg-transparent border border-purple-500 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Right: Login & Sign Up Buttons */}
        <div className="flex gap-3">
          <Link
            to="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition duration-300"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition duration-300"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
