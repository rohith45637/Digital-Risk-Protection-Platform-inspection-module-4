import React from 'react'

export const LoadingState = ({ message = 'Loading threats...' }: { message?: string }) => {
  return (
    <div className="card-surface p-6 animate-rise" aria-label={message} role="status">
      <div className="space-y-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="skeleton h-11 w-11 rounded-xl shrink-0" />
            <div className="flex-1 space-y-2.5">
              <div className="skeleton h-3.5" style={{ width: `${55 - i * 8}%` }} />
              <div className="skeleton h-3" style={{ width: `${35 - i * 4}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-mist-500 mt-5 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pulse-400 animate-soft-pulse" />
        {message}
      </p>
    </div>
  )
}

export default LoadingState
