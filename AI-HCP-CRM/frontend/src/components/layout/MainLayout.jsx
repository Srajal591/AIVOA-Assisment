/**
 * MainLayout Component
 * Root layout wrapper: sidebar + header + main content
 */
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'

// Page meta map
const PAGE_META = {
  '/': { title: 'Dashboard', subtitle: 'Overview of your HCP activities' },
  '/hcp': { title: 'HCP List', subtitle: 'Manage Healthcare Professionals' },
  '/interaction/new': { title: 'Log Interaction', subtitle: 'Record a new HCP visit' },
  '/history': { title: 'Interaction History', subtitle: 'All past HCP interactions' },
  '/settings': { title: 'Settings', subtitle: 'Configure your CRM preferences' },
}

const MainLayout = () => {
  const location = useLocation()

  // Match route or fallback
  const matchedKey = Object.keys(PAGE_META).find((key) =>
    key === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(key)
  )
  const meta = PAGE_META[matchedKey] || { title: 'CRM', subtitle: '' }

  return (
    <div className="flex h-screen overflow-hidden bg-surface-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header title={meta.title} subtitle={meta.subtitle} />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout
