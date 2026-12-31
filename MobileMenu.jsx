import { useEffect, useRef } from 'react'
import { site, navLinks } from '../../data/site'

export default function MobileMenu() {
  const ref = useRef(null)
  const close = () => ref.current.close()

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const onChange = (e) => e.matches && ref.current.close()
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="lg:hidden">
      <button type="button" className="min-h-11 px-2"
        aria-haspopup="dialog" onClick={() => ref.current.showModal()}>
        Menu
      </button>

      <dialog ref={ref} aria-label="Site menu" data-lenis-prevent
        className="on-dark m-0 h-dvh max-h-none w-full max-w-none flex-col bg-mocha px-6 py-5 text-ivory transition-opacity duration-300 open:flex starting:open:opacity-0">
        <button type="button" onClick={close} className="min-h-11 self-end px-2">Close</button>
        <nav aria-label="Mobile" className="my-auto flex flex-col">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={close}
              className="border-b border-ivory/15 py-4 font-display text-4xl">
              {label}
            </a>
          ))}
          <a href="#enquire" onClick={close} className="mt-8 bg-bronze py-4 text-center">
            Make an enquiry
          </a>
        </nav>
        <p className="pt-6 text-sm text-beige">{site.disclaimer}</p>
      </dialog>
    </div>
  )
}
