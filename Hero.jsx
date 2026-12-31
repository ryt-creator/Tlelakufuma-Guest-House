import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { site } from '../../data/site'

export default function Hero() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add({
      motion: '(prefers-reduced-motion: no-preference)',
      wide: '(min-width: 48rem)',
    }, ({ conditions }) => {
      if (!conditions.motion) return
      const side = conditions.wide ? 32 : 12

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      })
        .fromTo('.door',
          { clipPath: `inset(16% ${side}% 0% ${side}% round 50vw 50vw 0vw 0vw)` },
          { clipPath: 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', ease: 'none' })
        .fromTo('.door img', { scale: 1.15 }, { scale: 1, ease: 'none' }, 0)
    })
  }, { scope: root })

  return (
    <section ref={root} id="home" className="on-dark h-[180svh] bg-mocha motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden text-ivory">
        <div className="door absolute inset-0">
          <img src="/images/arch.svg" alt="" fetchPriority="high" className="size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/40 to-charcoal/60" />
        </div>
        <div className="relative flex h-full flex-col items-center justify-end px-6 pb-16 text-center [@media(max-height:500px)]:pb-4">
          <h1 className="max-w-4xl font-display text-5xl leading-none md:text-8xl [@media(max-height:500px)]:text-4xl">
            {site.name} {site.descriptor}
          </h1>
          <p className="mt-5 text-lg">{site.heroLine}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#enquire" className="bg-bronze px-7 py-4 transition-colors hover:bg-bronze-deep">
              Make an enquiry
            </a>
            <a href="#rooms" className="border border-ivory px-7 py-4 transition-colors hover:bg-ivory hover:text-mocha">
              View rooms
            </a>
          </div>
          <p className="mt-6 text-xs [@media(max-height:500px)]:hidden">Placeholder illustration</p>
        </div>
      </div>
    </section>
  )
}
