import Image from 'next/image';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-white border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* School Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <Image
                  src="/logo.png"
                  alt="Deccan School Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Deccan Matriculation School</h3>
                <p className="text-green-400 font-semibold">Aim Attempt Achieve</p>
              </div>
            </div>

            <div className="space-y-4 text-gray-300">
              <div>
                <p className="font-semibold text-white">Total Students</p>
                <p className="text-lg">800+ Students</p>
              </div>
              <div>
                <p className="font-semibold text-white">Est. Since</p>
                <p className="text-lg">2006</p>
              </div>
              <div>
                <p className="font-semibold text-white">Location</p>
                <p className="text-lg">Ponnai, Vellore District, Tamil Nadu</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-white">Contact</p>
              <p className="text-gray-300">
                <a href="tel:+914172257670" className="hover:text-green-400 transition">
                  +91 9786 479 483
                </a>
              </p>
              <p className="text-gray-300">
                <a href="mailto:deccanmatric@gmail.com" className="hover:text-green-400 transition">
                  deccanmatric@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Google Map */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">School Location</h3>
            <div className="w-full h-80 rounded-lg overflow-hidden shadow-md border border-slate-700">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.154321876543!2d76.1234567!3d11.5678901!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9e91abc12345d%3A0x123456789abcdef!2sDeccan%20Matriculation%20School!5e0!3m2!1sen!2sin!4v1234567890123"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2026 Deccan Matriculation School. All rights reserved.</p>
          <p className="text-sm mt-2 text-green-400">Aim Attempt Achieve</p>
        </div>
      </div>
    </footer>
  );
}
