/**
 * App Component
 * Root routing configuration for AI First CRM
 */
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import HCPList from './pages/HCP'
import LogInteraction from './pages/Interaction'
import InteractionDetail from './pages/Interaction/detail'
import History from './pages/History'
import Settings from './pages/Settings'

function App() {
  return (
    <BrowserRouter>
      {/* Global Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '12px',
            background: '#0f172a',
            color: '#f8fafc',
            fontSize: '13px',
            fontFamily: 'Inter, sans-serif',
            padding: '10px 16px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          },
          success: {
            iconTheme: { primary: '#22c55e', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />

      <Routes>
        {/* Main Layout wraps all pages */}
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="hcp" element={<HCPList />} />
          <Route path="interaction/new" element={<LogInteraction />} />
          <Route path="history" element={<History />} />
          <Route path="history/:id" element={<InteractionDetail />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
