import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { RealtimeAvailability } from "@/components/realtime-availability"
import { BookingCTA } from "@/components/booking-cta"
import { GameCatalog } from "@/components/game-catalog"
import { Events } from "@/components/events"
import { Membership } from "@/components/membership"
import { Stats } from "@/components/stats"
import { FoundersStory } from "@/components/founders-story"
import { Reviews } from "@/components/reviews"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background">
      <Navigation />
      <Hero />
      <RealtimeAvailability />
      <BookingCTA />
      <GameCatalog />
      <Events />
      <Membership />
      <Stats />
      <FoundersStory />
      <Reviews />
      <Footer />
    </main>
  )
}
