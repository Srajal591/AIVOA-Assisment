/**
 * InteractionForm Component
 * Structured form for logging HCP interactions with Zod validation
 */
import { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Building2, Calendar, FileText, Package,
  Save, RefreshCw, Stethoscope, Clock, CheckCircle,
} from 'lucide-react'
import { useSelector } from 'react-redux'
import { useInteraction } from '../../hooks/useInteraction'
import { hcpApi } from '../../services/hcpApi'
import { MEETING_TYPES } from '../../constants'
import { today } from '../../utils'
import toast from 'react-hot-toast'

// ─── Validation Schema ───────────────────────────────────────────────
const schema = z.object({
  doctor_name: z.string().min(2, 'Doctor name is required'),
  hospital: z.string().optional(),
  specialization: z.string().optional(),
  hcp_id: z.number().optional(),
  meeting_type: z.string().min(1, 'Meeting type is required'),
  meeting_date: z.string().min(1, 'Meeting date is required'),
  products_discussed: z.string().optional(),
  notes: z.string().optional(),
  follow_up_date: z.string().optional(),
  sentiment: z.enum(['positive', 'neutral', 'negative']).optional(),
})

// ─── Field Components ────────────────────────────────────────────────
const FormField = ({ label, icon: Icon, error, children, required }) => (
  <div>
    <label className="label flex items-center gap-1.5">
      {Icon && <Icon className="w-3.5 h-3.5 text-primary-500" />}
      {label}
      {required && <span className="text-danger-500">*</span>}
    </label>
    {children}
    {error && (
      <p className="text-xs text-danger-500 mt-1 flex items-center gap-1">
        <span>⚠</span> {error}
      </p>
    )}
  </div>
)

const SentimentButton = ({ value, selected, onClick }) => {
  const config = {
    positive: { emoji: '😊', label: 'Positive', active: 'bg-success-50 border-success-500 text-success-700' },
    neutral:  { emoji: '😐', label: 'Neutral',  active: 'bg-warning-50 border-warning-500 text-warning-700' },
    negative: { emoji: '😟', label: 'Negative', active: 'bg-danger-50 border-danger-500 text-danger-700' },
  }
  const c = config[value]
  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      className={`flex-1 py-2.5 text-xs font-medium rounded-xl border-2 transition-all duration-150
        ${selected ? c.active : 'border-surface-200 text-surface-500 hover:border-surface-300 hover:bg-surface-50'}`}
    >
      <span className="text-base block mb-0.5">{c.emoji}</span>
      {c.label}
    </button>
  )
}

