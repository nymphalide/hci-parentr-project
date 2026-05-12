# PARENTR — Comprehensive User Guide

Welcome to the PARENTR ecosystem. This guide covers the user manuals for our three platforms: the Mixed Reality (MR) Headset Prototype, the Smartwatch App, and the Mobile App. 

---

## Table of Contents

**Part 1: AR Headset Prototype**
1. [Project Overview](#1-project-overview)
2. [How to Run the Prototype](#2-how-to-run-the-prototype)
3. [The AR Interface: Structure & Design](#3-the-ar-interface-structure--design)
4. [Screen 1 — Home (AR HUD)](#4-screen-1--home-ar-hud)
5. [Screen 2 — Voice Log (Listening)](#5-screen-2--voice-log-listening)
6. [Screen 3 — Confirmation](#6-screen-3--confirmation)
7. [Screen 4 — Active Play (Timer)](#7-screen-4--active-play-timer)
8. [Navigation & Interaction Model](#8-navigation--interaction-model)
9. [Design Decisions](#9-design-decisions)

**Part 2: Smartwatch App**
1. [The Home Screen: Your Daily Overview](#1-the-home-screen-your-daily-overview)
2. [Voice Logging: Hands-Free Tracking](#2-voice-logging-hands-free-tracking)
3. [Confirming Your Logs](#3-confirming-your-logs)
4. [Active Play: Tracking Sessions](#4-active-play-tracking-sessions)

**Part 3: Mobile App**
1. [The Home Screen: Your Daily Overview](#1-the-home-screen-your-daily-overview-1)
2. [Quick Log: One-Tap Tracking](#2-quick-log-one-tap-tracking)
3. [Activity Browser: Play Together](#3-activity-browser-play-together)
4. [Family Handoff: Share With Your Care Team](#4-family-handoff-share-with-your-care-team)
5. [Easy Mode: Simple, Calm, And Always Available](#5-easy-mode-simple-calm-and-always-available)

**Part 4: Statement of AI Use**
* [AI Tools and Prompts Used](#ai-tools-and-prompts-used)

---

## Part 1: AR Headset Prototype

This section describes the PARENTR Mixed Reality (MR) headset prototype: what screens were implemented, how each feature works, how the AR interface is structured, and how to run the project locally.

### 1. Project Overview

**PARENTR** is a parenting activity tracking application designed for three platforms: Smartwatch, Mobile, and Mixed Reality (MR) headset. This document covers the **MR headset** prototype.

The AR prototype simulates what a parent would see when wearing a Mixed Reality headset (such as Meta Quest 3 or Xreal Air) while caring for their child. The application overlays a semi-transparent heads-up display (HUD) on top of the parent's real-world view, allowing them to track and log their child's activities without interrupting their routine.

**Target device:** Meta Quest 3 / Xreal Air AR Glasses  
**Interaction paradigm:** Voice commands + gaze selection + pinch gestures  
**Core app purpose:** Log child activities (meals, naps, play sessions) hands-free

### 2. How to Run the Prototype

**Prerequisites**
- Node.js version 18 or newer
- npm (included with Node.js)

**Steps**
1. Open a terminal and navigate to the AR folder:
   `cd "path\to\ioc proiect\AR"`
2. Install dependencies (first time only):
   `npm install`
3. Start the development server:
   `npm run dev`
4. Open the browser at the address shown in the terminal:
   `http://localhost:5173/` (or the next available port, e.g. 5174/)

**Build for production**
`npm run build`
The output will be in the `dist/` folder, ready to be hosted on any static file server.

### 3. The AR Interface: Structure & Design

**Viewport**
The prototype is displayed as a **960 × 540 px (16:9)** panel that simulates the field of view of an AR headset. The aspect ratio and proportions are chosen to approximate the display area of devices like the Meta Quest 3 or Xreal Air.

**Simulated Camera Feed**
The background of the viewport simulates a **live camera feed** of a domestic environment. It is created entirely with CSS gradients:
- A warm indoor scene with beige/brown wall tones
- A window area on the left side with a light bloom effect
- A subtle floor-to-wall transition at approximately 56% height
- A vignette effect on the edges to simulate the curvature of headset lenses
- Subtle horizontal scan lines to reinforce the AR display aesthetic

This background remains constant across all screens, simulating the continuous camera passthrough that AR headsets provide.

**Persistent HUD Bar**
A **top status bar** is always visible regardless of which screen is active. It displays:
- **Time:** `10:42` (static in the prototype, would be live in production)
- **PARENTR** brand label
- **WiFi icon** — network connectivity indicator
- **Signal bars** — cellular/wireless signal strength
- **Battery icon** — headset battery level
- **Settings icon** — access to app settings

**Corner AR Tracking Markers**
Four small teal bracket markers appear at the corners of the viewport. These simulate the **spatial anchoring indicators** that AR headsets display to show that the virtual overlay is locked to the physical environment.

**Glassmorphism Panels**
All interactive content appears inside **floating semi-transparent panels** with:
- Dark semi-transparent background (`rgba(15, 15, 30, 0.60)`)
- `backdrop-filter: blur(22px)` — the real-world background blurs behind panels
- Subtle white border (`rgba(255, 255, 255, 0.18)`)
- Drop shadow for perceived depth

This design mimics how AR UIs appear as floating panes in front of the real world.

### 4. Screen 1 — Home (AR HUD)

**Route:** `/`

The Home screen is the default view that appears when the parent starts the app or returns from another screen. It contains two floating panels arranged side by side.

**Child Info Panel (left)**
Displays the current status of the child being monitored:
- **Child avatar and name:** "Luca" with an emoji avatar inside a teal-accented circle
- **Live activity:** "Currently: Free play" — the current detected or logged activity
- **Live indicator:** A pulsing green dot labeled "Live" shows real-time monitoring is active
- **Upcoming schedule:** A tappable row showing the next event: "Next: Nap at 2:00 PM" with a time countdown ("1h 18m"). Tapping this row navigates to the Active Play screen.
- **Previous activity:** "Lunch at 12:30 PM — done" shown in muted text
- **Location:** "Home · Living room" shown with a map pin icon

**Voice Action Panel (right)**
Contains the primary logging interaction:
- **Microphone button:** A large teal circular button. In the headset, the parent would activate this by pinching their fingers together (pinch gesture). Tapping it in the prototype navigates to the Voice Log screen.
- **Pulse animation:** A concentric ring pulses outward from the mic button, indicating the app is ready to listen.
- **Hint label:** A small semi-transparent label reads: `Pinch to log · say "Hey PARENTR"` — reminding the user of the two available activation methods.
- **Gaze reticle:** A small three-element crosshair (line — dot — line) at the bottom of this area indicates the center of the user's gaze, simulating the cursor used in gaze-based AR interaction.

### 5. Screen 2 — Voice Log (Listening)

**Route:** `/listening`

This screen appears after the parent activates voice logging. It provides visual feedback that the headset microphone is active.

**What is displayed**
- **"Listening..." label** with two flanking animated green dots — these pulse alternately to indicate active audio capture
- **Microphone icon** inside a teal-tinted circle with an outward-expanding pulse ring, reinforcing that the mic is open
- **Animated waveform:** Seven vertical bars of varying base heights animate up and down continuously, each bar on a slightly delayed phase, creating a fluid waveform that represents the incoming audio
- **Live transcription text:** Below the waveform, the recognized speech appears in real time: `"Luca, dinner, refused vegetables"` — showing the parent what the system has understood so far
- **Processing label:** A muted line reads `Processing via voice AI...` indicating that the speech is being analyzed

**Automatic progression**
After **4 seconds**, the screen automatically navigates to the Confirmation screen. This simulates the natural pause after the parent finishes speaking, at which point the system finalizes the transcription and confirms the log.

### 6. Screen 3 — Confirmation

**Route:** `/confirmation`

The Confirmation screen provides positive feedback that the activity has been logged successfully.

**What is displayed**
- **Animated checkmark:** A circle with a green checkmark scales in using a spring animation when the screen appears, giving a satisfying tactile feel even without physical haptics
- **Background glow:** A soft green radial glow expands behind the panel on entry, simulating the peripheral visual feedback an AR headset could provide for positive confirmation
- **Success message:** Bold white text reads `Logged successfully`
- **Entry summary:** Muted text below confirms what was recorded: `dinner — refused vegetables`
- **Undo button:** A small arrow icon labeled `Undo` at the bottom of the panel. Tapping it navigates back to the Home screen, discarding the logged entry. In production, this would delete the most recent database entry.
- **Edge pulse animation:** On entry, a teal border briefly pulses across the edges of the entire viewport. This simulates a **haptic feedback confirmation** — the AR headset would vibrate the frame against the user's head at this moment to confirm the action without requiring them to look at the screen.

### 7. Screen 4 — Active Play (Timer)

**Route:** `/active-play`

The Active Play screen is used when the parent wants to time a specific activity — a play session, outdoor walk, or feeding routine. It contains two floating panels side by side.

**Timer Panel (left)**
- **Activity header:** Shows the Puzzle icon (representing play), activity name `Active Play`, and the child's name `Luca · Free play session`
- **Paused badge:** When the session is paused, a red badge labeled `Paused` appears in the header
- **Circular progress ring:** An SVG circle tracks how much of a 15-minute session has elapsed. The teal arc grows clockwise as time passes.
- **Timer display:** Inside the circle, the elapsed time is shown in `MM:SS` format. The timer starts at `15:00` and counts down.
- **Pause / Resume button:** A semi-transparent button that toggles between Pause and Resume states. The icon switches between a pause icon and a play icon accordingly.
- **End button:** A red-tinted button that stops the session and navigates back to the Home screen.

**Gesture Hints Panel (right)**
A secondary panel presents three interaction reminders specific to AR headset use:
- 👁️ Gaze at button to select
- 🤏 Pinch to activate
- 🗣️ Say "pause" or "stop session"

This panel serves an educational purpose for new users learning the AR interaction model. The hint text at the bottom also updates dynamically: when the session is paused it shows `Say 'resume' or pinch to continue`, and when active it shows `Pinch to pause · Look at End to stop`.

### 8. Navigation & Interaction Model

**In the prototype (browser)**
Navigation is done through the four buttons displayed below the AR viewport:
- **1. Home:** `/` — Main HUD
- **2. Voice Log:** `/listening` — Listening screen
- **3. Confirm:** `/confirmation` — Success screen
- **4. Active Play:** `/active-play` — Timer screen

Screen transitions also happen automatically:
- Tapping the mic button on Home → navigates to Voice Log
- After 4 seconds on Voice Log → navigates to Confirmation
- Tapping "Undo" on Confirmation → navigates to Home
- Tapping "End" on Active Play → navigates to Home
- Tapping the upcoming event row on Home → navigates to Active Play

**In the actual AR headset (production intent)**
The prototype is designed to reflect the following real-world interaction model:
- **Gaze** at a button: Focuses the element (highlighted border)
- **Pinch** (index + thumb): Activates the focused element
- **Voice:** `"Hey PARENTR"`: Opens Voice Log from any screen
- **Voice:** `"pause"`: Pauses active timer
- **Voice:** `"stop session"`: Ends active timer
- **Voice:** `"undo"`: Reverts last log on Confirmation screen

### 9. Design Decisions

**Why glassmorphism panels?**
In AR, UI elements must be readable over any real-world background, which can range from bright outdoor scenes to dim indoor lighting. Semi-transparent panels with blur achieve readability in both contexts: they add enough contrast to read text while remaining visually lightweight so they do not occlude important real-world information.

**Why a 16:9 viewport?**
Devices like the Meta Quest 3 and Xreal Air have a roughly 16:9 visible display area. Using this aspect ratio for the prototype gives a realistic sense of the spatial layout the parent would experience while wearing the headset.

**Why keep the same PARENTR color palette?**
Consistency across platforms (Smartwatch, AR, Mobile) is a deliberate HCI principle. The teal `#5B8C85`, success green `#78A083`, and alert red `#D97777` are shared across all three prototypes so that a parent who switches between devices can immediately recognize the visual language of PARENTR without relearning the interface.

**Why voice + gaze + pinch?**
This combination covers the three standard AR interaction modalities:
- **Gaze** is the lowest-effort primary cursor — it requires no hand movement
- **Pinch** is the standard AR confirmation gesture, available on all major headset platforms
- **Voice** enables fully hands-free operation, which is critical for parents whose hands are occupied

---

## Part 2: Smartwatch App


### 1. The Home Screen: Your Daily Overview
When you raise your wrist, you will see your main dashboard. This screen is designed to give you what you need at a glance.
* **Time:** A large digital clock keeps you grounded in the present moment.
* **Up Next:** Just below the time, a small clock icon shows your upcoming scheduled event (for example, "Next: Nap at 2 PM"). Tapping this area allows you to view or start the upcoming activity.
* **Quick Log:** At the bottom of the screen, you will find a prominent microphone icon. Tap this button whenever you need to quickly log an event, meal, or diaper change using your voice.

### 2. Voice Logging: Hands-Free Tracking
Parenting requires both hands. The voice log feature allows you to record updates without typing.
* **Recording:** After tapping the microphone on the Home Screen, the app will immediately start listening.
* **Visual Feedback:** A pulsing audio waveform will appear on the screen to confirm that your voice is being captured.
* **Live Transcription:** As you speak, the app will transcribe your words directly onto the screen (for example, "Luca, dinner, refused vegetables"). Speak naturally, and the app will organize the details for you. The app will automatically process the log once you stop speaking.

### 3. Confirming Your Logs
Peace of mind is important. After the app processes your voice log, you will see a confirmation screen.
* **Success State:** A large green checkmark will appear, and you will feel a subtle haptic pulse on your wrist, confirming that the entry was saved successfully.
* **Summary:** A short text summary of what was recorded will be displayed below the checkmark.
* **Undo Option:** If the transcription is incorrect or you change your mind, simply tap the "Undo" arrow at the bottom of the screen to delete the log and try again.

### 4. Active Play: Tracking Sessions
When you are engaged in a physical activity or a specific routine, you can use the active session tracker.
* **Timer:** A clear digital timer runs in the center of the screen, helping you keep track of how long the current session has lasted.
* **Activity Icon:** An icon at the top of the screen indicates the type of activity currently being tracked.
* **Controls:** You have two easily accessible buttons at the bottom of the screen. Tap "Pause" if you need to take a quick break, and tap "Resume" when you are ready to continue. When the activity is entirely finished, tap "End" to save the session and return to your Home Screen.

Take your time getting to know the app. It is here to support your daily routines quietly and reliably.

---

## Part 3: Mobile App

Welcome to PARENTR. This guide will help you navigate your mobile app, designed to make logging, reviewing, and sharing your child's daily routine simple, calm, and always one-handed.

### 1. The Home Screen: Your Daily Overview
When you open PARENTR on your phone, the first thing you will see is the daily overview. This screen is designed to give you everything that matters in a single glance.
* **Overview header:** At the top of the screen, you will see "Overview" with the child's name and the current time, so you always know how fresh the information is.
* **Status cards:** Three calm cards show your child's most recent meal, most recent nap, and current mood. Each card shows a short time, never a long history, so you can read it in a second.
* **Up Next:** Just below the status cards, a small card shows the next scheduled item (for example, "Next · Snack at 10:30 AM"). Tapping this card opens the day's schedule in more detail.
* **Weekly trends:** A small chart at the bottom of the overview shows the last seven days of meals, naps, and mood, so you can spot patterns without doing any work.
* **Quick log:** At the very bottom of the screen, a large sage-green "+ Quick log" button is positioned within thumb reach. Tap it whenever you need to record an event.

### 2. Quick Log: One-Tap Tracking
Parenting rarely waits for a free moment. The quick log screen is built so that recording a meal, nap, diaper change, or mood takes one tap and no typing.
* **Event picker:** When the quick log screen opens, you will see a 2 × 2 grid of large, easy-to-hit cards: Meal, Nap, Diaper, and Mood. Tap the card that matches what just happened.
* **Temperature:** If you need to log a temperature (especially helpful when a caregiver notices the child feels warm), a separate row below the grid lets you tap "Temperature" and choose from "slightly warm," "warm," or "hot."
* **Voice mode:** If your hands are not free, you can say something like "Luca, breakfast, finished." The app listens, transcribes, and saves the log without any taps.
* **Confirmation and Undo:** Whichever method you use, a soft green strip appears at the bottom of the screen confirming what was saved (for example, "Logged: breakfast — finished"). If the log is wrong, tap the "Undo" link on the right of that strip to remove it instantly.

### 3. Activity Browser: Play Together
When you have a free ten or fifteen minutes and want to do something with your child, the activity browser suggests calm, age-appropriate options.
* **Filters:** At the top of the screen, small chips let you narrow the list — "With blocks," "With cards," "Words," or "All." Tap a chip to focus on the kind of activity you have time and props for.
* **In-progress card:** If someone in the care team has already started an activity (for example, "Counting blocks · started 7:45 AM · with Andrei"), it appears as a highlighted card at the top of the list with a "Mark as done" button.
* **Suggested activities:** Below the in-progress card, a short list of suggestions appears. Each card shows the activity name, the approximate duration, the materials needed (such as physical blocks or picture cards), and a sage "Start" button.
* **Schedule for later:** Each card also has a small "Schedule for later" link if now is not the right moment. Scheduled activities reappear in the Up Next card on your home screen.

### 4. Family Handoff: Share With Your Care Team
PARENTR is built for shared parenting. The family handoff screen lets you share today's summary with another member of the care team in a single tap.
* **Today's summary:** At the top of the screen, you will see a small preview of today's overview — the same three lines from your home screen, so you know exactly what you are about to share.
* **Care team list:** Below the summary, the people you share the account with appear as a list (for example, "Maria (grandmother)" and "Andrei (parent)"). Tap a name to select the recipient. A sage checkmark confirms your choice.
* **Hand off:** At the bottom of the screen, a sage button reads "Hand off to Maria" (or whichever care team member you selected). Tap it once. The recipient sees the same summary on their phone instantly.
* **Helper text:** A short line of gray text below the button reminds you that the recipient sees the same summary you do, so you never have to wonder whether the data arrived.

### 5. Easy Mode: Simple, Calm, And Always Available
Easy mode is a simplified version of PARENTR designed for grandparents, babysitters, and anyone who wants the essentials only. Easy mode uses larger text, fewer buttons, and a maximum of three actions per screen.
* **The child at a glance:** The top of the screen shows the child's name in large type, with a one-line status below ("calm · just napped"). No tabs, no menus, no scrolling required.
* **One clear card:** A single large card shows what is happening next — for example, "Next: snack at 10:30 AM" — with the most recent meal listed below it. This is the only thing on the screen that needs attention.
* **One-tap call:** A wide dusty-red button near the bottom of the screen reads "Call Elena" (or whichever parent the account is set up to reach). Tap it once and the call begins — no menu, no contact list, no confirmation prompt. This is the emergency action and the only red element in the entire app.
* **Helper text:** A short reassurance below the button reads, "One tap. Elena answers right away." It is there so the user knows exactly what will happen before they tap.