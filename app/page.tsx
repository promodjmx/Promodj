import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Packages } from "@/components/packages"
import { CTA } from "@/components/cta"

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <div id="services">
        <Services />
      </div>
      <div id="packages">
        <Packages />
      </div>
      <CTA />
    </main>
  )
}
