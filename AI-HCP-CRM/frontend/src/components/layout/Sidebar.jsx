/**
 * Sidebar Navigation Component
 * Enterprise-grade left sidebar with nav links and branding
 */
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  PlusCircle,
  Clock,
  Settings,
  Activity,
  ChevronRight,
  Stethoscope,
  Zap,
} from 'lucide-react'

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { path: '/hcp', label: 'HCP List', icon: Users },
  { path: '/interaction/new', label: 'Log Interaction', icon: PlusCircle, highlight: true },
  { path: '/history', label: 'Interaction History', icon: Clock },
  { path: '/settings', label: 'Settings', icon: Settings },
]

const Sidebar = () => {
  const location = useLocation()

  return (
    <aside className="w-64 bg-white border-r border-surface-100 flex flex-col h-screen sticky top-0 shadow-sm">
      {/* Brand */}
      <div className="px-6 py-5 border-b border-surface-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 gradient-bg rounded-xl flex items-center justify-center shadow-sm">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-surface-900 leading-tight">AI First CRM</h1>
            <p className="text-[10px] text-surface-400 font-medium tracking-wide uppercase">HCP Module</p>
          </div>
        </div>
      </div>

      {/* AI Badge */}
      <div className="px-4 pt-4">
        <div className="flex items-center gap-2 bg-primary-50 border border-primary-100 rounded-xl px-3 py-2">
          <div className="w-1.5 h-1.5 bg-success-500 rounded-full animate-pulse" />
          <Zap className="w-3.5 h-3.5 text-primary-500" />
          <span className="text-xs font-medium text-primary-700">AI Agent Active</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] font-semibold text-surface-400 uppercase tracking-widest px-3 mb-2">
          Navigation
        </p>

        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.exact
            ? location.pathname === item.path
            : location.pathname.startsWith(item.path)

          return (
            <NavLink key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-150 group cursor-pointer
                  ${
                    isActive
                      ? 'bg-primary-600 text-white shadow-sm'
                      : item.highlight
                      ? 'bg-primary-50 text-primary-700 hover:bg-primary-100'
                      : 'text-surface-600 hover:bg-surface-50 hover:text-surface-900'
                  }
                `}
              >
                <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-white' : ''}`} size={18} />
                <span className="flex-1">{item.label}</span>
                {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
              </motion.div>
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-surface-100">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-surface-50">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">MR</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-surface-800 truncate">Medical Rep</p>
            <p className="text-[10px] text-surface-400 truncate">Pharma Division</p>
          </div>
          <Activity className="w-3.5 h-3.5 text-success-500" />
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
