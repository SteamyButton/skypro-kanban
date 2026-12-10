export default function Column({ title, className, children }) {
  return (
    <div className={className}>
      <div className="column__title">
        <p>{title}</p>
      </div>
      <div className="cards">{children}</div>
    </div>
  )
}