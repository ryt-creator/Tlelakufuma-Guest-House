import SpotlightCard from '../ui/SpotlightCard'
import Placeholder from '../ui/Placeholder'
import { amenities } from '../../data/site'

export default function Amenities() {
  return (
    <section id="amenities" className="bg-mocha px-6 py-24 text-ivory lg:py-40">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-5xl md:text-6xl">Amenities</h2>
        <div className="mt-12 grid gap-px bg-ivory/20 sm:grid-cols-2 lg:grid-cols-4">
          {amenities.map((n) => (
            <SpotlightCard key={n} className="min-h-56 bg-mocha">
              <h3 className="font-display text-2xl">Amenity {n}</h3>
              <p className="mt-4"><Placeholder>facility and details</Placeholder></p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
