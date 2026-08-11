# 🍩 Donut Panic — Build & Serve a CSS-Only Donut

An interactive, build-your-own-donut experience made almost entirely with **CSS**. Pick a glaze, add toppings, hit **Serve**, and watch the donut animate onto the plate — powered by `:has()`, CSS custom properties, and the checkbox/radio hack, with no JavaScript involved in the core interaction.

Built for the [DEV.to Frontend Challenge: CSS Art — Comfort Food](https://dev.to/challenges/frontend-2026-07-29).

**🔗 Live Demo:** [https://codepen.io/editor/Kushang-Tailor/pen/019ff068-c9ea-7c20-bce7-e1ef07a47d9a]
**📝 DEV.to Post:** [https://dev.to/kushang_tailor/donut-panic-building-an-interactive-css-only-donut-586d]

---

## ✨ Features

- **Glaze picker** — Strawberry, Chocolate, or Vanilla, swapped live via CSS custom properties
- **Toppings** — toggle Sprinkles, Extra Drizzle, and Powdered Sugar independently
- **Serve animation** — a bouncy, choreographed transition carries the donut from the prep station onto the plate
- **Post-serve details** — a few sprinkles and a little drizzle land on the dish itself, and the topping menu locks once served
- **Fully responsive** — scales cleanly from small phones to large desktop monitors, including a dedicated landscape-phone layout
- **Accessible** — real focusable inputs (not `display: none`), visible focus states, `prefers-reduced-motion` support
- **One small JS enhancement** — smooth-scrolls to the donut on mobile when you tap Serve (everything else is pure CSS)

---

## 🛠 How It Works

The whole build leans on a few core CSS techniques instead of JavaScript:

| Technique | What it's used for |
|---|---|
| `:has()` | Lets a parent react to which radio/checkbox is checked anywhere inside it — drives glaze color, topping visibility, the serve animation, and the menu lock |
| CSS custom properties (`--glaze`, `--r`, `--t`, `--l`, etc.) | Theming (glaze flavor swaps) and per-element positioning (sprinkle angle/placement) without repeating whole rule blocks |
| Checkbox/radio "hack" | Every control (glaze choice, toppings, Serve button) is a visually-hidden native input + styled `<label>` — no JS needed for state |
| `overflow: hidden` + `border-radius: 50%` clipping | Keeps glaze, drizzle, and sprinkles contained to the donut's circular shape |
| `cubic-bezier()` transitions | The bouncy "landing" animation when the donut is served |
| `animation-delay` staggering | The plate garnish (crumbs, puddle, sprinkles, drizzle) pops in a beat after the donut lands, instead of all at once |

The only JavaScript in the project is a small `change` listener on the Serve checkbox that smooth-scrolls to the donut **on mobile only**, since pure CSS has no way to trigger a scroll based on state.

---

## 📁 File Structure

```
.
├── index.html   # The HTML markup
├── script.js    # The one small script
├── styles.css   # Styles
└── README.md
```

Single-file by design — easy to drop into CodePen or open directly in a browser.

---

## 🚀 Getting Started

No build step, no dependencies.

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
open index.html   # or just double-click the file
```

Or open it directly in any modern browser.

---

## 📱 Responsive Behavior

- **Desktop (> 620px):** menu and donut stage sit side-by-side
- **Mobile/tablet (≤ 620px):** stacks vertically, menu above the donut
- **Small phones (≤ 380px):** tighter spacing and type scale
- **Landscape phones (short viewport + touch input):** switches back to a row layout sized off viewport height instead of width, with a scrollable menu if needed

---

## 🌐 Browser Support

Relies on `:has()` and `mask`/`clip` techniques supported in current versions of Chrome, Edge, Firefox, and Safari. No fallback is provided for older browsers without `:has()` support.

---

## 🏆 Challenge

Submitted to the DEV.to **Frontend Challenge (July 2026): CSS Art — Comfort Food**, judged on creativity, effective use of CSS, and aesthetic outcome.

---

## 📄 License

[MIT](./LICENSE) — feel free to remix, fork, or use this as a reference for your own CSS-art experiments.
