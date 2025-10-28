import React from 'react'

export default function NodeRenderer({ data }) {
  const { label, path, type, value } = data
  const short = typeof value === 'object' ? '' : String(value)

  return (
    <div className="p-2 sm:p-3 rounded-md shadow border border-gray-300 dark:border-gray-600 
                    bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 min-w-[140px]">
      <div className="font-semibold">{label}</div>
      <div className="text-xs sm:text-sm opacity-80">{type} {short ? `- ${short}` : ''}</div>
      <div className="text-xs mt-2 text-gray-500 dark:text-gray-400 truncate">{path}</div>
    </div>
  )
}
