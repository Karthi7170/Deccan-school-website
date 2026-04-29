import React from 'react';

const activities = [
  { id: 1, title: 'Music', icon: '🎵' },
  { id: 2, title: 'Singing', icon: '🎤' },
  { id: 3, title: 'Bulbuls', icon: '🐦' },
  { id: 4, title: 'Dance', icon: '💃' },
  { id: 5, title: 'Dramatics', icon: '🎭' },
  { id: 6, title: 'Guides', icon: '🧭' },
  { id: 7, title: 'Sports', icon: '⚽' },
];

export default function CoScholastics() {
  return (
    <section className="bg-gradient-to-b from-green-50 to-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Co-Scholastic Activities
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {activities.map((activity) => (
            <div
              key={activity.id}
              className="bg-white rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-md hover:shadow-xl hover:scale-110 transition-all duration-300 border-2 border-green-200"
            >
              <div className="text-5xl mb-2">{activity.icon}</div>
              <p className="font-bold text-slate-900 text-center text-sm">
                {activity.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
