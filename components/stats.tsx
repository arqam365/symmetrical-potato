"use client"

export function Stats() {
  const stats = [
    {
      label: "Active Gamers",
      value: "500+",
      description: "Daily active members",
    },
    {
      label: "Gaming PCs",
      value: "50+",
      description: "High-end gaming systems",
    },
    {
      label: "Tournaments Hosted",
      value: "200+",
      description: "Annual esports events",
    },
    {
      label: "Years of Excellence",
      value: "10+",
      description: "Industry experience",
    },
  ]

  return (
    <section className="py-20 bg-white border-t border-b border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-black text-center mb-4">By The Numbers</h2>
          <p className="text-center text-gray-700 text-lg max-w-2xl mx-auto">
            Rivals Gaming Cafe delivers proven results with industry-leading infrastructure and community engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl sm:text-6xl font-bold text-black mb-2">{stat.value}</div>
              <h3 className="text-lg font-semibold text-black mb-2">{stat.label}</h3>
              <p className="text-sm text-gray-600">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
