/**
 * InteractionCard Component
 * Compact card showing a single HCP interaction in a list
 */
import { motion } from 'framer-motion'
import { Calendar, Building2, Package, Clock, ChevronRight, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { SentimentBadge } from '../ui/Badge'
import Avatar from '../ui/Avatar'
import { formatDate, truncate, parseProducts } from '../../utils'

const InteractionCard = ({ interaction, onDelete, delay = 0 }) => {
  const navigate = useNavigate()
  const products = parseProducts(interaction.products_discussed)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.25 }}
      className="card-hover cursor-pointer group"
      onClick={() => navigate(`/history/${interaction.id}`)}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <Avatar name={interaction.hcp_name || interaction.doctor_name} size="md" />

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <h3 className="font-semibold text-surface-900 text-sm leading-tight">
                {interaction.hcp_name || interaction.doctor_name || 'Unknown Doctor'}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3 h-3 text-surface-400" />
                <p className="text-xs text-surface-400 truncate">
                  {interaction.hospital || 'Unknown Hospital'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <SentimentBadge sentiment={interaction.sentiment} />
              <button
                onClick={(e) => { e.stopPropagation(); onDelete?.(interaction.id) }}
                className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-danger-50 text-surface-300 hover:text-danger-500 transition-all"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <ChevronRight className="w-4 h-4 text-surface-300 group-hover:text-surface-500 transition-colors" />
            </div>
          </div>

          {/* Notes preview */}
          {interaction.notes && (
            <p className="text-xs text-surface-500 mb-2 leading-relaxed">
              {truncate(interaction.notes, 90)}
            </p>
          )}

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 text-xs text-surface-400">
              <Calendar className="w-3 h-3" />
              {formatDate(interaction.meeting_date)}
            </div>

            {interaction.meeting_type && (
              <span className="text-xs px-2 py-0.5 bg-surface-100 text-surface-600 rounded-full font-medium">
                {interaction.meeting_type}
              </span>
            )}

            {interaction.follow_up_date && (
              <div className="flex items-center gap-1 text-xs text-primary-600">
                <Clock className="w-3 h-3" />
                Follow-up: {formatDate(interaction.follow_up_date)}
              </div>
            )}
          </div>

          {/* Products */}
          {products.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <Package className="w-3 h-3 text-surface-400" />
              {products.slice(0, 3).map((p, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full font-medium">
                  {p}
                </span>
              ))}
              {products.length > 3 && (
                <span className="text-[10px] text-surface-400">+{products.length - 3} more</span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default InteractionCard
