# 🧮 CALCX — Calculator

A sleek, retro-futuristic calculator built with pure **HTML**, **CSS**, and **JavaScript**. No frameworks, no dependencies — just clean, functional code with a dark cyberpunk aesthetic.

---

## 📁 Project Structure

```
calculator/
├── index.html      # Main HTML structure
├── style.css       # All styling and animations
├── script.js       # Calculator logic
└── README.md       # Project documentation
```

---

## 🚀 Getting Started

1. **Download** or clone the project files into a folder.
2. Open `index.html` in any modern web browser.
3. That's it — no installation or server required!

```bash
# If you have VS Code with Live Server:
code .
# Then right-click index.html → Open with Live Server
```

---

## ✨ Features

| Feature | Description |
|---|---|
| Basic Operations | Addition, Subtraction, Multiplication, Division |
| Percentage | Convert values to percentages instantly |
| Sign Toggle | Switch between positive and negative numbers |
| Decimal Support | Full floating-point input and calculation |
| Expression Display | Shows the ongoing operation above the result |
| Chained Calculations | Use result of one operation in the next |
| Error Handling | Catches division by zero and invalid states |
| Keyboard Support | Full keyboard input for fast usage |
| Flash Animation | Visual feedback on equals press |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `0` – `9` | Number input |
| `.` | Decimal point |
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `Enter` or `=` | Calculate result |
| `Escape` | Clear all (AC) |
| `Backspace` | Delete last digit |

---

## 🎨 Design

- **Theme:** Dark cyberpunk / retro-futuristic
- **Fonts:** [Orbitron](https://fonts.google.com/specimen/Orbitron) (display) + [Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono) (body) via Google Fonts
- **Colors:**
  - Background: `#0d0d0f`
  - Accent (cyan): `#00e5ff`
  - Operator (pink): `#ff3cac`
- **Effects:** Scanline overlay, glow shadows, button ripple, neon borders

> Internet connection is required to load Google Fonts. The calculator works offline but will fall back to system monospace fonts.

---

## 🗂️ File Details

### `index.html`
Defines the calculator layout using a 4-column CSS Grid for buttons. Each button calls a JavaScript function via `onclick`. The display has two areas: an expression line (top) and the main number (bottom).

### `style.css`
- Uses CSS custom properties (variables) for full theme control
- Responsive button grid with `gap` spacing
- Hover and active states with smooth transitions
- Glowing `=` button using `box-shadow`
- Scanline texture on display using `repeating-linear-gradient`

### `script.js`
- Tracks `currentInput`, `previousInput`, and `operator` in state variables
- `updateDisplay()` formats numbers with locale-aware separators
- `calculate()` accepts an optional `chain` flag for chained operations
- Full `keydown` event listener for keyboard support

---

## 🌐 Browser Support

Works in all modern browsers:

| Browser | Supported |
|---|---|
| Chrome 90+ | ✅ |
| Firefox 88+ | ✅ |
| Safari 14+ | ✅ |
| Edge 90+ | ✅ |

---

## 📝 License

This project is free to use for personal and educational purposes.

---

## 🙌 Credits

Built with pure HTML, CSS, and JavaScript. Fonts served by [Google Fonts](https://fonts.google.com).
