import Placeholder from '../ui/Placeholder'

export default function Location() {
  return (
    <section id="location" className="bg-beige px-6 py-24 lg:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl text-mocha md:text-6xl">Location</h2>
          <p className="mt-6 text-lg">Johannesburg, South Africa</p>
          <a href="https://www.openstreetmap.org/search?query=Johannesburg"
            target="_blank" rel="noreferrer"
            className="mt-8 inline-block border border-mocha px-7 py-4 transition-colors hover:bg-mocha hover:text-ivory">
            View Johannesburg map (new tab)
          </a>
        </div>
        <dl className="divide-y divide-mocha/20 border-y border-mocha/20">
          {['Street address', 'Directions', 'Parking', 'Check-in times'].map((term) => (
            <div key={term} className="py-6">
              <dt className="font-display text-2xl text-mocha">{term}</dt>
              <dd className="mt-2"><Placeholder>{term.toLowerCase()}</Placeholder></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
