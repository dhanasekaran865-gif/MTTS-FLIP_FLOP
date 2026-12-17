# MTTS MEMORY MISSION

**Flip. Discover. Learn.**  
*An interactive image-to-image memory & learning game created for the IEEE Microwave Theory and Technology Society (MTTS) Club stall.*

## Overview

**MTTS Memory Mission** introduces first-year engineering students to essential microwave and electronic components through pure image-to-image matching, a cinematic match-reveal celebration, beginner-friendly explanations, and a 3-question knowledge finale.

### Key Features

- **Image-to-Image Memory Grid (4×4 / 16 Cards):** Match identical component photographs across 8 pairs.
- **Cinematic Match Celebration:** Every match enlarges both photos side-by-side with neon energy waves, particle bursts, a holographic scan sweep, and plain-English explanations (*What is it? How does it work? Where is it used?*).
- **90-Second Stall Timer:** Starts on the first card flip and automatically pauses during educational reveals and the quiz.
- **Final 3-Question Knowledge Test:** Tests 3 components encountered during the round with instant feedback and beginner-friendly explanations.
- **100% Offline Ready:** All React/Vite assets, fonts (`@fontsource`), 16 component photographs, and 8 `.wav` sound effects are bundled locally with zero backend or internet dependency.

## Quick Setup & Launch

1. **Install dependencies** (requires Node.js 18+):
   ```bash
   npm install
   ```

2. **Run in development mode** (great for testing on a laptop):
   ```bash
   npm run dev
   ```
   Open the local URL shown in the terminal (typically `http://localhost:5173`).

3. **Build & preview offline production bundle** (recommended for the college stall):
   ```bash
   npm run build
   npm run preview
   ```
   Use the **Full Screen** button in the top-right bar (or `F11`) for stall kiosk display.

## Live Deployment & Stall QR Code

- **Live URL (GitHub Pages):** https://dhanasekaran865-gif.github.io/MTTS-FLIP_FLOP/
- **Printable Stall QR Assets:** Located in `stall-qr/`:
  - `stall-qr/mtts-memory-mission-qr.png` (high-res QR image)
  - `stall-qr/mtts-memory-mission-qr.svg` (vector QR)
  - `stall-qr/mtts-stall-poster.html` (printable stall poster)

## Customizing the Club Logo & Component Photos

- **Club Logo:** Replace `public/images/mtts-logo.svg` with your official MTTS Club logo (keep the same filename, or update the path in `src/components/TopBar.jsx` and `src/components/HomeScreen.jsx`).
- **Component Photos:** Component photographs are stored under `public/images/<component-id>/` and configured via `image` in `src/data/components.js`:
  - `satellite-dish`
  - `radar-antenna`
  - `led`
  - `resistor`
  - `diode`
  - `capacitor`
  - `transistor`
  - `waveguide`
- **Sound Effects:** Bundled `.wav` files are stored in `public/sounds/` and can be muted/unmuted anytime via the top-right **Sound** button.

## Project Structure

```text
public/
  images/
    mtts-logo.svg
    satellite-dish/ radar-antenna/ led/ resistor/ diode/ capacitor/ transistor/ waveguide/
  sounds/
    flip.wav match.wav mismatch.wav reveal.wav click.wav quiz-correct.wav quiz-wrong.wav victory.wav
src/
  components/   HomeScreen, GameBoard, MemoryCard, MatchCelebration, ComponentInfo,
                QuizScreen, ResultsScreen, TimeUpScreen, Timer, ScoreBoard, TopBar, RadarBackground
  data/         components.js, questions.js
  styles/       global.css, animations.css, components.css
  utils/        shuffle.js, scoring.js, gameLogic.js, soundManager.js
```
