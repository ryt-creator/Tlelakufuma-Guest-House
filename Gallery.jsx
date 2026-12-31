import { useRef, useState } from 'react'
import { gallery } from '../../data/site'

const spans = ['col-span-2 row-span-2', 'col-span-2', 'col-span-2', '', '', 'col-span-2']

export default function Gallery() {
  const dialog = useRef(null)
  const [index, setIndex] = useState(0)

  const open = (i) => { setIndex(i); dialog.current.showModal() }
  const move = (step) => setIndex((i) => (i + step + gallery.length) % gallery.length)

  return (
    <section id="gallery" className="px-6 py-24 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-5xl text-mocha md:text-6xl">Gallery</h2>
        <p className="mt-4">All images are placeholder illustrations.</p>
        <div className="mt-12 grid auto-rows-[10rem] grid-cols-2 gap-3 md:auto-rows-[14rem] lg:grid-cols-4">
          {gallery.map((item, i) => (
            <button key={item.id} type="button" onClick={() => open(i)}
              className={`group overflow-hidden ${spans[i]}`}>
              <img src={item.src} alt={`Enlarge ${item.alt}`} loading="lazy"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
            </button>
          ))}
        </div>
      </div>

      <dialog ref={dialog} aria-label="Image viewer" data-lenis-prevent
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] bg-charcoal p-5 text-ivory open:grid">
        <button type="button" onClick={() => dialog.current.close()}
          className="min-h-11 justify-self-end px-3">Close</button>
        <img src={gallery[index].src} alt={gallery[index].alt} loading="lazy"
          className="size-full min-h-0 object-contain" />
        <div className="flex items-center justify-center gap-8 pt-4">
          <button type="button" onClick={() => move(-1)} className="min-h-11 px-3">Previous</button>
          <span aria-live="polite">{index + 1} of {gallery.length}</span>
          <button type="button" onClick={() => move(1)} className="min-h-11 px-3">Next</button>
        </div>
      </dialog>
    </section>
  )
}
