import { useState, useEffect } from "react"
import { FiSearch, FiX } from "react-icons/fi"

export default function SearchBar({ value, onChange, placeholder, delay = 500 }) {
  const [localValue, setLocalValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localValue)
    }, delay)
    return () => clearTimeout(handler)
  }, [localValue, delay, onChange])

  return (
    <div className="relative w-full">
      {/* Search icon */}
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
        <FiSearch className="w-5 h-5" />
      </div>

      <input
        type="text"
        placeholder={placeholder || "Search..."}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        className="
          w-full
          border
          rounded-lg
          px-10
          py-2
          focus:ring
          focus:ring-blue-300
          transition
          duration-200
          placeholder-gray-400
          text-gray-700
          text-sm sm:text-base
        "
      />

      {/* Clear Button */}
      {localValue && (
        <button
          onClick={() => setLocalValue("")}
          className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition"
        >
          <FiX className="w-5 h-5" />
        </button>
      )}
    </div>
  )
}
