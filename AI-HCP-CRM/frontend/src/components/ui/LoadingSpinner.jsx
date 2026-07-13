/**
 * LoadingSpinner Component
 * Animated loading indicator with size variants
 */
const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  }

  return (
    <div
      className={`${sizes[size]} rounded-full border-primary-200 border-t-primary-600 animate-spin ${className}`}
    />
  )
}

export const PageLoader = () => (
  <div className="flex items-center justify-center h-64">
    <div className="text-center">
      <LoadingSpinner size="lg" className="mx-auto mb-3" />
      <p className="text-sm text-surface-500">Loading...</p>
    </div>
  </div>
)

export default LoadingSpinner
