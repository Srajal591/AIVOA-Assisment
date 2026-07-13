/**
 * EmptyState Component
 * Shown when lists or sections have no data
 */
import { motion } from 'framer-motion'

const EmptyState = ({ icon: Icon, title, description, action }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-16 px-6 text-center"
  >
    {Icon && (
      <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-primary-400" />
      </div>
    )}
    <h3 className="text-base font-semibold text-surface-700 mb-1">{title}</h3>
    {description && (
      <p className="text-sm text-surface-400 max-w-xs mb-4">{description}</p>
    )}
    {action && action}
  </motion.div>
)

export default EmptyState
