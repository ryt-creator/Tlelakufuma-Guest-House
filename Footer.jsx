import { site, navLinks } from '../../data/site'
import Placeholder from '../ui/Placeholder'

export default function Footer() {
  return (
    <footer className="on-dark bg-charcoal px-6 pt-24 pb-10 text-ivory">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-5xl leading-none md:text-8xl">
          {site.name} {site.descriptor}
        </p>
        <div className="mt-16 grid gap-10 border-t border-ivory/20 pt-10 md:grid-cols-3">
          <nav aria-label="Footer" className="flex flex-col items-start">
            {navLinks.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="py-2 hover:underline">{label}</a>
            ))}
          </nav>
          <div className="space-y-3">
            <p><Placeholder>telephone</Placeholder></p>
            <p><Placeholder>email address</Placeholder></p>
            <p><Placeholder>social media links</Placeholder></p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <a href="#enquire" className="bg-bronze px-7 py-4 hover:bg-bronze-deep">Make an enquiry</a>
            <a href="#home" className="py-2 hover:underline">Back to top</a>
          </div>
        </div>
        <p className="mt-16 text-sm text-beige">{site.disclaimer}</p>
      </div>
    </footer>
  )
}
