export const site = {
  name: 'Tlelakufuma',
  descriptor: 'Guest House',
  heroLine: 'A guest house in Johannesburg',
  disclaimer: 'Independent design concept, not an official website.',
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
]

export const rooms = [
  { id: 'one', name: 'Room category one', image: '/images/room.svg' },
  { id: 'two', name: 'Room category two', image: '/images/arch.svg' },
  { id: 'three', name: 'Room category three', image: '/images/garden.svg' },
]

export const amenities = ['one', 'two', 'three', 'four']

const art = ['arch', 'room', 'garden', 'room', 'garden', 'arch']

export const gallery = art.map((name, i) => ({
  id: i,
  src: `/images/${name}.svg`,
  alt: `Placeholder illustration ${i + 1} of 6`,
}))
