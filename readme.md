# ☀ Inti Raymi — Ray of the Sun

An original 2D optical-reflection puzzle game inspired by **Inti Raymi**, the ancient Inca Festival of the Sun celebrated in Cusco, Peru. Channel a live sunbeam through sacred courtyards using rotatable bronze mirrors, crystal beam-splitters, and timed stone gates to ignite every ceremonial brazier before sunset.

🔗 **Play Live:** [<your-live-netlify-url>](<your-live-netlify-url>)

---

## 📖 Project Overview & Objectives

Built as a solo submission for the **Festival-Based Game Development Challenge**, **Inti Raymi — Ray of the Sun** transforms a traditional cultural celebration into a tactile, physics-driven puzzle experience.

**Objectives:**
- Deliver an original, immediately playable browser game with zero download friction.
- Tie every gameplay mechanic directly to the theme of sunlight, fire, and Inca stonework.
- Achieve high visual and audio polish using **zero external assets** (100% procedural HTML5 Canvas rendering and Web Audio API synthesis).

---

## 🌞 Festival Theme & Concept

**Inti Raymi** (*"Festival of the Sun"*) is the most sacred celebration of the Inca Empire, held annually on the winter solstice (June 24) in Cusco, Peru, to honor **Inti**, the Sun God, and welcome the return of the sun. During the historical ceremony, priests used concave polished bronze mirrors to focus sunlight and kindle the sacred fire.

This game reimagines that ritual as an interactive optical puzzle:
- **Inti's Sunbeam:** A real-time 2D raycasted beam of golden light.
- **Bronze Mirrors:** Rotatable ceremonial mirrors used to redirect sunlight.
- **Ceremonial Braziers:** Sacred fire bowls that must all be illuminated simultaneously before dusk.
- **Sunset Timer:** A dynamic sky-tint and countdown representing the fading winter solstice daylight.

---

## 🎮 Game Features & Gameplay Mechanics

- **8 Handcrafted Courtyards:** Balanced progression from single-mirror alignment to multi-prism, timed-gate puzzles.
- **Real-Time Multi-Branch Raycasting:** Supports recursive reflections, beam splitting, and dynamic obstacle occlusion at 60 FPS.
- **Core Mechanics:**
  - **🟡 Bronze Mirrors:** Click/touch and drag to rotate; scroll the mouse wheel while hovering for 1.5° precision fine-tuning.
  - **⬜ Locked Silver-Stone Mirrors:** Fixed architectural mirrors that require angling movable mirrors into them.
  - **💎 Crystal Prisms:** Split a single sunbeam into two angled beams to light multiple braziers simultaneously.
  - **🧱 Sliding Stone Gates:** Moving Inca stonework that opens and closes along carved tracks.
  - **🟣 Obsidian Orbs (Traps):** Shadow hazards that absorb sunlight and drain the sunset timer **2.5× faster** while touched.
- **Strategic Hint System:** Pressing **H** or clicking **Hint** reveals a tailored clue at the cost of **-10s**, **-300 points**, and a **2-star cap** for that attempt.
- **Scoring & 3-Star Progression:** Persistent star ratings saved in `localStorage`, plus a full Level Select screen.
- **Procedural Audio & Particles:** Custom Web Audio API synthesizer (bronze chimes, brazier ignition chords, hazard zap, victory fanfare) and golden ember particle bursts.

### Controls
| Input | Action |
| :--- | :--- |
| **Click / Touch & Drag** | Rotate any bronze mirror |
| **Mouse Wheel (Hover)** | Fine-tune mirror angle (1.5° steps) |
| **`H`** | Show level hint (`-10s`, `-300 pts`) |
| **`R`** | Reset current courtyard |
| **`M`** | Toggle sound mute |
| **`Esc`** | Close active modal |

---

## 🛠️ Technology Stack & Tools

- **Core:** HTML5 Canvas, CSS3, Vanilla JavaScript (ES6 Modules)
- **Physics & Math:** Custom 2D ray-segment & ray-circle intersection engine
- **Audio:** Browser-native Web Audio API (procedural oscillator synthesis)
- **Storage:** Web `localStorage` API for star progression
- **Deployment:** Static hosting (Netlify) — zero build dependencies

---

## 🏗️ System Architecture & Project Structure

The codebase follows a clean separation of concerns between raycasting math, audio/particles, level data, and canvas rendering:

```text
inti-raymi-game/
├── index.html              # Semantic layout, HUD, and modal overlays
├── style.css               # Inca-inspired dark-gold theme and responsive UI
├── LICENSE                 # MIT License
├── README.md               # Project documentation
├── screenshots/            # Gameplay screenshots
└── src/
    ├── main.js             # Game loop, input handling, state machine, scoring
    ├── engine/
    │   ├── raycaster.js    # 2D ray-segment/circle intersection & prism splitting
    │   ├── audio.js        # Procedural Web Audio API sound synthesizer
    │   └── particles.js    # Golden ember & spark particle system
    ├── levels/
    │   └── levels.js       # 8 courtyard configurations, hints, and timers
    └── ui/
        └── renderer.js     # Canvas rendering (dynamic sunset, beams, stonework)
