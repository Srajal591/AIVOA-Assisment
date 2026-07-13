/**
 * HCP List Page
 * Searchable, filterable grid of Healthcare Professionals
 */
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Search, Plus, Users, RefreshCw } from 'lucide-react'
import { fetchHCPs, deleteHCP } from '../../redux/features/hcpSlice'
import HCPCard from '../../components/common/HCPCard'
import HCPForm from '../../components/forms/HCPForm'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import EmptyState from '../../components/ui/EmptyState'
import { PageLoader } from '../../components/ui/LoadingSpinner'

const HCPList = () => {
  const dispatch = useDispatch()
  const { items: hcps, total, isLoading } = useSelector((state) => state.hcp)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    dispatch(fetchHCPs())
  }, [dispatch])

  const handleSearch = (e) => {
    const q = e.target.value
    setSearch(q)
    if (q.length > 1) dispatch(fetchHCPs({ search: q }))
    else if (!q) dispatch(fetchHCPs())
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setIsDeleting(true)
    await dispatch(deleteHCP(deleteTarget))
    setIsDeleting(false)
    setDeleteTarget(null)
  }

  const filtered = hcps.filter((h) =>
    !search ||
    h.doctor_name?.toLowerCase().includes(search.toLowerCase()) ||
    h.hospital?.toLowerCase().includes(search.toLowerCase()) ||
    h.specialization?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
            <input
              value={search}
              onChange={handleSearch}
              placeholder="Search by name, hospital, specialization..."
              className="input pl-10"
            />
          </div>
          <button
            onClick={() => dispatch(fetchHCPs())}
            className="btn-ghost p-2.5"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus className="w-4 h-4" />
          Add HCP
        </button>
      </div>

      {/* Count */}
      <div className="flex items-center gap-2">
        <Users className="w-4 h-4 text-surface-400" />
        <span className="text-sm text-surface-500">
          <span className="font-semibold text-surface-800">{total}</span> Healthcare Professionals
        </span>
      </div>

      {/* Grid */}
      {isLoading ? (
        <PageLoader />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No HCPs found"
          description={search ? `No results for "${search}"` : 'Add your first Healthcare Professional to get started.'}
          action={
            <button onClick={() => setShowForm(true)} className="btn-primary">
              <Plus className="w-4 h-4" /> Add HCP
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((hcp, i) => (
            <HCPCard
              key={hcp.id}
              hcp={hcp}
              delay={i * 0.04}
              onDelete={setDeleteTarget}
            />
          ))}
        </div>
      )}

      {/* Add HCP Modal */}
      {showForm && <HCPForm onClose={() => setShowForm(false)} />}

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Remove HCP"
        message="This will permanently delete the HCP and all associated interactions. This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
    </div>
  )
}

export default HCPList
