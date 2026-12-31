import Placeholder from '../ui/Placeholder'

export default function About() {
  return (
    <section id="about" className="px-6 py-24 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <figure className="lg:col-span-5">
          <img src="/images/garden.svg" alt="" loading="lazy" width="1600" height="1200"
            className="aspect-4/5 w-full object-cover" />
          <figcaption className="mt-3 text-sm">Placeholder illustration</figcaption>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="font-display text-5xl leading-tight text-mocha md:text-6xl">
            About the guest house
          </h2>
          <p className="mt-8 max-w-prose text-lg leading-relaxed">
            <Placeholder>the guest house’s story, in the owner’s words</Placeholder>
          </p>
          <p className="mt-6 max-w-prose leading-relaxed">
            <Placeholder>neighbourhood, hosts and style of hospitality</Placeholder>
          </p>
        </div>
      </div>
    </section>
  )
}
