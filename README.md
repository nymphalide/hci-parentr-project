# PARENTR: Multi-Platform UX/UI Design Project

## Overview
PARENTR is an interactive parenting activity tracking application designed to support overwhelmed parents dealing with high-energy toddlers. Developed as the final project for the Human-Computer Interaction course at the Faculty of Computer Science, UAIC, this project emphasizes accessibility, cognitive load reduction, and seamless user experiences across three distinct hardware platforms.

### Mobile Interface
* **Bottom Bar Navigation:** Utilized for primary, one-handed navigation between core features.
* **Card & Grid Layouts:** Employed for the daily overview and Quick Log event pickers to safely chunk information and increase touch-target sizes.
* **Inline Actions:** Used for rapid data entry without requiring the user to switch contexts.
* **Selection Lists & Call-to-Action (CTA):** Implemented in the Family Handoff and Easy Mode for clear, unambiguous decision-making.

### Smartwatch Interface
* **Action Buttons:** Prominent, single-purpose buttons (e.g., the microphone icon) optimized for minimal screen real estate.
* **Voice Commands:** Providing a completely hands-free interaction paradigm for active logging.
* **Success States & Undo Actions:** Displaying immediate visual confirmation (green checkmark) alongside a standard undo pattern to safely revert dictation errors.

### Mixed Reality (AR) Headset
* **Heads-up Display (HUD):** A persistent, non-obtrusive status bar that maintains the user's real-world visibility.
* **Glassmorphism Panels:** Semi-transparent panels utilizing background blur to ensure high text contrast over varying physical environments.
* **Gaze-based Interaction & Pinch Gestures:** The primary spatial interaction model, allowing users to focus on UI elements with their eyes and activate them via hand gestures.

## Repository Contents
The repository is structured to reflect the project's development phases and core deliverables:

* `/1-personas`: Primary, secondary, and supplemental user profiles driving the design constraints.
* `/2-research-tactics`: UX research, including the Competitor Analysis and Literature Review.
* `/3-ui-planning-components`: Storyboards, user flows, and sitemaps mapping out the architecture.
* `/4-style-guide`: The unified visual language, including the color palette, typography, and iconography.
* `/5-prototypes`: 
  * `/ar/AR/`: Source code for the React + TypeScript + Vite AR prototype.
  * `/mobile/`: Link to the clickable Figma mobile prototype.
  * `/smartwatch/`: Exported smartwatch prototype archive.
* `/6-walk-trough`: Video demonstration of the interfaces across all three platforms.
* `/7-user-guide`: Comprehensive user documentation detailing feature functionality.
* `/8-ai-use`: Statement of AI Use, detailing the generative tools and prompts utilized during development.

## Development & Tools
* **Design & Wireframing:** Figma
* **Frontend Development:** React, TypeScript, Vite, CSS Modules
* **AI Prototyping Assistants:** Claude, v0, ChatGPT (Utilized for code scaffolding and ideation in compliance with the project's Statement of AI Use).
