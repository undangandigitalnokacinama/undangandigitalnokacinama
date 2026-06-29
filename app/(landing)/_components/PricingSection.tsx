import Link from 'next/link'
import { Check } from 'lucide-react'

interface PricingTier {
  name: string
  price: string
  priceNote: string | null
  badge: string | null
  highlight: boolean
  features: string[]
  cta: string
  ctaHref: string
  ctaDisabled: boolean
}

const tiers: PricingTier[] = [
  {
    name: 'Free',
    price: 'Gratis',
    priceNote: 'Selamanya',
    badge: null,
    highlight: false,
    features: [
      '1 undangan aktif',
      'Tema dasar',
      'RSVP & ucapan tamu',
      'Watermark Undangan Digital',
    ],
    cta: 'Mulai Gratis',
    ctaHref: '/auth',
    ctaDisabled: false,
  },
  {
    name: 'Pro',
    price: 'Segera Hadir',
    priceNote: null,
    badge: 'Paling Populer',
    highlight: true,
    features: [
      'Unlimited undangan',
      'Semua 5 tema eksklusif',
      'Musik custom & upload',
      'Lucky Draw interaktif',
      'Tanpa watermark',
    ],
    cta: 'Daftar & Notifikasi',
    ctaHref: '/auth',
    ctaDisabled: true,
  },
  {
    name: 'Business',
    price: 'Custom',
    priceNote: 'Untuk WO & EO',
    badge: null,
    highlight: false,
    features: [
      'Semua fitur Pro',
      'Multi-user & tim',
      'Branding custom',
      'Dedicated support',
    ],
    cta: 'Hubungi Kami',
    ctaHref: 'mailto:mediamediaku06@gmail.com',
    ctaDisabled: false,
  },
]

export default function PricingSection() {
  return (
    <section id="harga" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Pilih Paket yang Tepat
          </h2>
          <p className="text-gray-500 text-lg">
            Mulai gratis, upgrade kapan saja
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-7 flex flex-col ${
                tier.highlight
                  ? 'border-2 border-green-500 shadow-lg shadow-green-100'
                  : 'border border-gray-200'
              }`}
            >
              {tier.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {tier.badge}
                </span>
              )}

              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                  {tier.name}
                </p>
                <p className={`text-3xl font-bold ${tier.highlight ? 'text-green-600' : 'text-gray-900'}`}>
                  {tier.price}
                </p>
                {tier.priceNote && (
                  <p className="text-sm text-gray-400 mt-0.5">{tier.priceNote}</p>
                )}
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {tier.ctaDisabled ? (
                <button
                  disabled
                  title="Segera hadir"
                  className="w-full py-2.5 rounded-full text-sm font-semibold bg-gray-100 text-gray-400 cursor-not-allowed"
                >
                  {tier.cta}
                </button>
              ) : (
                <Link
                  href={tier.ctaHref}
                  className={`block text-center w-full py-2.5 rounded-full text-sm font-semibold transition-colors ${
                    tier.highlight
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tier.cta}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
