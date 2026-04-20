import { motion } from 'framer-motion'

function ProgressBar({ value, total, label }) {
  const safeTotal = total || 1
  const percentage = Math.min(100, Math.round((value / safeTotal) * 100))

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>{label}</span>
        <span>{percentage}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
        />
      </div>
    </div>
  )
}

export default ProgressBar
