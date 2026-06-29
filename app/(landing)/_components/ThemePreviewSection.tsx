import Link from 'next/link'
import { THEMES } from '@/lib/themes'

const themeDescriptions: Record<string, string> = {
  nature: 'Nuansa alam tropis yang segar dan elegan',
  elegant: 'Keanggunan klasik dengan sentuhan emas',
  modern: 'Tampilan modern yang bersih dan profesional',
  islamic: 'Motif floral islami yang indah dan bermakna',
  minimal: 'Minimalis putih yang timeless dan versatile',
}

export default function ThemePreviewSection() {
  return (
    <section id="tema" className="py-20 bg-amber-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            5 Tema Eksklusif untuk Hari Istimewa Kamu
          </h2>
          <p className="text-gray-500 text-lg">
            Pilih tema yang mencerminkan kepribadian pasangan
          </p>
        </div>

        {/* Horizontal scroll on mobile, 5-col grid on desktop */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0 scrollbar-hide">
          {THEMES.map((theme) => (
            <div
              key={theme.id}
              className="flex-shrink-0 w-52 lg:w-auto snap-start bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              style={{ borderBottom: `4px solid ${theme.primaryColor}` }}
            >
              {/* Color swatch header */}
              <div
                className="h-24 flex items-center justify-center"
                style={{ backgroundColor: theme.primaryColor + '20' }}
              >
                <div
                  className="w-14 h-14 rounded-full shadow-sm"
                  style={{ backgroundColor: theme.primaryColor }}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm mb-1">
                  {theme.name}
                </h3>
                <p className="text-xs text-gray-500 leading-snug">
                  {themeDescriptions[theme.id]}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/auth"
            className="inline-flex items-center gap-2 text-green-600 font-semibold hover:text-green-700 transition-colors"
          >
            Mulai Buat Undangan →
          </Link>
        </div>
      </div>
    </section>
  )
}
