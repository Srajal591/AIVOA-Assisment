/**
 * ChatMessage Component
 * Individual chat bubble for user and AI messages
 */
import { motion } from 'framer-motion'
import { Bot, User, Zap } from 'lucide-react'
import { formatDate } from '../../utils'

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user'
  const isError = message.isError

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div className={`
        w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5
        ${isUser
          ? 'bg-primary-600 text-white'
          : isError
          ? 'bg-danger-100 text-danger-500'
          : 'bg-gradient-to-br from-primary-500 to-violet-600 text-white shadow-sm'
        }
      `}>
        {isUser
          ? <User className="w-4 h-4" />
          : <Bot className="w-4 h-4" />
        }
      </div>

      {/* Bubble */}
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        {/* Tool badge */}
        {!isUser && message.actionTaken && message.actionTaken !== 'conversation' && (
          <div className="flex items-center gap-1 px-2 py-0.5 bg-primary-50 border border-primary-100 rounded-full mb-1">
            <Zap className="w-2.5 h-2.5 text-primary-500" />
            <span className="text-[10px] font-medium text-primary-600 capitalize">
              {message.actionTaken.replace(/_/g, ' ')}
            </span>
          </div>
        )}

        <div className={`
          px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap
          ${isUser
            ? 'bg-primary-600 text-white rounded-tr-sm'
            : isError
            ? 'bg-danger-50 text-danger-700 border border-danger-100 rounded-tl-sm'
            : 'bg-white border border-surface-100 text-surface-800 shadow-card rounded-tl-sm'
          }
        `}>
          {message.content}
        </div>

        <span className="text-[10px] text-surface-400 px-1">
          {formatDate(message.timestamp, 'HH:mm')}
        </span>
      </div>
    </motion.div>
  )
}

export default ChatMessage
