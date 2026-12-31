import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Rooms from './components/sections/Rooms'
import Amenities from './components/sections/Amenities'
import Gallery from './components/sections/Gallery'
import Location from './components/sections/Location'
import BookingEnquiry from './components/sections/BookingEnquiry'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:bg-ivory focus:px-5 focus:py-3 focus:text-mocha">
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Gallery />
        <Location />
        <BookingEnquiry />
      </main>
      <Footer />
    </>
  )
}
