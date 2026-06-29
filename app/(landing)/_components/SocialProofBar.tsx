const stats = [
  { value: '1.000+', label: 'Pasangan', sub: 'dipercaya di Indonesia' },
  { value: '5', label: 'Tema Eksklusif', sub: 'pilihan desain' },
  { value: 'RSVP', label: 'Real-time', sub: 'konfirmasi tamu langsung' },
]

export default function SocialProofBar() {
  return (
    <section className="bg-white border-y border-gray-100 py-4">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-3 px-6 sm:px-10 py-3 sm:py-0"
            >
              <span className="text-2xl font-bold text-green-600">
                {stat.value}
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  {stat.label}
                </p>
                <p className="text-xs text-gray-500">{stat.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
