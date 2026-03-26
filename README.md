# PitchIQ — Football Intelligence PWA

A luxury dark-cinematic progressive web app for personalised football training.

## Project structure

```
pitchiq-pwa/
├── index.html          ← Single-file SPA shell (all screens, CSS, inline JS)
├── sw.js               ← Service worker (cache-first, offline, push notifications)
├── manifest.json       ← PWA manifest (11 icon sizes, 2 shortcuts)
├── pitchiq-logo.svg    ← Full logo system (mark, mono, sized variants)
├── icons/              ← App icons (all sizes, SVG — convert to PNG for production)
│   ├── icon-32.png     ← (SVG content — rename .svg or convert)
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   ├── icon-512.png
│   ├── icon-maskable-192.png
│   └── icon-maskable-512.png
├── screenshots/        ← PWA store screenshots (replace with real screenshots)
│   ├── screen-hub.png
│   └── screen-drills.png
└── js/
    ├── app-main.js     ← Bootstrap, profile persistence, SW update UX
    ├── core.js         ← Gamification: XP, hearts, levels, streaks, state
    ├── data-questions.js ← 50-question football IQ bank (5 categories)
    ├── data-drills.js  ← Position-specific drill definitions
    ├── drills.js       ← Quiz engine: render, score, feedback, completion
    └── hub.js          ← Hub screen logic, greeting, shortcut URL params
```

## Getting started

### Local development
```bash
# Any static server works — Python built-in:
python3 -m http.server 8080

# Or Node:
npx serve .

# Open http://localhost:8080
```

### Deploy to GitHub Pages
```bash
# 1. Push entire folder to a GitHub repo
# 2. Settings → Pages → Deploy from branch (main / root)
# 3. Your PWA is live at https://username.github.io/pitchiq-pwa/
```

### Convert SVG icons to PNG (recommended for production)
```bash
# Using Inkscape (batch):
for f in icons/icon-*.svg; do
  inkscape "$f" --export-type=png --export-filename="${f%.svg}.png"
done

# Or using sharp (Node):
npm install sharp
node -e "
const sharp = require('sharp');
const sizes = [32,72,96,128,144,152,192,384,512];
sizes.forEach(s => sharp('icons/icon-'+s+'.svg').resize(s,s).png().toFile('icons/icon-'+s+'.real.png'));
"
```

## Audio tracks

Add CDN URLs to the `TRACKS` object in `index.html` (~line 2392):

```js
const TRACKS = {
  onboarding: 'https://cdn.example.com/run-free.mp3',
  home:       'https://cdn.example.com/epic-electronic.mp3',
  drills:     'https://cdn.example.com/tense-electronic.mp3',
  analysis:   'https://cdn.example.com/reflective-electronic.mp3',
  fallback:   'https://cdn.example.com/futuristic-underscore.mp3',
};
```

Track credits:
- **Run Free** — Alex-Productions (CC BY 3.0)
- **Epic Electronic / Tense Electronic / Reflective Electronic** — Theatre Of Delays
- **Futuristic Underscore** — Pixabay (royalty-free)

## Extending with real JS modules

All module scripts are loaded in `index.html`:
```html
<script src="js/core.js"          type="module" defer></script>
<script src="js/data-questions.js" type="module" defer></script>
<script src="js/data-drills.js"    type="module" defer></script>
<script src="js/drills.js"         type="module" defer></script>
<script src="js/hub.js"            type="module" defer></script>
<script src="js/app-main.js"       type="module" defer></script>
```

### Global API (from index.html inline script)
```js
window.pitchIQ.showScreen('screen-hub')      // navigate
window.pitchIQ.showToast('Message', 2600)    // toast notification
window.pitchIQ.launchConfetti(40)             // celebration
window.pitchIQ.loseHeart()                   // remove one heart
window.pitchIQ.updateXP(xp, maxXP, level)   // refresh XP display
window.pitchIQ.animateAnalysisBars(data)     // animate analysis screen
window.audioManager.mute()                   // mute all audio
window.coreAPI.addXP(amount)                 // add XP + save state
window.coreAPI.completeDrill(correct, total) // record drill result
```

## Browser support

| Browser | Support |
|---------|---------|
| Chrome 90+ | Full |
| Safari 15+ (iOS) | Full |
| Firefox 89+ | Full |
| Samsung Internet | Full |
| Edge 90+ | Full |

## Screen sizes tested

- 320×568 (iPhone SE 1st gen)
- 375×667 (iPhone 8)
- 390×844 (iPhone 14)
- 430×932 (iPhone 14 Plus)
- 360×800 (Android mid-range)
- 412×915 (Pixel 7)
- 768×1024 (iPad)
- 1024×1366 (iPad Pro)
- 1280×800 (Desktop)
- 1920×1080 (Full HD desktop)

## Bug fixes applied (QA pass)

1. `animateCounter` — fixed broken `gsap.fromTo({obj})` API call
2. `animateAnalysisBars` — same fix + staggered delays per bar
3. Duplicate nav hover listeners removed
4. `#audio-toggle` duplicate `border` declarations cleaned
5. `btn-result-retry` wired to restart drills
6. DOB wheel scroll index clamped to prevent out-of-bounds
7. Age-group badge update no longer wipes inner SVG icon
8. `screen-body` bottom padding fixed for iOS safe area + nav
9. `pro-pulse::after` border-radius fixed from circle to pill
10. Full responsive CSS added (360px → 1920px)

