/**
 * Interaction History Page
 * Filterable, searchable list of all HCP interactions
 */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Search, Filter, Clock, RefreshCw, Download } from 'lucide-react'
import { fetchInteractions, deleteInteraction } from '../../redux/features/interactionSlice'
import InteractionCard from '../../components/common/InteractionCard'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import EmptyState from '../../components/ui/EmptyState'
import { PageLoader } from '../../components/ui/LoadingSpinner'
import { MEETING_TYPES } from '../../constants'

const SENTIMENT_FILTERS = [
  { value: '', label: 'All Sentiments' },
  { value: 'positive', label: '😊 Positive' },
  { value: 'neutral', label: '😐 Neutral' },
  { value: 'negative', label: '😟 Negative' },
]

const History = () => {
  const dispatch = useDispatch()
  const { items, total, isLoading } = useSelector((s) => s.interactions)
  const [search, setSearch] = useState('')
  const [sentimentFilter, setSentimentFilter] = useState('')
  const [typeFilter, setTypeFilter] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    dispatch(fetchInteractions())
  }, [dispatch])

  const handleDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    await dispatch(deleteInteraction(deleteTarget))
    setIsDeleting(false)
    setDeleteTarget(null)
  }

  // Client-side filtering
  const filtered = items.filter((item) => {
    const name = item.hcp_name || item.doctor_name || ''
    const hospital = item.hospital || ''
    const notes = item.notes || ''

    const matchSearch = !search ||
      name.toLowerCase().includes(search.toLowerCase()) ||
      hospital.toLowerCase().includes(search.toLowerCase()) ||
      notes.toLowerCase().includes(search.toLowerCase())

    const matchSentiment = !sentimentFilter || item.sentiment === sentimentFilter
    const matchType = !typeFilter || item.meeting_type === typeFilter

    return matchSearch && matchSentiment && matchType
  })

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Toolbar */}
      <div className="card py-4">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-surface-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor, hospital, notes..."
              className="input pl-9 py-2 text-xs"
            />
          </div>

          {/* Sentiment filter */}
          <select
            value={sentimentFilter}
            onChange={(e) => setSentimentFilter(e.target.value)}
            className="input py-2 text-xs w-auto min-w-[140px]"
          >
            {SENTIMENT_FILTERS.map((f) => (
              <option key={f.value} value={f.value}>{f.label}</option>
            ))}
          </select>

          {/* Meeting type filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="input py-2 text-xs w-auto min-w-[140px]"
          >
            <option value="">All Types</option>
            {MEETING_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>

          <button
            onClick={() => dispatch(fetchInteractions())}
            className="btn-ghost p-2.5"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-surface-400" />
          <span className="text-sm text-surface-500">
            Showing <span className="font-semibold text-surface-800">{filtered.length}</span> of{' '}
            <span className="font-semibold text-surface-800">{total}</span> interactions
          </span>
        </div>
      </div>

      {/* List */}
      {isLoading ? (
        <PageLoader />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No interactions found"
          description={search ? `No results for "${search}"` : 'Log your first HCP interaction to get started.'}
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((interaction, i) => (
            <InteractionCard
              key={interaction.id}
              interaction={interaction}
              delay={i * 0.04}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Interaction"
        message="This interaction record will be permanently deleted."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
    </div>
  )
}

export default History
