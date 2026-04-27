export function Footer() {
  return (
    <footer className="relative bg-black border-t-2 border-white overflow-hidden">
      {/* Background gaming accent */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16">
        {/* Main footer grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Logo and Brand section */}
          <div className="fade-in">
            <div className="mb-6">
              <img src="/rivals.jpg" alt="Rivals Gaming Lounge" className="h-12 object-contain" />
            </div>
            <p className="text-white text-sm leading-relaxed font-light">
              Jhansi's premier gaming destination. Where competitive spirits meet, tournaments ignite, and gamers
              thrive.
            </p>
          </div>

          {/* Operating Hours and Location */}
          <div className="fade-in animation-delay-100">
            <h4 className="text-white font-bold text-lg mb-6 border-b border-white pb-2">Location & Hours</h4>
            <div className="space-y-4 text-white text-sm">
              <div>
                <p className="font-semibold text-white mb-1">Address</p>
                <p className="text-gray-300 leading-relaxed">
                  Near Allahabad Bank Chauraha,
                  <br />
                  Below Grandslam Gym & Manali Cafe,
                  <br />
                  Jhansi
                </p>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Operating Hours</p>
                <p className="text-gray-300">10:00 AM - 11:00 PM</p>
                <p className="text-gray-400 text-xs mt-1">Open Daily</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="fade-in animation-delay-200">
            <h4 className="text-white font-bold text-lg mb-6 border-b border-white pb-2">Get In Touch</h4>
            <div className="space-y-4 text-white text-sm">
              <div>
                <p className="font-semibold text-white mb-2">Founders</p>
                <div className="space-y-2">
                  <p className="text-gray-300">
                    Klara:{" "}
                    <a href="tel:9235607072" className="text-white hover:underline font-semibold">
                      92356 07072
                    </a>
                  </p>
                  <p className="text-gray-300">
                    Sachin:{" "}
                    <a href="tel:9889425001" className="text-white hover:underline font-semibold">
                      98894 25001
                    </a>
                  </p>
                </div>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Follow Us</p>
                <p className="text-gray-300">
                  Instagram:{" "}
                  <a
                    href="https://instagram.com/rivalsjhansi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline"
                  >
                    @rivalsjhansi
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 mb-8"></div>

        {/* Bottom section with newsletter and copyright */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="fade-in animation-delay-300">
            <h5 className="text-white font-semibold mb-3">Stay Updated</h5>
            <p className="text-gray-400 text-sm mb-4">Get exclusive offers and gaming updates</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-white/10 border border-white/30 rounded text-white placeholder-gray-400 px-3 py-2 text-sm focus:outline-none focus:border-white transition"
              />
              <button className="bg-white text-black px-6 py-2 font-semibold rounded hover:bg-gray-200 transition gaming-button">
                Join
              </button>
            </div>
          </div>

          <div className="text-center md:text-right text-gray-400 text-xs">
            <p>&copy; 2025 Rivals Gaming Lounge. All rights reserved.</p>
            <p className="mt-2">Crafted for competitive gamers | Powered by Jhansi gaming culture</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
