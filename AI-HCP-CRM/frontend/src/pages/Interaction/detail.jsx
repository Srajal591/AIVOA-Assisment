/**
 * Interaction Detail Page
 * Full view of a single HCP interaction with all details
 */
import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import {
  ArrowLeft, User, Building2, Calendar, Package,
  Clock, FileText, MessageSquare, Trash2, Edit,
} from 'lucide-react'
import { fetchInteractionById, deleteInteraction } from '../../redux/features/interactionSlice'
import { SentimentBadge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import { PageLoader } from '../../components/ui/LoadingSpinner'
import { formatDate, parseProducts } from '../../utils'

const InfoRow = ({ icon: Icon, label, value }) => {
  if (!value) return null
  return (
    <div className="flex items-start gap-3 py-3 border-b border-surface-50 last:border-0">
      <div className="w-7 h-7 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon className="w-3.5 h-3.5 text-primary-500" />
      </div>
      <div>
        <p className="text-xs font-medium text-surface-400 uppercase tracking-wide">{label}</p>
        <p className="text-sm font-semibold text-surface-800 mt-0.5">{value}</p>
      </div>
    </div>
  )
}

const InteractionDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { selected: interaction, isLoading } = useSelector((s) => s.interactions)

  useEffect(() => {
    dispatch(fetchInteractionById(Number(id)))
  }, [id, dispatch])

  const handleDelete = async () => {
    if (window.confirm('Delete this interaction?')) {
      await dispatch(deleteInteraction(Number(id)))
      navigate('/history')
    }
  }

  if (isLoading) return <PageLoader />
  if (!interaction) return <div className="text-center py-16 text-surface-400">Interaction not found.</div>

  const products = parseProducts(interaction.products_discussed)

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Back */}
      <button
        onClick={() => navigate('/history')}
        className="flex items-center gap-1.5 text-sm text-surface-500 hover:text-surface-800 mb-5 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to History
      </button>

      {/* Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-4"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={interaction.hcp_name} size="xl" />
            <div>
              <h1 className="text-xl font-bold text-surface-900">
                {interaction.hcp_name || 'Unknown Doctor'}
              </h1>
              <p className="text-sm text-surface-500">{interaction.hospital}</p>
              <div className="flex items-center gap-2 mt-2">
                <SentimentBadge sentiment={interaction.sentiment} />
                <span className="text-xs px-2.5 py-1 bg-surface-100 text-surface-600 rounded-full font-medium">
                  {interaction.meeting_type}
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary text-xs">
              <Edit className="w-3.5 h-3.5" /> Edit
            </button>
            <button onClick={handleDelete} className="btn-danger text-xs">
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
        </div>
      </motion.div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <h2 className="font-semibold text-surface-900 mb-3 text-sm">Meeting Details</h2>
          <InfoRow icon={Calendar} label="Meeting Date" value={formatDate(interaction.meeting_date)} />
          <InfoRow icon={Clock} label="Follow-up Date" value={formatDate(interaction.follow_up_date)} />
          <InfoRow icon={FileText} label="Meeting Type" value={interaction.meeting_type} />
          <InfoRow icon={Package} label="Products Discussed" value={interaction.products_discussed} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="card"
        >
          <h2 className="font-semibold text-surface-900 mb-3 text-sm">Products</h2>
          {products.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {products.map((p, i) => (
                <span key={i} className="px-3 py-1.5 bg-primary-50 text-primary-700 rounded-xl text-xs font-semibold">
                  {p}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-surface-400">No products recorded</p>
          )}
        </motion.div>
      </div>

      {/* Notes & Summary */}
      {(interaction.notes || interaction.summary) && (
        <div className="grid grid-cols-2 gap-4 mt-4">
          {interaction.notes && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <div className="flex items-center gap-2 mb-3">
                <MessageSquare className="w-4 h-4 text-primary-500" />
                <h2 className="font-semibold text-surface-900 text-sm">Meeting Notes</h2>
              </div>
              <p className="text-sm text-surface-600 leading-relaxed">{interaction.notes}</p>
            </motion.div>
          )}

          {interaction.summary && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="card bg-gradient-to-br from-primary-50 to-violet-50 border-primary-100"
            >
              <div className="flex items-center gap-2 mb-3">
                <FileText className="w-4 h-4 text-primary-600" />
                <h2 className="font-semibold text-primary-800 text-sm">AI Summary</h2>
              </div>
              <p className="text-sm text-primary-700 leading-relaxed">{interaction.summary}</p>
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}

export default InteractionDetail
