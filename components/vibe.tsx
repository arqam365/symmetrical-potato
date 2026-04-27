export function Vibe() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Feel the Vibe</h2>
          <p className="text-muted-foreground text-lg">Premium setup, energetic community, unforgettable moments</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* High-end gaming PCs */}
          <div className="bg-white border border-black rounded-xl h-80 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.75 17L9 20m0 0l-.75 3M9 20h6m0 0l.75 3m-.75-3l.75-3m0 0h2.25M7.5 4h9m-9 0a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25m0-18.75h9a2.25 2.25 0 012.25 2.25v9a2.25 2.25 0 01-2.25 2.25m0-18.75A2.25 2.25 0 0019.5 6.75v9a2.25 2.25 0 01-2.25 2.25"
                />
              </svg>
              <p className="text-foreground font-semibold">High-end Gaming PCs</p>
            </div>
          </div>

          {/* Tournament victories */}
          <div className="bg-white border border-black rounded-xl h-80 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 3v2m6.364 1.636l-1.414-1.414m2.828 9.172l1.414 1.414M9 11a3 3 0 106 0 3 3 0 00-6 0zm0 0a6 6 0 1112 0 6 6 0 01-12 0z"
                />
              </svg>
              <p className="text-foreground font-semibold">Tournament Victories</p>
            </div>
          </div>

          {/* Gaming community */}
          <div className="bg-white border border-black rounded-xl h-80 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 4.354a4 4 0 110 5.292 4 4 0 010-5.292M19 12a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <p className="text-foreground font-semibold">Gaming Community</p>
            </div>
          </div>

          {/* 240+ FPS performance */}
          <div className="bg-white border border-black rounded-xl h-80 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <p className="text-foreground font-semibold">240+ FPS Performance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
