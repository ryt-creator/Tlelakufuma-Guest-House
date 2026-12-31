import { useEffect, useState } from 'react'
import { site, navLinks } from '../../data/site'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () =>
      setScrolled(document.getElementById('home').getBoundingClientRect().bottom <= 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
      scrolled ? 'bg-ivory text-mocha shadow-sm' : 'on-dark text-ivory'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#home" className="leading-tight">
          <span className="block font-display text-2xl">{site.name}</span>
          <span className="block text-sm">{site.descriptor}</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="underline-offset-8 hover:underline">{label}</a>
          ))}
          <a href="#enquire" className="border border-current px-5 py-3">
            Enquire
          </a>
        </nav>
        <MobileMenu />
      </div>
    </header>
  )
}
