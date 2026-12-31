export default function SpotlightCard({ children, className = '' }) {
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }

  return (
    <div onPointerMove={move} className={`group relative overflow-hidden p-8 ${className}`}>
      <div aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--x)_var(--y),rgba(201,166,120,0.25),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </div>
  )
}
