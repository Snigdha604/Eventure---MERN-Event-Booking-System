import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import HeroSlider from '../components/HeroSlider';
import EventCard from '../components/Eventcard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const categories = ['All', 'Music', 'Comedy', 'Movies', 'Festival'];

const Home = () => {
  const [events, setEvents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const scrollContainerRef = useRef();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/events');
        setEvents(res.data);
      } catch (err) {
        console.error('Error fetching events:', err);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents =
    selectedCategory === 'All'
      ? events
      : events.filter((event) => event.category === selectedCategory);

  const scrollLeft = () => {
    scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Category Filter */}
      <div className="flex gap-4 overflow-x-auto px-4 mt-2 mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-full border transition duration-300 ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white'
                : 'text-white border-white hover:bg-white hover:text-black'
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Event Cards with Scroll Buttons */}
      <div className="relative px-4">
        {/* Scroll Buttons */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-30 bg-white/80 hover:bg-white p-2 rounded-full shadow"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-30 bg-white/80 hover:bg-white p-2 rounded-full shadow"
        >
          <ChevronRight />
        </button>

        {/* Scrollable Event Cards */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
        >
          {filteredEvents.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
