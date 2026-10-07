import React from 'react'
import { IconAlert, IconRefresh } from '../icons'

interface ErrorStateProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export const ErrorState = ({
  title = 'Something went wrong',
  message = 'This section is temporarily unavailable. Please try again.',
  onRetry,
}: ErrorStateProps) => {
  return (
    <div className="card-surface p-10 text-center animate-rise" role="alert">
      <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-5">
        <IconAlert className="w-7 h-7 text-red-300" />
      </div>
      <h3 className="text-base font-semibold text-mist-100">{title}</h3>
      <p className="text-sm text-mist-400 mt-2 max-w-md mx-auto leading-relaxed">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pulse-500/15 hover:bg-pulse-500/25 text-sm font-semibold text-pulse-300 border border-pulse-500/30 transition-all focus-ring"
        >
          <IconRefresh className="w-4 h-4" />
          Retry
        </button>
      )}
    </div>
  )
}

export default ErrorState
