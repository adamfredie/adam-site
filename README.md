# Adam's Office — Interactive Room Portfolio

An interactive, 4-wall architectural room portfolio built with vanilla HTML, CSS, and JavaScript. Navigate horizontally around Adam's office using touch swipes, mouse drag, two-finger trackpad gestures, arrow keys, edge chevrons, or the bottom Room Compass.

## Room Walls

1. **0° · Desk View (Hero)** — Wall-mounted Philips monitor (click to wake "Now Working On"), framed prints & tilted polaroids, glowing halogen heater (click to toggle), leaning acoustic guitar, and desk setup.
2. **90° · Work Door** — Full-height pine-wood door extending flush to the Kashmiri rug with 7 pinned/taped work cards that open a detailed slide-over drawer.
3. **180° · Guitar Wall** — Spinning ceiling fan, DL2C 5133 side door, two playable Web Audio Stratocasters, switchable band showcase (*Loose Puppets*, *Mozae*, *Khayaban*), and an interactive arpeggio waveform player.
4. **270° · Contact & Lounge** — One-click copyable contact cards with toast feedback.

## Project Structure

```text
adam-office/
├── index.html          # Semantic 4-wall markup, drawers, and modals
├── css/
│   └── styles.css      # Architectural room framing, responsive breakpoints, animations
├── js/
│   ├── data.js         # Projects, band details, wall metadata, arpeggio presets
│   └── main.js         # Swipe/trackpad/hash navigation, Web Audio synth, photo persistence
├── public/
│   ├── walls/          # Drop-in room photography
│   ├── projects/       # Project cover media
│   └── audio/          # Real audio stems / tracks
├── .gitignore
└── README.md
```

## Run Locally

Serve the folder over HTTP and open it full-screen in Chrome:

```bash
npx serve .
```

Then visit the local URL printed in your terminal (typically `http://localhost:3000`).

## Deploy

This is a zero-build static site and deploys out of the box to **GitHub Pages** or **Vercel**.
