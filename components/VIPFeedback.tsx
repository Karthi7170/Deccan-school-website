'use client';

import React, { useState, useEffect } from 'react';

const feedback = [
  {
    id: 1,
    name: 'Dr. Radhakrishnan',
    role: 'Education Minister',
    feedback: 'Deccan School is an exemplary institution with outstanding academic excellence and character building.',
    image: '👨‍💼',
  },
  {
    id: 2,
    name: 'Ms. Priya Sharma',
    role: 'Award Winner',
    feedback: 'The school provided me with incredible opportunities to grow and achieve my dreams.',
    image: '👩‍🎓',
  },
  {
    id: 3,
    name: 'Mr. Arvind Kumar',
    role: 'Parent',
    feedback: 'Best school for holistic development. Highly recommended for all parents.',
    image: '👨‍💼',
  },
];

export default function VIPFeedback() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % feedback.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          VIP Visitors Feedback
        </h2>

        <div className="relative">
          {/* Feedback Carousel */}
          <div className="bg-white rounded-lg shadow-xl p-12 border-l-4 border-green-600 min-h-80">
            {feedback.map((item, index) => (
              <div
                key={item.id}
                className={`transition-opacity duration-1000 ${
                  index === currentSlide ? 'opacity-100' : 'hidden'
                }`}
              >
                <div className="text-6xl mb-6">{item.image}</div>
                <p className="text-2xl text-slate-700 italic mb-6 leading-relaxed">
                  "{item.feedback}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <h3 className="text-2xl font-bold text-slate-900">{item.name}</h3>
                  <p className="text-green-600 font-semibold">{item.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {feedback.map((_, index) => (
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
