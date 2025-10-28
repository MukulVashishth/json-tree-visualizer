import React from 'react'
import { Moon, Sun } from 'lucide-react'

export default function Toolbar({ darkMode, setDarkMode }) {
  return (
    <div className="flex items-center justify-center sm:justify-end gap-2">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="flex items-center gap-2 px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm
                   bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100
                   hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        {darkMode ? (
          <>
            <Sun className="w-4 h-4" />
            <span>Light</span>
          </>
        ) : (
          <>
            <Moon className="w-4 h-4" />
            <span>Dark</span>
          </>
        )}
      </button>
    </div>
  )
}
