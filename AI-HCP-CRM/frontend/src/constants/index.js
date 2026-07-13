// API Base URL
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// Meeting types
export const MEETING_TYPES = [
  { value: 'In-Person', label: 'In-Person Visit' },
  { value: 'Virtual', label: 'Virtual Meeting' },
  { value: 'Phone Call', label: 'Phone Call' },
  { value: 'Conference', label: 'Conference' },
  { value: 'Email', label: 'Email Follow-up' },
]

// Sentiment options
export const SENTIMENT_OPTIONS = [
  { value: 'positive', label: 'Positive', color: 'green' },
  { value: 'neutral', label: 'Neutral', color: 'yellow' },
  { value: 'negative', label: 'Negative', color: 'red' },
]

// Suggested chat prompts
export const SUGGESTED_PROMPTS = [
  'I met Dr. Rajesh Sharma at Apollo Hospital today. We discussed CardioPlus.',
  'Schedule a follow-up visit with Dr. Priya Nair after 7 days.',
  'Search for cardiologists in Mumbai.',
  'Generate a summary of my last meeting with Dr. Arjun Mehta.',
  'What are the follow-up recommendations for Dr. Sunita Reddy?',
  'Log an interaction: I visited Dr. Vikram at Tata Memorial, discussed OncoCure.',
]

// Nav items
export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/hcp', label: 'HCP List', icon: 'Users' },
  { path: '/interaction/new', label: 'Log Interaction', icon: 'PlusCircle' },
  { path: '/history', label: 'History', icon: 'Clock' },
  { path: '/settings', label: 'Settings', icon: 'Settings' },
]

// Sentiment colors
export const SENTIMENT_COLORS = {
  positive: {
    badge: 'badge-green',
    bg: 'bg-success-50',
    text: 'text-success-600',
    dot: 'bg-success-500',
  },
  neutral: {
    badge: 'badge-yellow',
    bg: 'bg-warning-50',
    text: 'text-warning-600',
    dot: 'bg-warning-500',
  },
  negative: {
    badge: 'badge-red',
    bg: 'bg-danger-50',
    text: 'text-danger-600',
    dot: 'bg-danger-500',
  },
}

// Products list
export const PHARMA_PRODUCTS = [
  'CardioPlus',
  'HeartShield',
  'DiaboCare',
  'InsulinPro',
  'AsthmaClear',
  'RespiMax',
  'NeuroPro',
  'OncoCure',
  'ImmunePlus',
  'BoneCare',
]
