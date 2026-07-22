import type { KeyDef } from '../keyboardLayout'

interface KeyProps {
  keyDef: KeyDef
  pressed: boolean
  tested: boolean
}

export default function Key({ keyDef, pressed, tested }: KeyProps) {
  const { label, sublabel, w = 1 } = keyDef

  return (
    <div
      style={{ width: `calc(${w} * var(--key-size) + ${(w - 1) * 0.25}rem)` }}
      className={[
        'h-11 shrink-0 select-none rounded-md border text-[11px] font-medium',
        'flex flex-col items-center justify-center gap-0.5 leading-none',
        'transition-all duration-75',
        pressed
          ? 'scale-95 border-emerald-400 bg-emerald-500 text-white shadow-inner shadow-emerald-800/40'
          : tested
            ? 'border-sky-700/60 bg-sky-900/50 text-sky-200'
            : 'border-slate-700 bg-slate-800/80 text-slate-300',
      ].join(' ')}
      title={keyDef.code}
    >
      {sublabel && <span className="text-[9px] text-slate-400/80">{sublabel}</span>}
      <span className={label.length > 4 ? 'text-[10px]' : 'text-xs'}>{label}</span>
    </div>
  )
}
