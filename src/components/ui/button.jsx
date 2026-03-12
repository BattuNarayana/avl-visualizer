import React from "react"

export function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-3 py-1.5 rounded-md font-medium transition bg-indigo-600 hover:bg-indigo-500 text-white ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}