import React from 'react';

const facilities = [
  { id: 1, title: 'Students', icon: '👥', count: '800+' },
  { id: 2, title: 'Sports', icon: '⚽', description: 'Multiple sports programs' },
  { id: 3, title: 'Co-Scholastics', icon: '🎭', description: 'Diverse activities' },
  { id: 4, title: 'Bus Transport', icon: '🚌', description: 'Safe transportation' },
  { id: 5, title: 'Awards Won', icon: '🏆', count: '50+' },
  { id: 6, title: 'Extra-Curricular', icon: '🎪', description: 'Rich programs' },
  { id: 7, title: 'Faculties', icon: '👨‍🏫', count: '40+' },
  { id: 8, title: 'Lab Facilities', icon: '🔬', description: 'Modern labs' },
];

export default function Facilities() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Our Facilities
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility) => (
            <div
              key={facility.id}
              className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg border border-green-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="text-5xl mb-3">{facility.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {facility.title}
              </h3>
              {facility.count && (
                <p className="text-2xl font-bold text-green-600">{facility.count}</p>
              )}
              {facility.description && (
                <p className="text-slate-600 text-sm">{facility.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
