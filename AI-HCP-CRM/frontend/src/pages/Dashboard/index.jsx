/**
 * Dashboard Page
 * Overview of CRM metrics, recent interactions, and quick actions
 */
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Users, Activity, TrendingUp, Calendar,
  ArrowRight, PlusCircle, Clock, Sparkles,
} from 'lucide-react'
import { fetchDashboardStats } from '../../redux/features/dashboardSlice'
import StatCard from '../../components/ui/StatCard'
import { SentimentBadge } from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import { PageLoader } from '../../components/ui/LoadingSpinner'
import { formatDate } from '../../utils'

const Dashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { stats, isLoading } = useSelector((state) => state.dashboard)

  useEffect(() => {
    dispatch(fetchDashboardStats())
  }, [dispatch])

  if (isLoading) return <PageLoader />

  const sentimentRate = stats.total_interactions > 0
    ? Math.round((stats.positive_sentiment / stats.total_interactions) * 100)
    : 0

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl gradient-bg p-6 text-white shadow-glow"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="text-xs font-semibold text-white/80 uppercase tracking-wide">
              AI-Powered CRM
            </span>
          </div>
          <h2 className="text-xl font-bold mb-1">Good morning, Medical Rep! 👋</h2>
          <p className="text-sm text-white/70">
            You have <span className="text-white font-semibold">{stats.upcoming_followups} follow-ups</span> scheduled this week.
          </p>
        </div>
        <button
          onClick={() => navigate('/interaction/new')}
          className="mt-4 inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
        >
          <PlusCircle className="w-4 h-4" />
          Log New Visit
        </button>
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/5 rounded-full" />
        <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/5 rounded-full" />
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Interactions"
          value={stats.total_interactions}
          icon={Activity}
          iconBg="bg-primary-100"
          iconColor="text-primary-600"
          delay={0.0}
        />
        <StatCard
          title="HCPs Covered"
          value={stats.total_hcps}
          icon={Users}
          iconBg="bg-violet-100"
          iconColor="text-violet-600"
          delay={0.05}
        />
        <StatCard
          title="Positive Response"
          value={`${sentimentRate}%`}
          icon={TrendingUp}
          iconBg="bg-success-50"
          iconColor="text-success-600"
          delay={0.1}
        />
        <StatCard
          title="Upcoming Follow-ups"
          value={stats.upcoming_followups}
          icon={Calendar}
          iconBg="bg-warning-50"
          iconColor="text-warning-600"
          delay={0.15}
        />
      </div>

      {/* Recent Interactions + Quick Actions */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Interactions */}
        <div className="col-span-2 card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-900">Recent Interactions</h3>
            <button
              onClick={() => navigate('/history')}
              className="text-xs text-primary-600 hover:text-primary-700 flex items-center gap-1 font-medium"
            >
              View all <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {stats.recent_interactions?.length === 0 ? (
            <div className="text-center py-8 text-surface-400">
              <Activity className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No interactions yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {(stats.recent_interactions || []).map((item, i) => (
                <motion.div
                  key={item.id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-50 cursor-pointer transition-colors group"
                  onClick={() => navigate(`/history/${item.id}`)}
                >
                  <Avatar name={item.doctor_name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-surface-800 truncate">{item.doctor_name}</p>
                    <p className="text-xs text-surface-400 truncate">{item.hospital}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-surface-400">{formatDate(item.meeting_date, 'MMM dd')}</span>
                    <SentimentBadge sentiment={item.sentiment} />
                    <ArrowRight className="w-3.5 h-3.5 text-surface-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-semibold text-surface-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Log New Visit', icon: PlusCircle, path: '/interaction/new', color: 'text-primary-600 bg-primary-50 hover:bg-primary-100' },
                { label: 'View All HCPs', icon: Users, path: '/hcp', color: 'text-violet-600 bg-violet-50 hover:bg-violet-100' },
                { label: 'Interaction History', icon: Clock, path: '/history', color: 'text-success-600 bg-success-50 hover:bg-success-100' },
              ].map((action) => (
                <button
                  key={action.path}
                  onClick={() => navigate(action.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${action.color}`}
                >
                  <action.icon className="w-4 h-4" />
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sentiment Breakdown */}
          <div className="card">
            <h3 className="font-semibold text-surface-900 mb-3 text-sm">Sentiment Overview</h3>
            <div className="space-y-2.5">
              {[
                { label: 'Positive', value: stats.positive_sentiment, color: 'bg-success-500', total: stats.total_interactions },
                { label: 'Neutral', value: stats.total_interactions - stats.positive_sentiment - stats.negative_sentiment, color: 'bg-warning-400', total: stats.total_interactions },
                { label: 'Negative', value: stats.negative_sentiment, color: 'bg-danger-400', total: stats.total_interactions },
              ].map((item) => {
                const pct = item.total > 0 ? Math.round((item.value / item.total) * 100) : 0
                return (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-surface-600 font-medium">{item.label}</span>
                      <span className="text-surface-400">{item.value} ({pct}%)</span>
                    </div>
                    <div className="h-1.5 bg-surface-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className={`h-full ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
