import { format, parseISO, isValid, addDays } from 'date-fns'

/**
 * Format a date string to human-readable format
 * @param {string|Date} date
 * @param {string} fmt - date-fns format string
 */
export const formatDate = (date, fmt = 'MMM dd, yyyy') => {
  if (!date) return '—'
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    return isValid(d) ? format(d, fmt) : '—'
  } catch {
    return '—'
  }
}

/**
 * Format date for input[type="date"]
 */
export const toInputDate = (date) => {
  if (!date) return ''
  try {
    const d = typeof date === 'string' ? parseISO(date) : date
    return isValid(d) ? format(d, 'yyyy-MM-dd') : ''
  } catch {
    return ''
  }
}

/**
 * Get today's date as YYYY-MM-DD
 */
export const today = () => format(new Date(), 'yyyy-MM-dd')

/**
 * Get date N days from now as YYYY-MM-DD
 */
export const daysFromNow = (n) => format(addDays(new Date(), n), 'yyyy-MM-dd')

/**
 * Get sentiment badge class
 */
export const getSentimentBadge = (sentiment) => {
  const map = {
    positive: 'badge-green',
    neutral: 'badge-yellow',
    negative: 'badge-red',
  }
  return map[sentiment?.toLowerCase()] || 'badge-gray'
}

/**
 * Get sentiment dot color
 */
export const getSentimentDot = (sentiment) => {
  const map = {
    positive: 'bg-success-500',
    neutral: 'bg-warning-500',
    negative: 'bg-danger-500',
  }
  return map[sentiment?.toLowerCase()] || 'bg-surface-400'
}

/**
 * Truncate string to max length
 */
export const truncate = (str, maxLen = 100) => {
  if (!str) return ''
  return str.length > maxLen ? str.substring(0, maxLen) + '...' : str
}

/**
 * Get initials from name
 */
export const getInitials = (name) => {
  if (!name) return '??'
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('')
}

/**
 * Generate a random avatar color based on name
 */
export const getAvatarColor = (name) => {
  const colors = [
    'bg-blue-500',
    'bg-violet-500',
    'bg-emerald-500',
    'bg-rose-500',
    'bg-amber-500',
    'bg-cyan-500',
    'bg-indigo-500',
    'bg-pink-500',
  ]
  const idx = name
    ? name.charCodeAt(0) % colors.length
    : 0
  return colors[idx]
}

/**
 * Parse comma-separated products into array
 */
export const parseProducts = (products) => {
  if (!products) return []
  return products.split(',').map((p) => p.trim()).filter(Boolean)
}

/**
 * Format products array to comma-separated string
 */
export const formatProducts = (products) => {
  if (!Array.isArray(products)) return products || ''
  return products.join(', ')
}
