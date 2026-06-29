import Link from 'next/link'
import { ChevronDown } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient (replace bg div with <Image> once hero-bg.jpg is added to /public/landing/) */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-gray-900 to-slate-900" />
      {/* Subtle overlay pattern */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto pt-16">
        <p className="text-green-400 text-sm font-medium tracking-widest uppercase mb-5">
          Platform Undangan Digital Indonesia
        </p>
        <h1 className="mb-8">
          <span className="block text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-2">
            Undangan Pernikahan Digital yang
          </span>
          <span className="block font-dancing text-5xl sm:text-6xl lg:text-7xl text-green-400 leading-tight">
            Elegan & Berkesan
          </span>
        </h1>
        <p className="text-white/80 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Buat undangan digital cantik dalam hitungan menit. Bagikan ke semua
          tamu dengan mudah.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/auth"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold text-base transition-colors"
          >
            Buat Undangan Gratis
          </Link>
          <a
            href="#tema"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/60 text-white hover:bg-white/10 font-semibold text-base transition-colors"
          >
            Lihat Tema
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#fitur"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white/80 transition-colors animate-bounce"
        aria-label="Scroll ke bawah"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  )
}
