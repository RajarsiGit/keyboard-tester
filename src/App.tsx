import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Key from './components/Key'
import {
  FUNCTION_ROW,
  MAIN_ROWS,
  NAV_CLUSTER,
  NUMPAD,
  allKeyCodes,
  type KeyDef,
} from './keyboardLayout'

interface LastEvent {
  key: string
  code: string
  keyCode: number
  location: number
  repeat: boolean
  alt: boolean
  ctrl: boolean
  shift: boolean
  meta: boolean
}

interface HistoryEntry {
  id: number
  type: 'down' | 'up'
  key: string
  code: string
  time: string
}

const LOCATION_LABEL: Record<number, string> = {
  0: 'Standard',
  1: 'Left',
  2: 'Right',
  3: 'Numpad',
}

const TOTAL_TESTABLE = allKeyCodes().length

export default function App() {
  const [pressed, setPressed] = useState<Set<string>>(new Set())
  const [tested, setTested] = useState<Set<string>>(new Set())
  const [lastEvent, setLastEvent] = useState<LastEvent | null>(null)
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [capture, setCapture] = useState(true)
  const historyId = useRef(0)

  const captureRef = useRef(capture)
  useEffect(() => {
    captureRef.current = capture
  }, [capture])

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (captureRef.current) e.preventDefault()

    setPressed((prev) => {
      if (prev.has(e.code)) return prev
      const next = new Set(prev)
      next.add(e.code)
      return next
    })
    setTested((prev) => {
      if (prev.has(e.code)) return prev
      const next = new Set(prev)
      next.add(e.code)
      return next
    })
    setLastEvent({
      key: e.key,
      code: e.code,
      keyCode: e.keyCode,
      location: e.location,
      repeat: e.repeat,
      alt: e.altKey,
      ctrl: e.ctrlKey,
      shift: e.shiftKey,
      meta: e.metaKey,
    })
    if (!e.repeat) {
      historyId.current += 1
      setHistory((prev) =>
        [
          {
            id: historyId.current,
            type: 'down' as const,
            key: e.key,
            code: e.code,
            time: new Date().toLocaleTimeString(),
          },
          ...prev,
        ].slice(0, 30),
      )
    }
  }, [])

  const onKeyUp = useCallback((e: KeyboardEvent) => {
    if (captureRef.current) e.preventDefault()

    setPressed((prev) => {
      if (!prev.has(e.code)) return prev
      const next = new Set(prev)
      next.delete(e.code)
      return next
    })
    historyId.current += 1
    setHistory((prev) =>
      [
        {
          id: historyId.current,
          type: 'up' as const,
          key: e.key,
          code: e.code,
          time: new Date().toLocaleTimeString(),
        },
        ...prev,
      ].slice(0, 30),
    )
  }, [])

  const onBlur = useCallback(() => {
    setPressed(new Set())
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown, { passive: false })
    window.addEventListener('keyup', onKeyUp, { passive: false })
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [onKeyDown, onKeyUp, onBlur])

  const reset = () => {
    setTested(new Set())
    setHistory([])
    setLastEvent(null)
  }

  const progressPct = useMemo(
    () => Math.round((tested.size / TOTAL_TESTABLE) * 100),
    [tested],
  )

  const renderKey = (k: KeyDef) => (
    <Key key={k.code} keyDef={k} pressed={pressed.has(k.code)} tested={tested.has(k.code)} />
  )

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-100"
      style={{ ['--key-size' as string]: '44px' }}
    >
      <div className="mx-auto max-w-7xl px-4 py-8">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Keyboard Tester</h1>
            <p className="text-sm text-slate-400">
              Press any key on your physical keyboard to test it. Green = currently held, blue =
              tested at least once.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={capture}
                onChange={(e) => setCapture(e.target.checked)}
                className="h-4 w-4 accent-emerald-500"
              />
              Capture keys (blocks browser shortcuts)
            </label>
            <button
              onClick={reset}
              className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
            >
              Reset
            </button>
          </div>
        </header>

        <div className="mb-6 rounded-lg border border-slate-800 bg-slate-900/60 p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-slate-300">
              Tested {tested.size} / {TOTAL_TESTABLE} keys
            </span>
            <span className="font-semibold text-emerald-400">{progressPct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full bg-emerald-500 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="overflow-x-auto pb-4">
          <div className="flex min-w-max flex-col gap-6 rounded-xl border border-slate-800 bg-slate-900/40 p-5">
            {/* Function row */}
            <div className="flex gap-1.5">{FUNCTION_ROW.map(renderKey)}</div>

            {/* Main block + nav cluster + numpad */}
            <div className="flex gap-6">
              <div className="flex flex-col gap-1.5">
                {MAIN_ROWS.map((row, i) => (
                  <div key={i} className="flex gap-1.5">
                    {row.map(renderKey)}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1.5">
                {NAV_CLUSTER.map((row, i) => {
                  if (row.length === 0) {
                    // Spacer row to separate insert/delete block from arrow keys.
                    return <div key={i} className="h-11" />
                  }
                  if (i === 3) {
                    // Lone ArrowUp key, centered above ArrowDown.
                    return (
                      <div key={i} className="flex gap-1.5">
                        <div style={{ width: 'var(--key-size)' }} />
                        {renderKey(row[0])}
                        <div style={{ width: 'var(--key-size)' }} />
                      </div>
                    )
                  }
                  return (
                    <div key={i} className="flex gap-1.5">
                      {row.map(renderKey)}
                    </div>
                  )
                })}
              </div>

              <div className="flex flex-col gap-1.5">
                {NUMPAD.map((row, i) => (
                  <div key={i} className="flex gap-1.5">
                    {row.map(renderKey)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Last event */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
            <h2 className="mb-3 text-sm font-semibold text-slate-300">Last key event</h2>
            {lastEvent ? (
              <dl className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-sm">
                <dt className="text-slate-500">key</dt>
                <dd className="font-mono text-slate-100">{lastEvent.key === ' ' ? 'Space' : lastEvent.key}</dd>
                <dt className="text-slate-500">code</dt>
                <dd className="font-mono text-slate-100">{lastEvent.code}</dd>
                <dt className="text-slate-500">keyCode</dt>
                <dd className="font-mono text-slate-100">{lastEvent.keyCode}</dd>
                <dt className="text-slate-500">location</dt>
                <dd className="font-mono text-slate-100">{LOCATION_LABEL[lastEvent.location]}</dd>
                <dt className="text-slate-500">repeat</dt>
                <dd className="font-mono text-slate-100">{String(lastEvent.repeat)}</dd>
                <dt className="text-slate-500">modifiers</dt>
                <dd className="font-mono text-slate-100">
                  {[
                    lastEvent.ctrl && 'Ctrl',
                    lastEvent.alt && 'Alt',
                    lastEvent.shift && 'Shift',
                    lastEvent.meta && 'Meta',
                  ]
                    .filter(Boolean)
                    .join(' + ') || '—'}
                </dd>
              </dl>
            ) : (
              <p className="text-sm text-slate-500">No key pressed yet.</p>
            )}

            <h3 className="mb-2 mt-4 text-sm font-semibold text-slate-300">Currently held</h3>
            <div className="flex flex-wrap gap-1.5">
              {pressed.size === 0 && <span className="text-sm text-slate-500">None</span>}
              {[...pressed].map((code) => (
                <span
                  key={code}
                  className="rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-mono text-emerald-300"
                >
                  {code}
                </span>
              ))}
            </div>
          </div>

          {/* History */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4 md:col-span-2">
            <h2 className="mb-3 text-sm font-semibold text-slate-300">Event history</h2>
            <div className="max-h-64 overflow-y-auto">
              {history.length === 0 ? (
                <p className="text-sm text-slate-500">Key events will appear here.</p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead className="sticky top-0 bg-slate-900/95 text-slate-500">
                    <tr>
                      <th className="pb-1 pr-3 font-normal">Time</th>
                      <th className="pb-1 pr-3 font-normal">Type</th>
                      <th className="pb-1 pr-3 font-normal">key</th>
                      <th className="pb-1 font-normal">code</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-slate-200">
                    {history.map((h) => (
                      <tr key={h.id} className="border-t border-slate-800/70">
                        <td className="py-1 pr-3 text-slate-500">{h.time}</td>
                        <td
                          className={`py-1 pr-3 ${h.type === 'down' ? 'text-emerald-400' : 'text-slate-400'}`}
                        >
                          {h.type}
                        </td>
                        <td className="py-1 pr-3">{h.key === ' ' ? 'Space' : h.key}</td>
                        <td className="py-1">{h.code}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-slate-600">
          Works with any physical key layout — detection is based on{' '}
          <code className="text-slate-500">KeyboardEvent.code</code>, so it reflects the physical
          key position regardless of keyboard language layout.
        </footer>
      </div>
    </div>
  )
}
