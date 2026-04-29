'use client';

import Image from 'next/image';
import { useState } from 'react';

const galleryItems = [
  {
    id: 1,
    type: 'image',
    src: '/banner1.jpg',
    alt: 'Graduation Ceremony',
    title: 'Graduation Ceremony',
  },
  {
    id: 2,
    type: 'image',
    src: '/banner2.jpg',
    alt: 'School Assembly',
    title: 'School Assembly',
  },
  {
    id: 3,
    type: 'image',
    src: '/banner3.jpg',
    alt: 'Scout Program',
    title: 'Scout Program',
  },
  {
    id: 4,
    type: 'video',
    videoId: 'lPRpfuRolsY',
    title: 'Sports Day 2026 - Part 1',
  },
  {
    id: 5,
    type: 'video',
    videoId: 'KKeshkW_hAg',
    title: 'Sports Day 2026 - Part 2',
  },
  {
    id: 6,
    type: 'video',
    videoId: '6jDB-3o7TVk',
    title: 'Sports Day 2026 - Part 3',
  },
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Deccan Matriculation School Gallery
          </h2>
          <p className="text-lg text-slate-600">
            Explore our school moments and events
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              onClick={() => setSelectedItem(item)}
            >
              {item.type === 'image' ? (
                <>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={400}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 font-semibold text-lg transition-opacity duration-300">
                      View Image
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full h-64 bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center group-hover:from-red-600 group-hover:to-red-700 transition-all duration-300">
                    <svg
                      className="w-16 h-16 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 font-semibold text-lg transition-opacity duration-300">
                      Play Video
                    </span>
                  </div>
                </>
              )}

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <h3 className="text-white font-semibold text-sm">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <button
            onClick={() => setSelectedItem(null)}
            className="absolute top-6 right-6 text-white hover:text-gray-300 transition text-3xl"
            aria-label="Close"
          >
            ×
          </button>

          <div
            className="w-full max-w-4xl bg-black rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedItem.type === 'image' ? (
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                width={800}
                height={600}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            ) : (
              <div className="aspect-video w-full bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${selectedItem.videoId}`}
                  frameBorder="0"
                  allowFullScreen
                  title={selectedItem.title}
                />
              </div>
            )}
          </div>

          <p className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white text-sm">
            {selectedItem.title}
          </p>
        </div>
      )}
    </section>
  );
}
