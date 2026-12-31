import { useState } from 'react'
import { rooms } from '../../data/site'
import Placeholder from '../ui/Placeholder'

export default function Rooms() {
  const [active, setActive] = useState(rooms[0])

  return (
    <section id="rooms" className="bg-beige px-6 py-24 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-5xl text-mocha md:text-6xl">Accommodation</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {rooms.map((room) => (
              <button key={room.id} type="button"
                aria-pressed={active.id === room.id}
                onClick={() => setActive(room)}
                className="block w-full border-b border-mocha/20 py-5 text-left font-display text-2xl transition-colors aria-pressed:border-bronze-deep aria-pressed:text-bronze-deep">
                {room.name}
              </button>
            ))}
          </div>
          <div className="lg:col-span-8">
            <img key={active.id} src={active.image} alt="" loading="lazy" width="1600" height="1200"
              className="aspect-4/3 w-full object-cover transition-opacity duration-700 starting:opacity-0" />
            <p className="mt-3 text-sm">Placeholder illustration</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              {['Sleeps', 'Bed type', 'Rate'].map((term) => (
                <div key={term}>
                  <dt className="font-display text-xl text-mocha">{term}</dt>
                  <dd className="mt-1"><Placeholder>{term.toLowerCase()}</Placeholder></dd>
                </div>
              ))}
            </dl>
            <a href="#enquire" className="mt-10 inline-block bg-mocha px-7 py-4 text-ivory transition-colors hover:bg-bronze-deep">
              Enquire about a room
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
