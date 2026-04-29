'use client';

import React, { useState } from 'react';

const clubs = [
  {
    id: 1,
    title: 'Mosaic Masters',
    description: 'Creative art and craft club',
    icon: '🎨',
  },
  {
    id: 2,
    title: 'Health Heroes',
    description: 'Health and wellness awareness',
    icon: '💚',
  },
  {
    id: 3,
    title: 'Science Club',
    description: 'Explore scientific innovations',
    icon: '🔬',
  },
  {
    id: 4,
    title: 'Literary Club',
    description: 'Reading and creative writing',
    icon: '📚',
  },
];

export default function ClubActivities() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % clubs.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + clubs.length) % clubs.length);
  };

  return (
    <section className="bg-gradient-to-b from-white to-green-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Club Activities
        </h2>

        <div className="relative">
          {/* Carousel */}
          <div className="flex overflow-hidden rounded-lg shadow-lg">
            {clubs.map((club, index) => (
              <div
                key={club.id}
                className={`min-w-full transition-all duration-500 ${
                  index === currentSlide ? 'opacity-100' : 'hidden'
                }`}
              >
                <div className="bg-white p-12 text-center flex flex-col items-center gap-6">
                  <div className="text-7xl">{club.icon}</div>
                  <h3 className="text-3xl font-bold text-slate-900">{club.title}</h3>
                  <p className="text-xl text-slate-600 max-w-md">{club.description}</p>
                  <button className="mt-4 px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-slate-900 rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition z-10"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-slate-900 rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition z-10"
          >
            ›
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {clubs.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-green-600 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
