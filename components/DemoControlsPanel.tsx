'use client'

import { useFormStatus } from 'react-dom'
import { useState } from 'react'

type Control = {
  label: string
  description: string
  tag: string
  action: () => Promise<void>
}

function ControlButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded border border-zinc-700 px-3 py-1.5 text-left text-xs text-zinc-300 transition-colors hover:border-zinc-400 hover:text-white disabled:opacity-50"
    >
      {pending ? 'Updating…' : label}
    </button>
  )
}

export function DemoControlsPanel({ controls }: { controls: Control[] }) {
  const [open, setOpen] = useState(true)
  const [log, setLog] = useState<string[]>([])

  function wrap(action: () => Promise<void>, label: string) {
    return async () => {
      await action()
      setLog((prev) => [
        `${new Date().toLocaleTimeString()} — ${label}`,
        ...prev.slice(0, 4),
      ])
    }
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 w-72 rounded-lg border border-zinc-700 bg-zinc-900 text-white shadow-2xl">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-400 hover:text-white"
      >
        <span>Demo Controls</span>
        <span>{open ? '▾' : '▸'}</span>
      </button>

      {open && (
        <div className="border-t border-zinc-700 px-4 pb-4 pt-3">
          <div className="flex flex-col gap-2">
            {controls.map((c) => (
              <div key={c.label}>
                <form action={wrap(c.action, c.label)}>
                  <ControlButton label={c.label} />
                </form>
                <p className="mt-0.5 text-[10px] text-zinc-500">
                  {c.description}
                </p>
              </div>
            ))}
          </div>

          {log.length > 0 && (
            <div className="mt-3 border-t border-zinc-800 pt-3">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Activity
              </p>
              {log.map((entry, i) => (
                <p key={i} className="text-[10px] text-zinc-400">
                  {entry}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
