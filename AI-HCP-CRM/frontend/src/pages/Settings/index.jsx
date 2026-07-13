/**
 * Settings Page
 * CRM configuration and preferences
 */
import { motion } from 'framer-motion'
import { Settings as SettingsIcon, Bot, Database, Bell, Shield, User, ChevronRight, Zap } from 'lucide-react'

const SettingSection = ({ icon: Icon, title, description, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="card"
  >
    <div className="flex items-center gap-3 mb-4 pb-3 border-b border-surface-100">
      <div className="w-9 h-9 bg-primary-50 rounded-xl flex items-center justify-center">
        <Icon className="w-4.5 h-4.5 text-primary-600" size={18} />
      </div>
      <div>
        <h3 className="font-semibold text-surface-900 text-sm">{title}</h3>
        <p className="text-xs text-surface-400">{description}</p>
      </div>
    </div>
    {children}
  </motion.div>
)

const ToggleRow = ({ label, description, defaultChecked = false }) => (
  <div className="flex items-center justify-between py-2.5">
    <div>
      <p className="text-sm font-medium text-surface-700">{label}</p>
      {description && <p className="text-xs text-surface-400 mt-0.5">{description}</p>}
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input type="checkbox" className="sr-only peer" defaultChecked={defaultChecked} />
      <div className="w-10 h-5 bg-surface-200 peer-checked:bg-primary-600 rounded-full transition-colors duration-200 peer-focus:ring-2 peer-focus:ring-primary-500/30" />
      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 peer-checked:translate-x-5" />
    </label>
  </div>
)

const InfoRow = ({ label, value }) => (
  <div className="flex items-center justify-between py-2.5 border-b border-surface-50 last:border-0">
    <span className="text-sm text-surface-600">{label}</span>
    <span className="text-sm font-medium text-surface-900">{value}</span>
  </div>
)

const Settings = () => (
  <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">

    {/* AI Configuration */}
    <SettingSection
      icon={Bot}
      title="AI Configuration"
      description="LangGraph agent and Groq LLM settings"
      delay={0}
    >
      <InfoRow label="AI Model" value="gemma2-9b-it" />
      <InfoRow label="Provider" value="Groq" />
      <InfoRow label="Agent Framework" value="LangGraph" />
      <InfoRow label="Temperature" value="0.1 (Focused)" />
      <div className="mt-3 pt-3 border-t border-surface-50">
        <ToggleRow
          label="Auto Entity Extraction"
          description="Automatically extract doctor/hospital/product data from chat"
          defaultChecked
        />
        <ToggleRow
          label="AI Form Auto-fill"
          description="Automatically populate form fields from AI extraction"
          defaultChecked
        />
        <ToggleRow
          label="Follow-up Suggestions"
          description="Generate next visit recommendations after logging"
          defaultChecked
        />
      </div>
    </SettingSection>

    {/* Profile */}
    <SettingSection
      icon={User}
      title="Medical Representative Profile"
      description="Your CRM profile information"
      delay={0.05}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Full Name</label>
          <input defaultValue="Medical Rep" className="input" />
        </div>
        <div>
          <label className="label">Division</label>
          <input defaultValue="Pharma Division" className="input" />
        </div>
        <div>
          <label className="label">Territory</label>
          <input defaultValue="Mumbai North" className="input" />
        </div>
        <div>
          <label className="label">Employee ID</label>
          <input defaultValue="MR-2024-001" className="input" />
        </div>
      </div>
      <button className="btn-primary mt-4 text-xs px-4">Save Profile</button>
    </SettingSection>

    {/* Notifications */}
    <SettingSection
      icon={Bell}
      title="Notifications"
      description="Configure alerts and reminders"
      delay={0.1}
    >
      <ToggleRow
        label="Follow-up Reminders"
        description="Get notified before scheduled follow-up visits"
        defaultChecked
      />
      <ToggleRow
        label="Interaction Logged Alert"
        description="Confirmation when an interaction is saved"
        defaultChecked
      />
      <ToggleRow
        label="AI Suggestions"
        description="Receive AI-powered visit recommendations"
        defaultChecked
      />
    </SettingSection>

    {/* Database */}
    <SettingSection
      icon={Database}
      title="Database & Sync"
      description="Data management settings"
      delay={0.15}
    >
      <InfoRow label="Database" value="PostgreSQL 16" />
      <InfoRow label="ORM" value="SQLAlchemy 2.0" />
      <InfoRow label="Sync Status" value="✅ Connected" />
      <div className="mt-3 pt-3 border-t border-surface-50">
        <ToggleRow
          label="Auto-sync"
          description="Automatically sync data with backend"
          defaultChecked
        />
      </div>
    </SettingSection>

    {/* About */}
    <SettingSection
      icon={Zap}
      title="About AI First CRM"
      description="Version and tech stack information"
      delay={0.2}
    >
      <InfoRow label="Version" value="1.0.0" />
      <InfoRow label="Frontend" value="React 19 + Vite + Tailwind CSS" />
      <InfoRow label="Backend" value="FastAPI + Python 3.12" />
      <InfoRow label="AI Stack" value="LangGraph + LangChain + Groq" />
      <InfoRow label="State Management" value="Redux Toolkit" />
    </SettingSection>
  </div>
)

export default Settings
