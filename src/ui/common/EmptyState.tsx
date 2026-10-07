import React from 'react'
import { IconCheckCircle } from '../icons'

interface EmptyStateProps {
  title?: string
  description?: string
  icon?: (props: { className?: string }) => React.ReactNode
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState = ({
  title = 'No threats detected',
  description = 'Your monitored sources currently show no detected threats.',
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) => {
  const Icon = icon || IconCheckCircle
  return (
    <div className="card-surface p-10 text-center animate-rise">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-emerald-300" />
      </div>
      <h3 className="text-base font-semibold text-mist-100">{title}</h3>
      <p className="text-sm text-mist-400 mt-2 max-w-md mx-auto leading-relaxed">{description}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pulse-500/15 hover:bg-pulse-500/25 text-sm font-semibold text-pulse-300 border border-pulse-500/30 transition-all focus-ring"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}

export default EmptyState
