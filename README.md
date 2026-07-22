# Keyboard Tester

A browser-based keyboard tester built with React, Vite, and Tailwind CSS. Visualizes a full
104-key ANSI keyboard layout and highlights each physical key as it's pressed, so you can verify
every key on a keyboard works.

## Features

- Full keyboard layout: function row, number row, QWERTY block, modifiers, navigation cluster
  (Insert/Home/PageUp/Delete/End/PageDown/arrows), and numpad.
- Detection is based on `KeyboardEvent.code` (physical key position), so it works correctly
  regardless of the OS keyboard language/layout.
- Live highlighting: a key turns green while held, and stays marked blue once it's been tested at
  least once.
- Test coverage progress bar (tested keys / total keys).
- Last key event panel: `key`, `code`, `keyCode`, `location`, `repeat`, and active modifiers.
- Currently-held keys list (supports testing key combinations / rollover).
- Scrolling event history log of every keydown/keyup.
- Optional "Capture keys" toggle to prevent the browser from acting on shortcuts (Tab, F5,
  arrows, etc.) while testing.
- Reset button to clear tested/held state and start a new test pass.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL and start pressing keys.

### Other scripts

```bash
npm run build    # type-check and build for production
npm run preview  # preview the production build locally
```

## Tech stack

- [React](https://react.dev/) 18 + TypeScript
- [Vite](https://vitejs.dev/) 5
- [Tailwind CSS](https://tailwindcss.com/) 4 (via `@tailwindcss/vite`)

## Notes

- Some keys (e.g. `Meta`/OS key combos, `PrintScreen`) may be intercepted by the operating system
  before they ever reach the browser — this is an OS-level limitation, not a bug in the app.
- Best used on a physical keyboard; layout is optimized for desktop screens (scrolls horizontally
  on narrow viewports).

## License

GNU General Public License v3.0 — see [LICENSE](./LICENSE).
