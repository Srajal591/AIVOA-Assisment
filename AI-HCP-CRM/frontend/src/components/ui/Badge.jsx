/**
 * Badge Component
 * Pill-style status badges with color variants
 */
const Badge = ({ children, variant = 'gray', className = '' }) => {
  const variants = {
    blue: 'bg-primary-100 text-primary-700',
    green: 'bg-success-50 text-success-600',
    yellow: 'bg-warning-50 text-warning-600 border border-warning-200',
    red: 'bg-danger-50 text-danger-600',
    gray: 'bg-surface-100 text-surface-600',
    purple: 'bg-violet-100 text-violet-700',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  )
}

export const SentimentBadge = ({ sentiment }) => {
  const config = {
    positive: { variant: 'green', label: '● Positive' },
    neutral: { variant: 'yellow', label: '● Neutral' },
    negative: { variant: 'red', label: '● Negative' },
  }
  const { variant, label } = config[sentiment?.toLowerCase()] || {
    variant: 'gray',
    label: '● Unknown',
  }
  return <Badge variant={variant}>{label}</Badge>
}

export default Badge
