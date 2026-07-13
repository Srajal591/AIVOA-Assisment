/**
 * SuggestedPrompts Component
 * Quick-tap prompt chips for common CRM actions
 */
import { motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'

const SuggestedPrompts = ({ prompts = [], onSelect }) => {
  if (!prompts.length) return null

  return (
    <div className="px-3 pb-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Lightbulb className="w-3 h-3 text-warning-500" />
        <span className="text-[10px] font-semibold text-surface-400 uppercase tracking-wide">
          Suggested
        </span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {prompts.map((prompt, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(prompt)}
            className="text-[11px] px-2.5 py-1.5 bg-primary-50 hover:bg-primary-100 
                       text-primary-700 rounded-lg border border-primary-100 
                       transition-colors duration-150 text-left leading-tight max-w-[200px] truncate"
            title={prompt}
          >
            {prompt.length > 40 ? prompt.substring(0, 40) + '…' : prompt}
          </motion.button>
        ))}
      </div>
    </div>
  )
}

export default SuggestedPrompts
