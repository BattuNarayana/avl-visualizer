import React from "react"

export function Input({ className = "", ...props }) {
  return (
    <input
      className={`px-2 py-1 rounded-md bg-slate-900 border border-slate-700 text-white ${className}`}
      {...props}
    />
  )
}