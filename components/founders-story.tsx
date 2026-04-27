"use client"

export function FoundersStory() {
  return (
    <section className="py-20 px-4 bg-white border-t-2 border-b-2 border-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">Our Story</h2>
          <div className="w-24 h-1 bg-black mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-black mb-6">Sachin & Klara</h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              What started as a shared passion became a mission. Sachin and Klara saw something missing in Jhansi's
              gaming community—a place where gamers of all levels could gather, compete, and belong.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              As both competitive gamers and community builders, they envisioned Rivals as more than just a cafe. It's a
              home for everyone who lives and breathes gaming. A space where you can practice for tournaments, celebrate
              victories with friends, or simply escape into your favorite worlds.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Today, Rivals stands as Jhansi's premier gaming destination—built on dedication, technical excellence, and
              genuine love for the gaming community they've nurtured from day one.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-xl font-bold text-black">Sachin Meghani</p>
                <p className="text-gray-600">Founder & Operations Lead</p>
              </div>
              <div className="w-px bg-black"></div>
              <div>
                <p className="text-xl font-bold text-black">Klara</p>
                <p className="text-gray-600">Co-Founder & Community Lead</p>
              </div>
            </div>
          </div>

          <div className="bg-black p-8 text-white">
            <h4 className="text-xl font-bold mb-6">What Drives Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-bold">Community First</p>
                  <p className="text-gray-300 text-sm">Building a space where gamers feel at home</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-bold">Premium Experience</p>
                  <p className="text-gray-300 text-sm">Top-tier hardware and flawless performance</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-bold">Competitive Spirit</p>
                  <p className="text-gray-300 text-sm">Hosting tournaments and fostering esports</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 bg-white rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-bold">Growth & Innovation</p>
                  <p className="text-gray-300 text-sm">Constantly upgrading our facilities and services</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
