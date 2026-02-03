import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Static images
import banner2 from '../assets/banner2.jpg';
import banner3 from '../assets/banner3.jpg';

// Videos
import theatreVideo from '../assets/theatre.mp4';
import concertVideo from '../assets/concert.mp4';
import funfairVideo from '../assets/funfair.mp4';

const banners = [
  {
    type: 'video',
    src: theatreVideo,
    title: 'Theatre at Fox',
    subtitle: 'An iconic evening awaits you',
  },
  {
    type: 'image',
    src: banner2,
    title: 'Movie Marathon',
    subtitle: 'Movie Marathon',
  },
  {
    type: 'image',
    src: banner3,
    title: 'Comedy Night',
    subtitle: 'Laugh out loud with top comedians',
  },
  {
    type: 'video',
    src: concertVideo,
    title: 'Live Concert Night',
    subtitle: 'Experience the thrill of music live',
  },
  {
    type: 'video',
    src: funfairVideo,
    title: 'Fun Fair Fest',
    subtitle: 'Games, food, rides and more!',
  },
];

const HeroSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full h-[250px] md:h-[400px] overflow-hidden mb-6 relative z-10 rounded-xl shadow-lg transition-all duration-500 ease-in-out">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="h-full"
      >
        {banners.map((banner, idx) => (
          <SwiperSlide key={idx}>
            <div className="relative w-full h-full">
              {banner.type === 'video' ? (
                // Only load and play the current video
                idx === activeIndex ? (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    loading="lazy"
                    className="w-full h-full object-cover pointer-events-none"
                  >
                    <source src={banner.src} type="video/mp4" />
                  </video>
                ) : (
                  // Placeholder to avoid layout shift
                  <div className="w-full h-full bg-black"></div>
                )
              ) : (
                <img
                  src={banner.src}
                  alt={`banner-${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}

              {/* Caption overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                <div className="bg-black/60 px-4 py-2 rounded">
                  <h2 className="text-xl md:text-3xl font-bold text-white drop-shadow-lg">
                    {banner.title}
                  </h2>
                  <p className="text-white text-xs md:text-base">
                    {banner.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;
