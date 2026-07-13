/**
 * Header Component
 * Top navigation bar with page title, search, and notifications
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Bell, Plus, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = ({ title, subtitle }) => {
  const navigate = useNavigate()
  const [searchFocused, setSearchFocused] = useState(false)
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/hcp?search=${encodeURIComponent(query)}`)
    }
  }

  return (
    <header className="h-16 bg-white border-b border-surface-100 flex items-center justify-between px-6 sticky top-0 z-30 shadow-sm">
      {/* Page Title */}
      <div>
        <h2 className="text-base font-semibold text-surface-900 leading-tight">{title}</h2>
        {subtitle && <p className="text-xs text-surface-400">{subtitle}</p>}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <form onSubmit={handleSearch}>
          <motion.div
            animate={{ width: searchFocused ? 240 : 200 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-surface-400" />
            <input
              type="text"
              placeholder="Search doctors..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-surface-50 border border-surface-200 rounded-xl
                         focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                         transition-all duration-200"
            />
          </motion.div>
        </form>

        {/* New Interaction Button */}
        <button
          onClick={() => navigate('/interaction/new')}
          className="btn-primary text-xs px-3 py-2"
        >
          <Plus className="w-3.5 h-3.5" />
          Log Visit
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl bg-surface-50 border border-surface-200 flex items-center justify-center text-surface-500 hover:bg-surface-100 transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-danger-500 rounded-full border border-white" />
        </button>

        {/* User Menu */}
        <button className="flex items-center gap-2 pl-1 pr-3 py-1.5 rounded-xl hover:bg-surface-50 border border-transparent hover:border-surface-200 transition-all">
          <div className="w-7 h-7 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">MR</span>
          </div>
          <ChevronDown className="w-3 h-3 text-surface-400" />
        </button>
      </div>
    </header>
  )
}

export default Header
