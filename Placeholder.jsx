export default function Placeholder({ children }) {
  return (
    <span className="border-b border-dashed border-current italic">
      [To be confirmed: {children}]
    </span>
  )
}
