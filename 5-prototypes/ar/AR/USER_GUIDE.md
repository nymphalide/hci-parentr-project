# PARENTR — AR Headset Prototype: User Guide

This document describes the PARENTR Mixed Reality (MR) headset prototype: what screens were implemented, how each feature works, how the AR interface is structured, and how to run the project locally.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [How to Run the Prototype](#2-how-to-run-the-prototype)
3. [The AR Interface: Structure & Design](#3-the-ar-interface-structure--design)
4. [Screen 1 — Home (AR HUD)](#4-screen-1--home-ar-hud)
5. [Screen 2 — Voice Log (Listening)](#5-screen-2--voice-log-listening)
6. [Screen 3 — Confirmation](#6-screen-3--confirmation)
7. [Screen 4 — Active Play (Timer)](#7-screen-4--active-play-timer)
8. [Navigation & Interaction Model](#8-navigation--interaction-model)
9. [Design Decisions](#9-design-decisions)
10. [Statement of AI Use](#10-statement-of-ai-use)

---

## 1. Project Overview

**PARENTR** is a parenting activity tracking application designed for three platforms: Smartwatch, Mobile, and Mixed Reality (MR) headset. This document covers the **MR headset** prototype.

The AR prototype simulates what a parent would see when wearing a Mixed Reality headset (such as Meta Quest 3 or Xreal Air) while caring for their child. The application overlays a semi-transparent heads-up display (HUD) on top of the parent's real-world view, allowing them to track and log their child's activities without interrupting their routine.

**Target device:** Meta Quest 3 / Xreal Air AR Glasses  
**Interaction paradigm:** Voice commands + gaze selection + pinch gestures  
**Core app purpose:** Log child activities (meals, naps, play sessions) hands-free

---

## 2. How to Run the Prototype

### Prerequisites

- [Node.js](https://nodejs.org/) version 18 or newer
- npm (included with Node.js)

### Steps

```
1. Open a terminal and navigate to the AR folder:
   cd "path\to\ioc proiect\AR"

2. Install dependencies (first time only):
   npm install

3. Start the development server:
   npm run dev

4. Open the browser at the address shown in the terminal:
   http://localhost:5173/
   (or the next available port, e.g. 5174/)
```

### Build for production

```
npm run build
```

The output will be in the `dist/` folder, ready to be hosted on any static file server.

---

## 3. The AR Interface: Structure & Design

### Viewport

The prototype is displayed as a **960 × 540 px (16:9)** panel that simulates the field of view of an AR headset. The aspect ratio and proportions are chosen to approximate the display area of devices like the Meta Quest 3 or Xreal Air.

### Simulated Camera Feed

The background of the viewport simulates a **live camera feed** of a domestic environment. It is created entirely with CSS gradients:

- A warm indoor scene with beige/brown wall tones
- A window area on the left side with a light bloom effect
- A subtle floor-to-wall transition at approximately 56% height
- A vignette effect on the edges to simulate the curvature of headset lenses
- Subtle horizontal scan lines to reinforce the AR display aesthetic

This background remains constant across all screens, simulating the continuous camera passthrough that AR headsets provide.

### Persistent HUD Bar

A **top status bar** is always visible regardless of which screen is active. It displays:

- **Time:** `10:42` (static in the prototype, would be live in production)
- **PARENTR** brand label
- **WiFi icon** — network connectivity indicator
- **Signal bars** — cellular/wireless signal strength
- **Battery icon** — headset battery level
- **Settings icon** — access to app settings

### Corner AR Tracking Markers

Four small teal bracket markers appear at the corners of the viewport. These simulate the **spatial anchoring indicators** that AR headsets display to show that the virtual overlay is locked to the physical environment.

### Glassmorphism Panels

All interactive content appears inside **floating semi-transparent panels** with:

- Dark semi-transparent background (`rgba(15, 15, 30, 0.60)`)
- `backdrop-filter: blur(22px)` — the real-world background blurs behind panels
- Subtle white border (`rgba(255, 255, 255, 0.18)`)
- Drop shadow for perceived depth

This design mimics how AR UIs appear as floating panes in front of the real world.

---

## 4. Screen 1 — Home (AR HUD)

**Route:** `/`

The Home screen is the default view that appears when the parent starts the app or returns from another screen. It contains two floating panels arranged side by side.

### Child Info Panel (left)

Displays the current status of the child being monitored:

- **Child avatar and name:** "Luca" with an emoji avatar inside a teal-accented circle
- **Live activity:** "Currently: Free play" — the current detected or logged activity
- **Live indicator:** A pulsing green dot labeled "Live" shows real-time monitoring is active
- **Upcoming schedule:** A tappable row showing the next event: "Next: Nap at 2:00 PM" with a time countdown ("1h 18m"). Tapping this row navigates to the Active Play screen.
- **Previous activity:** "Lunch at 12:30 PM — done" shown in muted text
- **Location:** "Home · Living room" shown with a map pin icon

### Voice Action Panel (right)

Contains the primary logging interaction:

- **Microphone button:** A large teal circular button. In the headset, the parent would activate this by pinching their fingers together (pinch gesture). Tapping it in the prototype navigates to the Voice Log screen.
- **Pulse animation:** A concentric ring pulses outward from the mic button, indicating the app is ready to listen.
- **Hint label:** A small semi-transparent label reads: `Pinch to log · say "Hey PARENTR"` — reminding the user of the two available activation methods.
- **Gaze reticle:** A small three-element crosshair (line — dot — line) at the bottom of this area indicates the center of the user's gaze, simulating the cursor used in gaze-based AR interaction.

---

## 5. Screen 2 — Voice Log (Listening)

**Route:** `/listening`

This screen appears after the parent activates voice logging. It provides visual feedback that the headset microphone is active.

### What is displayed

- **"Listening..." label** with two flanking animated green dots — these pulse alternately to indicate active audio capture
- **Microphone icon** inside a teal-tinted circle with an outward-expanding pulse ring, reinforcing that the mic is open
- **Animated waveform:** Seven vertical bars of varying base heights animate up and down continuously, each bar on a slightly delayed phase, creating a fluid waveform that represents the incoming audio
- **Live transcription text:** Below the waveform, the recognized speech appears in real time: `"Luca, dinner, refused vegetables"` — showing the parent what the system has understood so far
- **Processing label:** A muted line reads `Processing via voice AI...` indicating that the speech is being analyzed

### Automatic progression

After **4 seconds**, the screen automatically navigates to the Confirmation screen. This simulates the natural pause after the parent finishes speaking, at which point the system finalizes the transcription and confirms the log.

---

## 6. Screen 3 — Confirmation

**Route:** `/confirmation`

The Confirmation screen provides positive feedback that the activity has been logged successfully.

### What is displayed

- **Animated checkmark:** A circle with a green checkmark scales in using a spring animation when the screen appears, giving a satisfying tactile feel even without physical haptics
- **Background glow:** A soft green radial glow expands behind the panel on entry, simulating the peripheral visual feedback an AR headset could provide for positive confirmation
- **Success message:** Bold white text reads `Logged successfully`
- **Entry summary:** Muted text below confirms what was recorded: `dinner — refused vegetables`
- **Undo button:** A small arrow icon labeled `Undo` at the bottom of the panel. Tapping it navigates back to the Home screen, discarding the logged entry. In production, this would delete the most recent database entry.
- **Edge pulse animation:** On entry, a teal border briefly pulses across the edges of the entire viewport. This simulates a **haptic feedback confirmation** — the AR headset would vibrate the frame against the user's head at this moment to confirm the action without requiring them to look at the screen.

---

## 7. Screen 4 — Active Play (Timer)

**Route:** `/active-play`

The Active Play screen is used when the parent wants to time a specific activity — a play session, outdoor walk, or feeding routine. It contains two floating panels side by side.

### Timer Panel (left)

- **Activity header:** Shows the Puzzle icon (representing play), activity name `Active Play`, and the child's name `Luca · Free play session`
- **Paused badge:** When the session is paused, a red badge labeled `Paused` appears in the header
- **Circular progress ring:** An SVG circle tracks how much of a 15-minute session has elapsed. The teal arc grows clockwise as time passes.
- **Timer display:** Inside the circle, the elapsed time is shown in `MM:SS` format. The timer starts at `15:00` and counts down.
- **Pause / Resume button:** A semi-transparent button that toggles between Pause and Resume states. The icon switches between a pause icon and a play icon accordingly.
- **End button:** A red-tinted button that stops the session and navigates back to the Home screen.

### Gesture Hints Panel (right)

A secondary panel presents three interaction reminders specific to AR headset use:

| Icon | Instruction |
|------|-------------|
| 👁️ | Gaze at button to select |
| 🤏 | Pinch to activate |
| 🗣️ | Say "pause" or "stop session" |

This panel serves an educational purpose for new users learning the AR interaction model. The hint text at the bottom also updates dynamically: when the session is paused it shows `Say 'resume' or pinch to continue`, and when active it shows `Pinch to pause · Look at End to stop`.

---

## 8. Navigation & Interaction Model

### In the prototype (browser)

Navigation is done through the four buttons displayed below the AR viewport:

| Button | Destination |
|--------|-------------|
| 1. Home | `/` — Main HUD |
| 2. Voice Log | `/listening` — Listening screen |
| 3. Confirm | `/confirmation` — Success screen |
| 4. Active Play | `/active-play` — Timer screen |

Screen transitions also happen automatically:
- Tapping the mic button on Home → navigates to Voice Log
- After 4 seconds on Voice Log → navigates to Confirmation
- Tapping "Undo" on Confirmation → navigates to Home
- Tapping "End" on Active Play → navigates to Home
- Tapping the upcoming event row on Home → navigates to Active Play

### In the actual AR headset (production intent)

The prototype is designed to reflect the following real-world interaction model:

| Action | Result |
|--------|--------|
| **Gaze** at a button | Focuses the element (highlighted border) |
| **Pinch** (index + thumb) | Activates the focused element |
| Voice: `"Hey PARENTR"` | Opens Voice Log from any screen |
| Voice: `"pause"` | Pauses active timer |
| Voice: `"stop session"` | Ends active timer |
| Voice: `"undo"` | Reverts last log on Confirmation screen |

---

## 9. Design Decisions

### Why glassmorphism panels?

In AR, UI elements must be readable over any real-world background, which can range from bright outdoor scenes to dim indoor lighting. Semi-transparent panels with blur achieve readability in both contexts: they add enough contrast to read text while remaining visually lightweight so they do not occlude important real-world information.

### Why a 16:9 viewport?

Devices like the Meta Quest 3 and Xreal Air have a roughly 16:9 visible display area. Using this aspect ratio for the prototype gives a realistic sense of the spatial layout the parent would experience while wearing the headset.

### Why keep the same PARENTR color palette?

Consistency across platforms (Smartwatch, AR, Mobile) is a deliberate HCI principle. The teal `#5B8C85`, success green `#78A083`, and alert red `#D97777` are shared across all three prototypes so that a parent who switches between devices can immediately recognize the visual language of PARENTR without relearning the interface.

### Why voice + gaze + pinch?

This combination covers the three standard AR interaction modalities:

- **Gaze** is the lowest-effort primary cursor — it requires no hand movement
- **Pinch** is the standard AR confirmation gesture, available on all major headset platforms
- **Voice** enables fully hands-free operation, which is critical for parents whose hands are occupied

---

## 10. Statement of AI Use

This prototype was built with the assistance of **Claude (Anthropic)** via Claude Code.

**What AI was used for:**

- Generating the full React + TypeScript + Vite project structure
- Writing all screen components (`Home.tsx`, `Listening.tsx`, `Confirmation.tsx`, `ActivePlay.tsx`)
- Writing the AR viewport wrapper (`Root.tsx`) including the simulated camera feed and HUD
- Styling decisions (glassmorphism values, gradient parameters for the room background)
- This documentation file

**What was verified and directed by the student:**

- Screen content and feature requirements (derived from the PARENTR project brief)
- Design direction: simulated camera feed background, glassmorphism panels, 16:9 aspect ratio
- Consistency with the Smartwatch prototype (same color palette, same 4 screens, same app flow)
- Choice of AR interaction model (gaze + pinch + voice)
- Review and approval of all generated screenshots before finalizing

**AI tool used:** Claude Sonnet 4.6 via Claude Code CLI  
**Prompts and conversation:** Available on request.

---

*PARENTR AR Prototype — Faculty of Computer Science, UAIC — HCI Project, 2026*
