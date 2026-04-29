'use client';

import React, { useState, useEffect } from 'react';

const stats = [
  { id: 1, label: 'Students', target: 800, icon: '👥' },
  { id: 2, label: 'Teachers', target: 40, icon: '👨‍🏫' },
  { id: 3, label: 'Years of Excellence', target: 20, icon: '⭐' },
];

export default function Stats() {
  const [counts, setCounts] = useState({ 0: 0, 1: 0, 2: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isVisible) {
        setIsVisible(true);
      }
    }, { threshold: 0.5 });

    const section = document.getElementById('stats-section');
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const intervals = stats.map((stat, index) => {
      const increment = stat.target / 50;
      return setInterval(() => {
        setCounts((prev) => ({
          ...prev,
          [index]: Math.min(prev[index] + increment, stat.target),
        }));
      }, 30);
    });

    return () => intervals.forEach(clearInterval);
  }, [isVisible]);

  return (
    <section id="stats-section" className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Our Strength
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.id}
              className="bg-gradient-to-br from-green-100 to-green-50 p-8 rounded-lg text-center border-2 border-green-200 shadow-md"
            >
              <div className="text-6xl mb-4">{stat.icon}</div>
              <h3 className="text-5xl font-bold text-green-600 mb-2">
                {isVisible ? Math.floor(counts[index]) : 0}{stat.label === 'Years of Excellence' ? '' : '+'}
              </h3>
              <p className="text-xl font-semibold text-slate-900">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
