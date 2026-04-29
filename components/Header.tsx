import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and School Name */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-14 h-14">
              <Image
                src="/logo.png"
                alt="Deccan School Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-slate-900">Deccan School</h1>
              <p className="text-xs text-slate-600">Aim Attempt Achieve</p>
            </div>
          </Link>

          {/* Navigation Menu */}
          <nav className="flex items-center gap-8">
            <ul className="flex gap-8 items-center">
              <li>
                <Link
                  href="#home"
                  className="text-slate-700 hover:text-green-600 font-medium transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="#gallery"
                  className="text-slate-700 hover:text-green-600 font-medium transition"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <a
                  href="https://forms.gle/a8ejmfyBvRHsQLYWA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 hover:text-green-600 font-medium transition"
                >
                  Admission
                </a>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-slate-700 hover:text-green-600 font-medium transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
