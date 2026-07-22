// Physical key layout for a standard US ANSI 104/105-key keyboard.
// `code` values match KeyboardEvent.code (layout-independent).
// `w` is the relative width of the key (1 = standard 1u key).

export interface KeyDef {
  code: string
  label: string
  sublabel?: string
  w?: number
}

export const FUNCTION_ROW: KeyDef[] = [
  { code: 'Escape', label: 'Esc' },
  { code: 'F1', label: 'F1' },
  { code: 'F2', label: 'F2' },
  { code: 'F3', label: 'F3' },
  { code: 'F4', label: 'F4' },
  { code: 'F5', label: 'F5' },
  { code: 'F6', label: 'F6' },
  { code: 'F7', label: 'F7' },
  { code: 'F8', label: 'F8' },
  { code: 'F9', label: 'F9' },
  { code: 'F10', label: 'F10' },
  { code: 'F11', label: 'F11' },
  { code: 'F12', label: 'F12' },
  { code: 'PrintScreen', label: 'PrtSc' },
  { code: 'ScrollLock', label: 'ScrLk' },
  { code: 'Pause', label: 'Pause' },
]

export const MAIN_ROWS: KeyDef[][] = [
  [
    { code: 'Backquote', label: '`', sublabel: '~' },
    { code: 'Digit1', label: '1', sublabel: '!' },
    { code: 'Digit2', label: '2', sublabel: '@' },
    { code: 'Digit3', label: '3', sublabel: '#' },
    { code: 'Digit4', label: '4', sublabel: '$' },
    { code: 'Digit5', label: '5', sublabel: '%' },
    { code: 'Digit6', label: '6', sublabel: '^' },
    { code: 'Digit7', label: '7', sublabel: '&' },
    { code: 'Digit8', label: '8', sublabel: '*' },
    { code: 'Digit9', label: '9', sublabel: '(' },
    { code: 'Digit0', label: '0', sublabel: ')' },
    { code: 'Minus', label: '-', sublabel: '_' },
    { code: 'Equal', label: '=', sublabel: '+' },
    { code: 'Backspace', label: 'Backspace', w: 2 },
  ],
  [
    { code: 'Tab', label: 'Tab', w: 1.5 },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[', sublabel: '{' },
    { code: 'BracketRight', label: ']', sublabel: '}' },
    { code: 'Backslash', label: '\\', sublabel: '|', w: 1.5 },
  ],
  [
    { code: 'CapsLock', label: 'Caps Lock', w: 1.75 },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';', sublabel: ':' },
    { code: 'Quote', label: "'", sublabel: '"' },
    { code: 'Enter', label: 'Enter', w: 2.25 },
  ],
  [
    { code: 'ShiftLeft', label: 'Shift', w: 2.25 },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',', sublabel: '<' },
    { code: 'Period', label: '.', sublabel: '>' },
    { code: 'Slash', label: '/', sublabel: '?' },
    { code: 'ShiftRight', label: 'Shift', w: 2.75 },
  ],
  [
    { code: 'ControlLeft', label: 'Ctrl', w: 1.25 },
    { code: 'MetaLeft', label: 'Win', w: 1.25 },
    { code: 'AltLeft', label: 'Alt', w: 1.25 },
    { code: 'Space', label: '', w: 6.25 },
    { code: 'AltRight', label: 'Alt', w: 1.25 },
    { code: 'MetaRight', label: 'Win', w: 1.25 },
    { code: 'ContextMenu', label: 'Menu', w: 1.25 },
    { code: 'ControlRight', label: 'Ctrl', w: 1.25 },
  ],
]

export const NAV_CLUSTER: KeyDef[][] = [
  [
    { code: 'Insert', label: 'Insert' },
    { code: 'Home', label: 'Home' },
    { code: 'PageUp', label: 'PgUp' },
  ],
  [
    { code: 'Delete', label: 'Delete' },
    { code: 'End', label: 'End' },
    { code: 'PageDown', label: 'PgDn' },
  ],
  [],
  [{ code: 'ArrowUp', label: '↑' }],
  [
    { code: 'ArrowLeft', label: '←' },
    { code: 'ArrowDown', label: '↓' },
    { code: 'ArrowRight', label: '→' },
  ],
]

export const NUMPAD: KeyDef[][] = [
  [
    { code: 'NumLock', label: 'Lock' },
    { code: 'NumpadDivide', label: '/' },
    { code: 'NumpadMultiply', label: '*' },
    { code: 'NumpadSubtract', label: '-' },
  ],
  [
    { code: 'Numpad7', label: '7' },
    { code: 'Numpad8', label: '8' },
    { code: 'Numpad9', label: '9' },
    { code: 'NumpadAdd', label: '+' },
  ],
  [
    { code: 'Numpad4', label: '4' },
    { code: 'Numpad5', label: '5' },
    { code: 'Numpad6', label: '6' },
  ],
  [
    { code: 'Numpad1', label: '1' },
    { code: 'Numpad2', label: '2' },
    { code: 'Numpad3', label: '3' },
    { code: 'NumpadEnter', label: 'Enter' },
  ],
  [
    { code: 'Numpad0', label: '0', w: 2 },
    { code: 'NumpadDecimal', label: '.' },
  ],
]

// All key codes that appear anywhere in the layout — used to compute test coverage.
export function allKeyCodes(): string[] {
  const codes: string[] = []
  for (const k of FUNCTION_ROW) codes.push(k.code)
  for (const row of MAIN_ROWS) for (const k of row) codes.push(k.code)
  for (const col of NAV_CLUSTER) for (const k of col) codes.push(k.code)
  for (const row of NUMPAD) for (const k of row) codes.push(k.code)
  return codes
}
