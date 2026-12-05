# INNERVERSE

A lavender-themed daily routine builder and rhythm studio built with vanilla HTML, CSS, and JavaScript.

## Features

- **Add Daily Tasks**: Add custom tasks with category (`Eat / Meal`, `Sleep / Rest`, `Focus / Work`, `Wellness`, `Self-Care`, `Other`), start time, duration, and notes, plus one-tap **Quick Eat & Sleep** chips.
- **Change & Rearrange Tasks**: Edit any task inline/via modal, drag-and-drop cards to reorder, move tasks up/down (`↑` / `↓`), sort chronologically, or reflow sequential start times from wake-up.
- **Eat & Sleep Rhythm Anchors**: Set Wake Up, Bedtime, Breakfast, Lunch, and Dinner times, calculate total sleep duration, sync anchors to your timeline, and view a 24-hour balance bar.
- **Follow Your Routine**: Track daily progress with a completion ring, live `Now` block indicator, focus block timer (`Start`/`Pause`, `+5m`, `Done & Next`), weekday routines (`Mon`–`Sun`), and templates.
- **How You're Feeling Today**: Multi-select mood pills, `1`–`5` energy slider, adaptive guidance with a 1-click gentle reset block, reflection note, and timestamped daily check-in log.
- **Lavender Aesthetic**: Glassmorphic UI with **Lavender Mist** (light) and **Twilight Amethyst** (dark) themes and local persistence via `localStorage`.

## Files

- `index.html` — App markup and layout
- `styles.css` — Lavender theme styling and responsive layout
- `app.js` — Routine state, drag-and-drop/reordering, timer, anchors, and check-in logic

## Running Locally or on GitHub Pages

No build step or dependencies are required:

1. Open `index.html` directly in your browser, **or**
2. Upload all files in this folder to a GitHub repository and enable **Settings → Pages → Deploy from a branch** (`main` / `/ (root)`).
