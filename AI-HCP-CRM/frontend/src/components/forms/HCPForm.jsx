/**
 * HCPForm Component
 * Add / Edit Healthcare Professional modal form
 */
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { X, User, Building2, Stethoscope, MapPin, Mail, Phone, Save, RefreshCw } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { createHCP } from '../../redux/features/hcpSlice'

const schema = z.object({
  doctor_name: z.string().min(2, 'Doctor name is required'),
  specialization: z.string().optional(),
  hospital: z.string().optional(),
  city: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  phone: z.string().optional(),
})

const Field = ({ label, icon: Icon, error, children }) => (
  <div>
    <label className="label flex items-center gap-1.5">
      {Icon && <Icon className="w-3.5 h-3.5 text-primary-500" />}
      {label}
    </label>
    {children}
    {error && <p className="text-xs text-danger-500 mt-1">⚠ {error}</p>}
  </div>
)

const HCPForm = ({ onClose }) => {
  const dispatch = useDispatch()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data) => {
    await dispatch(createHCP(data))
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-surface-900">Add New HCP</h2>
            <p className="text-xs text-surface-400 mt-0.5">Healthcare Professional details</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-100 text-surface-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Doctor Name *" icon={User} error={errors.doctor_name?.message}>
              <input {...register('doctor_name')} placeholder="Dr. Full Name" className="input" />
            </Field>
            <Field label="Specialization" icon={Stethoscope} error={errors.specialization?.message}>
              <input {...register('specialization')} placeholder="Cardiologist" className="input" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Hospital" icon={Building2} error={errors.hospital?.message}>
              <input {...register('hospital')} placeholder="Apollo Hospital" className="input" />
            </Field>
            <Field label="City" icon={MapPin} error={errors.city?.message}>
              <input {...register('city')} placeholder="Mumbai" className="input" />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Email" icon={Mail} error={errors.email?.message}>
              <input {...register('email')} type="email" placeholder="doctor@hospital.com" className="input" />
            </Field>
            <Field label="Phone" icon={Phone} error={errors.phone?.message}>
              <input {...register('phone')} placeholder="+91-9876543210" className="input" />
            </Field>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn-primary flex-1">
              {isSubmitting ? (
                <><RefreshCw className="w-4 h-4 animate-spin" />Saving...</>
              ) : (
                <><Save className="w-4 h-4" />Save HCP</>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

export default HCPForm
