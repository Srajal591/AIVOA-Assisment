/**
 * TypingIndicator Component
 * Animated dots while AI is generating response
 */
import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'

const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 8 }}
    className="flex gap-3"
  >
    {/* AI Avatar */}
    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
      <Bot className="w-4 h-4" />
    </div>

    {/* Typing bubble */}
    <div className="bg-white border border-surface-100 shadow-card rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="ml-1.5 text-xs text-surface-400">AI is thinking...</span>
    </div>
  </motion.div>
)

export default TypingIndicator
