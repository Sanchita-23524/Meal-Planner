import React from 'react'

/**
 * LoadingSpinner - Animated organic leaf spinner
 * Shows while AI is generating meal plan
 */
export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {/* Animated leaf */}
      <div className="relative w-20 h-20 mb-4">
        <svg
          className="w-full h-full text-emerald-600 animate-spin-leaf"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
        </svg>
        {/* Leaf icon */}
        <svg
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-green-500"
          fill="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.92 7.02C17.45 4.18 14.97 2 12 2c-2.97 0-5.45 2.18-5.92 5.02C4.97 7.55 3 9.88 3 12.5 3 16.08 5.92 19 9.5 19h8c3.59 0 6.5-2.92 6.5-6.5 0-3.37-2.49-6.18-5.58-6.48z" />
        </svg>
      </div>

      {/* Loading text */}
      <p className="text-center text-lg font-semibold text-emerald-700 mb-2">
        🌿 Zero-Point Chef is thinking...
      </p>
      <p className="text-center text-sm text-gray-600">
        Crafting your zero-waste meal plan
      </p>

      {/* Loading tips */}
      <div className="mt-6 max-w-xs text-center">
        <p className="text-xs text-gray-500 mb-3 font-medium">💡 Did you know?</p>
        <p className="text-xs text-gray-600 leading-relaxed">
          Food waste accounts for 40% of household trash. Smart meal planning can reduce your environmental impact by 95%!
        </p>
      </div>
    </div>
  )
}