// ─── Main Form ───────────────────────────────────────────────────────
const InteractionForm = ({ onSuccess }) => {
  const { saveInteraction, isSubmitting, formData, resetForm } = useInteraction()
  const [hcpOptions, setHcpOptions] = useState([])
  const [hcpSearch, setHcpSearch] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      meeting_type: 'In-Person',
      meeting_date: today(),
      sentiment: 'neutral',
    },
  })

  const sentiment = watch('sentiment')

  // ── Auto-fill from AI ──────────────────────────────────────────
  useEffect(() => {
    if (!formData) return

    if (formData.doctor_name) setValue('doctor_name', formData.doctor_name)
    if (formData.hospital)     setValue('hospital', formData.hospital)
    if (formData.specialization) setValue('specialization', formData.specialization)
    if (formData.meeting_type) setValue('meeting_type', formData.meeting_type)
    if (formData.meeting_date) setValue('meeting_date', formData.meeting_date)
    if (formData.products_discussed) setValue('products_discussed', formData.products_discussed)
    if (formData.notes)        setValue('notes', formData.notes)
    if (formData.follow_up_date) setValue('follow_up_date', formData.follow_up_date)
    if (formData.sentiment)    setValue('sentiment', formData.sentiment)

    toast.success('Form auto-filled from AI!', { icon: '✨' })
    resetForm()
  }, [formData, setValue, resetForm])

  // ── HCP search ──────────────────────────────────────────────────
  useEffect(() => {
    if (!hcpSearch || hcpSearch.length < 2) return
    const timeout = setTimeout(async () => {
      try {
        const res = await hcpApi.search(hcpSearch)
        setHcpOptions(res.items || [])
      } catch {}
    }, 300)
    return () => clearTimeout(timeout)
  }, [hcpSearch])

  // ── Submit ──────────────────────────────────────────────────────
  const onSubmit = async (data) => {
    try {
      // Try to find or auto-create HCP
      let hcpId = data.hcp_id
      if (!hcpId) {
        try {
          const res = await hcpApi.create({
            doctor_name: data.doctor_name,
            hospital: data.hospital || '',
            specialization: data.specialization || '',
          })
          hcpId = res.id
        } catch {
          hcpId = 1 // fallback
        }
      }

      await saveInteraction({
        hcp_id: hcpId,
        meeting_type: data.meeting_type,
        meeting_date: data.meeting_date,
        notes: data.notes,
        products_discussed: data.products_discussed,
        follow_up_date: data.follow_up_date || null,
        sentiment: data.sentiment,
      })

      setShowSuccess(true)
      reset({
        meeting_type: 'In-Person',
        meeting_date: today(),
        sentiment: 'neutral',
      })
      setTimeout(() => {
        setShowSuccess(false)
        onSuccess?.()
      }, 2000)
    } catch (err) {
      toast.error('Failed to save interaction.')
    }
  }

  if (showSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center h-64 text-center"
      >
        <div className="w-16 h-16 bg-success-50 rounded-2xl flex items-center justify-center mb-4">
          <CheckCircle className="w-8 h-8 text-success-500" />
        </div>
        <h3 className="font-bold text-surface-800 mb-1">Interaction Logged!</h3>
        <p className="text-sm text-surface-500">Visit recorded successfully in CRM.</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      {/* Doctor & Hospital */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Doctor Name" icon={User} error={errors.doctor_name?.message} required>
          <div className="relative">
            <input
              {...register('doctor_name')}
              placeholder="Dr. Rajesh Sharma"
              className={`input ${errors.doctor_name ? 'input-error' : ''}`}
              onChange={(e) => {
                register('doctor_name').onChange(e)
                setHcpSearch(e.target.value)
              }}
            />
            {/* HCP Autocomplete */}
            {hcpOptions.length > 0 && hcpSearch && (
              <div className="absolute top-full left-0 right-0 z-10 mt-1 bg-white border border-surface-200 rounded-xl shadow-lg max-h-40 overflow-y-auto">
                {hcpOptions.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    className="w-full text-left px-3 py-2.5 hover:bg-primary-50 transition-colors"
                    onClick={() => {
                      setValue('doctor_name', h.doctor_name)
                      setValue('hospital', h.hospital || '')
                      setValue('specialization', h.specialization || '')
                      setValue('hcp_id', h.id)
                      setHcpOptions([])
                      setHcpSearch('')
                    }}
                  >
                    <p className="text-sm font-medium text-surface-800">{h.doctor_name}</p>
                    <p className="text-xs text-surface-400">{h.hospital}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </FormField>

        <FormField label="Hospital / Clinic" icon={Building2} error={errors.hospital?.message}>
          <input {...register('hospital')} placeholder="Apollo Hospital" className="input" />
        </FormField>
      </div>

      {/* Specialization */}
      <FormField label="Specialization" icon={Stethoscope} error={errors.specialization?.message}>
        <input {...register('specialization')} placeholder="Cardiologist" className="input" />
      </FormField>

      {/* Meeting Type & Date */}
      <div className="grid grid-cols-2 gap-4">
        <FormField label="Meeting Type" icon={FileText} error={errors.meeting_type?.message} required>
          <select {...register('meeting_type')} className="input">
            {MEETING_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Meeting Date" icon={Calendar} error={errors.meeting_date?.message} required>
          <input {...register('meeting_date')} type="date" className="input" />
        </FormField>
      </div>

      {/* Products */}
      <FormField label="Products Discussed" icon={Package} error={errors.products_discussed?.message}>
        <input
          {...register('products_discussed')}
          placeholder="CardioPlus, HeartShield..."
          className="input"
        />
      </FormField>

      {/* Notes */}
      <FormField label="Meeting Notes" icon={FileText} error={errors.notes?.message}>
        <textarea
          {...register('notes')}
          placeholder="Key discussion points, doctor's feedback, requests..."
          rows={3}
          className="input resize-none"
        />
      </FormField>

      {/* Follow-up Date */}
      <FormField label="Follow-up Date" icon={Clock} error={errors.follow_up_date?.message}>
        <input {...register('follow_up_date')} type="date" className="input" />
      </FormField>

      {/* Sentiment */}
      <div>
        <label className="label flex items-center gap-1.5">
          Doctor's Response
        </label>
        <Controller
          name="sentiment"
          control={control}
          render={({ field }) => (
            <div className="flex gap-2">
              {['positive', 'neutral', 'negative'].map((s) => (
                <SentimentButton
                  key={s}
                  value={s}
                  selected={field.value === s}
                  onClick={(v) => field.onChange(v)}
                />
              ))}
            </div>
          )}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full py-3 text-sm font-semibold mt-2"
      >
        {isSubmitting ? (
          <>
            <RefreshCw className="w-4 h-4 animate-spin" />
            Saving Interaction...
          </>
        ) : (
          <>
            <Save className="w-4 h-4" />
            Save Interaction
          </>
        )}
      </button>
    </form>
  )
}

export default InteractionForm
