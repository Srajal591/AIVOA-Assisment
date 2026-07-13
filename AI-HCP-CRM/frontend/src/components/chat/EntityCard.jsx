/**
 * EntityCard Component
 * Displays AI-extracted CRM entities with auto-fill action
 */
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, User, Building2, Calendar, Package, ArrowRight, X } from 'lucide-react'

const Field = ({ icon: Icon, label, value }) => {
  if (!value) return null
  return (
    <div className="flex items-start gap-2 py-1.5 border-b border-surface-50 last:border-0">
      <Icon className="w-3.5 h-3.5 text-primary-400 mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-[10px] font-medium text-surface-400 uppercase tracking-wide">{label}</p>
        <p className="text-xs font-semibold text-surface-800 truncate">{value}</p>
      </div>
    </div>
  )
}

const EntityCard = ({ entities, onAutoFill, onDismiss }) => {
  if (!entities) return null

  const hasData = Object.values(entities).some(Boolean)
  if (!hasData) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="mx-3 mb-2 bg-gradient-to-br from-primary-50 to-violet-50 border border-primary-100 rounded-xl p-3 shadow-sm"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 bg-primary-100 rounded-lg flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-primary-600" />
            </div>
            <span className="text-xs font-semibold text-primary-800">AI Extracted Data</span>
          </div>
          <button
            onClick={onDismiss}
            className="w-5 h-5 rounded-md hover:bg-primary-100 flex items-center justify-center text-surface-400"
          >
            <X className="w-3 h-3" />
          </button>
        </div>

        {/* Extracted fields */}
        <div className="space-y-0.5 mb-3">
          <Field icon={User} label="Doctor" value={entities.doctor_name} />
          <Field icon={Building2} label="Hospital" value={entities.hospital} />
          <Field icon={Calendar} label="Meeting Date" value={entities.meeting_date} />
          <Field icon={Package} label="Products" value={entities.products_discussed} />
          <Field icon={Calendar} label="Follow-up" value={entities.follow_up_date} />
        </div>

        {/* Auto-fill button */}
        <button
          onClick={onAutoFill}
          className="w-full flex items-center justify-center gap-1.5 py-2 bg-primary-600 hover:bg-primary-700 
                     text-white text-xs font-semibold rounded-lg transition-colors duration-150"
        >
          <ArrowRight className="w-3 h-3" />
          Auto-fill Form
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

export default EntityCard
