import React from "react"

export function Slider({ value, min, max, step, onValueChange }) {
  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onValueChange([Number(e.target.value)])}
      className="w-full"
    />
  )
}