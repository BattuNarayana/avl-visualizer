import React, { useState } from "react"

export function Tabs({ defaultValue, children }) {
  const [value, setValue] = useState(defaultValue)

  return React.Children.map(children, (child) =>
    React.cloneElement(child, { value, setValue })
  )
}

export function TabsList({ children }) {
  return <div className="flex gap-2 mb-3">{children}</div>
}

export function TabsTrigger({ value, setValue, children }) {
  return (
    <button
      onClick={() => setValue(children)}
      className="px-2 py-1 rounded bg-slate-700 text-white"
    >
      {children}
    </button>
  )
}

export function TabsContent({ value, children }) {
  return <div>{children}</div>
}