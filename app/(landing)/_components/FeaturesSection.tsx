import { Sparkles, Share2, MessageCircle, Image, Music, Gift } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Feature {
  icon: LucideIcon
  name: string
  description: string
}

const features: Feature[] = [
  {
    icon: Sparkles,
    name: 'Buat dalam Menit',
    description: 'Isi data pasangan, pilih tema, undangan langsung jadi tanpa keahlian desain.',
  },
  {
    icon: Share2,
    name: 'Bagikan ke Tamu',
    description: 'Link unik per undangan, kirim dengan mudah via WhatsApp atau media sosial.',
  },
  {
    icon: MessageCircle,
    name: 'RSVP & Ucapan',
    description: 'Tamu konfirmasi kehadiran dan berikan ucapan secara langsung dan real-time.',
  },
  {
    icon: Image,
    name: 'Galeri Foto',
    description: 'Upload foto kenangan indah bersama pasangan untuk ditampilkan di undangan.',
  },
  {
    icon: Music,
    name: 'Musik Pengiring',
    description: 'Pilih lagu dari library atau upload file musik sendiri sebagai pengiring.',
  },
  {
    icon: Gift,
    name: 'Lucky Draw',
    description: 'Undian berhadiah interaktif dengan animasi roda putar untuk hiburan tamu.',
  },
]

export default function FeaturesSection() {
  return (
    <section id="fitur" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Semua yang Kamu Butuhkan
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Fitur lengkap untuk undangan digital yang tak terlupakan
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.name}
                className="p-6 rounded-2xl border border-gray-100 hover:border-green-100 hover:shadow-sm transition-all"
              >
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={24} className="text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1.5">{feature.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
