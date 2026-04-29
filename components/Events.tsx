import React from 'react';

const events = [
  {
    id: 1,
    title: 'Sports Day 2026 - Part 1',
    videoId: 'lPRpfuRolsY',
  },
  {
    id: 2,
    title: 'Sports Day 2026 - Part 2',
    videoId: 'KKeshkW_hAg',
  },
  {
    id: 3,
    title: 'Sports Day 2026 - Part 3',
    videoId: '6jDB-3o7TVk',
  },
];

export default function Events() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
          Sports Day 2026
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition group cursor-pointer"
            >
              <div className="relative w-full h-64 bg-black">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${event.videoId}`}
                  title={event.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6 bg-gradient-to-b from-white to-green-50">
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-green-600 transition">
                  {event.title}
                </h3>
                <p className="text-slate-600 mt-2">Relive the exciting moments from our Sports Day 2026</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
