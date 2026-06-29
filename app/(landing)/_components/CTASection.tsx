import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="py-24 bg-gradient-to-br from-green-600 to-green-800 text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
          Mulai Buat Undangan Digital Kamu Sekarang
        </h2>
        <p className="text-white/80 text-lg mb-10">
          Gratis selamanya. Tidak butuh kartu kredit.
        </p>
        <Link
          href="/auth"
          className="inline-block px-10 py-4 rounded-full bg-white text-green-700 font-bold text-base hover:bg-green-50 transition-colors shadow-lg"
        >
          Daftar Gratis Sekarang
        </Link>
      </div>
    </section>
  )
}
