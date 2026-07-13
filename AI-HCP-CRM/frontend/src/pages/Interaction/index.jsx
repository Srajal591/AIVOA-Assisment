/**
 * Log Interaction Page – MAIN SCREEN
 * Split layout: Structured Form (left) + AI Chat (right)
 */
import { motion } from 'framer-motion'
import { Sparkles, FileText, Bot } from 'lucide-react'
import InteractionForm from '../../components/forms/InteractionForm'
import ChatPanel from '../../components/chat/ChatPanel'
import { useNavigate } from 'react-router-dom'

const LogInteraction = () => {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in h-full">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-sm">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-surface-900">Log HCP Interaction</h1>
            <p className="text-xs text-surface-400">Use the form or let AI fill it automatically</p>
          </div>
        </div>

        {/* Mode indicator */}
        <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-primary-50 to-violet-50 border border-primary-100 rounded-xl">
          <Sparkles className="w-3.5 h-3.5 text-primary-500" />
          <span className="text-xs font-semibold text-primary-700">AI-Powered Form Fill</span>
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-2 gap-6" style={{ height: 'calc(100vh - 180px)' }}>
        {/* LEFT: Structured Form */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-surface-100 shadow-card flex flex-col overflow-hidden"
        >
          {/* Form Header */}
          <div className="flex items-center gap-2.5 px-5 py-4 border-b border-surface-100 bg-surface-50/50">
            <div className="w-7 h-7 bg-primary-100 rounded-lg flex items-center justify-center">
              <FileText className="w-3.5 h-3.5 text-primary-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-surface-800">Interaction Form</p>
              <p className="text-[10px] text-surface-400">Fill manually or auto-fill from AI</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-1 overflow-y-auto p-5">
            <InteractionForm onSuccess={() => navigate('/history')} />
          </div>
        </motion.div>

        {/* RIGHT: AI Chat */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex flex-col"
          style={{ height: '100%' }}
        >
          {/* Chat Panel fills the column */}
          <ChatPanel />

          {/* Tip */}
          <div className="mt-2 flex items-start gap-2 px-1">
            <Bot className="w-3.5 h-3.5 text-primary-400 mt-0.5 flex-shrink-0" />
            <p className="text-[10px] text-surface-400 leading-relaxed">
              Describe your visit in natural language. The AI will extract doctor name, hospital, products, and dates — then auto-fill the form with one click.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default LogInteraction
