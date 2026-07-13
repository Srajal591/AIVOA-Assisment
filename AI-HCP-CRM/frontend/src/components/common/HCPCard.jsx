/**
 * HCPCard Component
 * Doctor profile card for the HCP list
 */
import { motion } from 'framer-motion'
import { Building2, MapPin, Phone, Mail, ExternalLink, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Avatar from '../ui/Avatar'

const HCPCard = ({ hcp, onDelete, delay = 0 }) => {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.25 }}
      className="card group hover:shadow-card-md hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar name={hcp.doctor_name} size="lg" />
          <div>
            <h3 className="font-semibold text-surface-900 text-sm">{hcp.doctor_name}</h3>
            <span className="text-xs px-2 py-0.5 bg-primary-50 text-primary-700 rounded-full font-medium">
              {hcp.specialization || 'General Physician'}
            </span>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => navigate(`/hcp/${hcp.id}`)}
            className="p-1.5 rounded-lg hover:bg-primary-50 text-surface-300 hover:text-primary-500 transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onDelete?.(hcp.id)}
            className="p-1.5 rounded-lg hover:bg-danger-50 text-surface-300 hover:text-danger-500 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2">
        {hcp.hospital && (
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <Building2 className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
            <span className="truncate">{hcp.hospital}</span>
          </div>
        )}
        {hcp.city && (
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <MapPin className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
            <span>{hcp.city}</span>
          </div>
        )}
        {hcp.phone && (
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <Phone className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
            <span>{hcp.phone}</span>
          </div>
        )}
        {hcp.email && (
          <div className="flex items-center gap-2 text-xs text-surface-500">
            <Mail className="w-3.5 h-3.5 text-surface-400 flex-shrink-0" />
            <span className="truncate">{hcp.email}</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-surface-50">
        <button
          onClick={() => navigate(`/interaction/new?hcp_id=${hcp.id}`)}
          className="w-full text-xs font-medium text-primary-600 hover:text-primary-700 flex items-center justify-center gap-1.5 py-1.5 rounded-lg hover:bg-primary-50 transition-colors"
        >
          + Log New Visit
        </button>
      </div>
    </motion.div>
  )
}

export default HCPCard
