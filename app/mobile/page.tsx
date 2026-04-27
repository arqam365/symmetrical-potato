import { MobileNav } from "@/components/mobile/mobile-nav"
import { MobileHome } from "@/components/mobile/mobile-home"

export default function MobileApp() {
  return (
    <div className="max-w-md mx-auto bg-background min-h-screen flex flex-col relative">
      <div className="flex-1 overflow-auto pb-20">
        <MobileHome />
      </div>
      <MobileNav />
    </div>
  )
}
