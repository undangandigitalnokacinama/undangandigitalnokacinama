import Link from 'next/link'

export default function LandingFooter() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          {/* Brand */}
          <div>
            <p className="font-bold text-white text-lg">Undangan Digital</p>
            <p className="text-sm mt-1">Platform undangan digital Indonesia</p>
          </div>

          {/* Nav links */}
          <nav className="flex items-center gap-6">
            <a href="#fitur" className="text-sm hover:text-white transition-colors">
              Fitur
            </a>
            <a href="#tema" className="text-sm hover:text-white transition-colors">
              Tema
            </a>
            <a href="#harga" className="text-sm hover:text-white transition-colors">
              Harga
            </a>
            <Link href="/auth" className="text-sm hover:text-white transition-colors">
              Masuk
            </Link>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © 2026 Undangan Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
