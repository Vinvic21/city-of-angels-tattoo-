import useOpenStatus from '../hooks/useOpenStatus'

export default function StatusChip({ className = '' }) {
  const { open, label } = useOpenStatus()
  return (
    <p className={`chip ${open ? 'is-open' : 'is-closed'} ${className}`} role="status">
      <span className="dot" aria-hidden="true" />
      {label}
    </p>
  )
}
