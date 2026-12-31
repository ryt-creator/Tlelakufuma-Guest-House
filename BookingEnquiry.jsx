import { useState } from 'react'
import { rooms } from '../../data/site'

const field = 'mt-2 block min-h-12 w-full border border-mocha/60 bg-white px-3'

export default function BookingEnquiry() {
  const [checkIn, setCheckIn] = useState('')
  const [done, setDone] = useState(false)

  const today = new Date().toLocaleDateString('en-CA')
  const next = new Date(checkIn || today)
  next.setUTCDate(next.getUTCDate() + 1)
  const minCheckOut = next.toISOString().slice(0, 10)

  const handleSubmit = (e) => {
    e.preventDefault() // demo only: nothing is sent or stored
    setDone(true)
  }

  return (
    <section id="enquire" className="px-6 py-24 lg:py-40">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-5xl text-mocha md:text-6xl">Booking enquiry</h2>
        <p className="mt-4">
          Demonstration form. Nothing is sent, and no booking is made.
        </p>
        <form onSubmit={handleSubmit} onChange={() => setDone(false)}
          className="mt-10 grid gap-6 sm:grid-cols-2">
          <label>Full name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label>Email address
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label>Check-in
            <input name="checkIn" type="date" required min={today} value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)} className={field} />
          </label>
          <label>Check-out
            <input name="checkOut" type="date" required min={minCheckOut} className={field} />
          </label>
          <label>Guests
            <input name="guests" type="number" min="1" required className={field} />
          </label>
          <label>Room category
            <select name="room" className={field}>
              <option value="">No preference</option>
              {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </label>
          <label className="sm:col-span-2">Message (optional)
            <textarea name="message" rows="4" className={`${field} py-3`} />
          </label>
          <button type="submit"
            className="bg-bronze px-7 py-4 text-ivory transition-colors hover:bg-bronze-deep sm:col-span-2">
            Test enquiry form
          </button>
          <p role="status" className="sm:col-span-2">
            {done && 'Your details passed the form checks. This is a demo, so nothing was sent.'}
          </p>
        </form>
      </div>
    </section>
  )
}
