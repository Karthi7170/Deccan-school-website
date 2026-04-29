'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function AdmissionModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show modal on page load with fade-in
    setIsOpen(true);
    setIsVisible(true);

    // Disable page scroll
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      setIsOpen(false);
      document.body.style.overflow = 'unset';
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Dark Semi-transparent Overlay */}
      <div
        className={`fixed inset-0 bg-black z-40 transition-opacity duration-300 ${
          isVisible ? 'opacity-50' : 'opacity-0'
        }`}
        onClick={handleClose}
      />

      {/* Centered Modal Popup */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className={`relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-300 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          {/* Close Button - Emoji ❌ */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 text-3xl hover:scale-110 transition transform"
            aria-label="Close popup"
          >
            ❌
          </button>

          {/* Poster Image - Responsive, No Scroll */}
          <div className="w-full">
            <Image
              src="/admission-poster.jpg"
              alt="Admissions Open 2026-2027"
              width={500}
              height={650}
              className="w-full h-auto"
              priority
              quality={90}
            />
          </div>

          {/* Blinking Text */}
          <div className="bg-white px-6 py-4 text-center">
            <p className="text-lg font-bold text-green-700 animate-blink">
              Admission Open 2026 - 2027
            </p>
          </div>

          {/* Enter Website Button */}
          <div className="px-6 pb-6">
            <button
              onClick={handleClose}
              className="w-full px-8 py-3 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl transition transform hover:scale-105 shadow-lg"
            >
              Enter Website
            </button>
          </div>

          {/* Blinking Animation */}
          <style jsx>{`
            @keyframes blink {
              0%, 49% {
                opacity: 1;
              }
              50%, 100% {
                opacity: 0.5;
              }
            }
            .animate-blink {
              animation: blink 1.5s infinite;
            }
          `}</style>
        </div>
      </div>
    </>
  );
}
