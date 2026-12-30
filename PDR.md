# Product Requirements Document (PRD) — RituChakra PWA

## 1. Product Overview
- **Product Name:** RituChakra
- **Tagline:** Your calm, private cycle & wellness companion.
- **Type:** Mobile-first Progressive Web App (PWA) — installable on Android and iOS home screens, works fully offline.
- **Architecture:** Local-first, zero-cost, zero-backend privacy model. All user logs, notes, and settings persist in `localStorage` / `IndexedDB` on the user's device. No account or login is required.
- **Design Direction:** Soft **3D glassmorphic, feminine-friendly, calming aesthetic** featuring layered floating cards, soft drop shadows, subtle tilt/depth hover effects, translucent frosted-glass surfaces, gentle floating ambient orbs in the background, and smooth micro-interactions.

---

## 2. Tech Stack (Free & Zero-Cost)
- **Framework:** React 18 + Vite + TypeScript
- **Styling:** Tailwind CSS (with custom 3D depth, soft shadows, glassmorphism utilities, and theme CSS variables)
- **Icons:** `lucide-react`
- **Charts:** `recharts` (cycle length trends & mood-by-phase breakdown)
- **Animations / 3D feel:** CSS 3D transforms (`perspective`, `transform-style: preserve-3d`, soft layered shadows, floating keyframes) + optional `framer-motion`
- **PWA:** `vite-plugin-pwa` (auto-generates `manifest.json` and Service Worker for offline caching & installability)
- **Storage:** `localStorage` (settings, PIN hash, comfort checklist) + `IndexedDB` or structured `localStorage` (cycle logs, daily moods, notes, symptoms, hydration/sleep)
- **Hosting:** Vercel / Netlify / GitHub Pages (free HTTPS required for PWA)

---

## 3. Visual Design System & 3D Aesthetic
### Theme Palettes (User Switchable)
1. **Rose Bloom (Default):** Soft blush pink (`#FFF5F7`), frosted white glass (`rgba(255,255,255,0.72)`), dusty rose accent (`#D96B8A`), deep plum text (`#3B2230`), soft peach highlight (`#FFD6C9`).
2. **Lavender Calm:** Pale lilac (`#F7F4FF`), frosted glass, muted violet accent (`#8B6FC9`), deep indigo text (`#2B2340`).
3. **Sage Serenity:** Soft mint-cream (`#F3F8F5`), frosted glass, sage green accent (`#5B9279`), deep forest text (`#1F332A`).
4. **Velvet Night (Dark Mode):** Deep plum-charcoal (`#1B1521`), dark frosted glass (`rgba(40,30,50,0.7)`), soft rose-gold accent (`#E89CB4`), warm cream text (`#F7EEF2`).

### 3D UI Components & Depth Rules
- **3D Cycle Orb (Hero Element):** A layered, glowing 3D-style spherical badge on the Dashboard displaying the current Cycle Day (e.g., `Day 2`), current phase name, and soft animated inner rings that subtly shift color per phase.
- **Floating Glass Cards:** Rounded corners (`rounded-3xl`), translucent background with `backdrop-blur-md`, soft 1px white/highlight inner border, and multi-layer soft ambient shadow to create a lifted 3D card feel.
- **Tactile 3D Buttons:** Raised gradient pill buttons with subtle bottom shadow that compress slightly (`active:translate-y-0.5`) on tap.
- **Ambient Background:** Very soft blurred pastel radial gradient blobs slowly drifting behind the UI so glass cards show depth.

---

## 4. Global Navigation & Persistent Elements
### A. Smart Mobile Install Notification Bar (PWA Banner)
- **Location:** Slim, dismissible floating banner anchored near the top (or just above the bottom nav) when the app is NOT running in standalone mode.
- **Behavior:**
  - Listens for the `beforeinstallprompt` event on Android/Chrome/Edge.
  - Displays: *"Install **RituChakra** for quick, private offline access"* with a tactile **Install** button and a close (`×`) button.
  - On **iOS Safari** (where `beforeinstallprompt` is unsupported), detects iOS + non-standalone mode and shows a helpful tip: *"Tap Share → Add to Home Screen to install RituChakra"*.
  - Once installed or dismissed, hides cleanly (stores dismissal timestamp in `localStorage`).

### B. Mobile Bottom Navigation Bar (5 Tabs)
Floating glassmorphic pill bar fixed at the bottom on mobile (centered compact dock on desktop):
1. **Home** (Dashboard, 3D Cycle Orb, Countdown, Quick Trackers)
2. **Calendar** (Period & Flow Logger, Cycle History & Chart)
3. **Log** (Mood Swings, Symptoms 1–5, Daily Journal Note)
4. **Relief** (Visual Yoga Poses, Visual Sleep Angles, Food Tips, Breathing Timer, Remedies)
5. **Settings** (Reminders/.ics Export, PIN Lock, Themes, Backup/Restore, Doctor Report)

---

## 5. Detailed Screen-by-Screen Specifications

### Screen 0: Optional 4-Digit PIN Lock Screen
- Shown on app open **only if** the user enables App Lock in Settings.
- Frosted glass numeric keypad with 4 glowing dots, subtle shake animation on wrong PIN, and a discreet RituChakra lotus/moon emblem.

### Screen 1: Home (Dashboard)
1. **Greeting & Date Header:** Soft greeting + current date + theme quick-toggle dot.
2. **3D Cycle Orb (Hero):** Shows Cycle Day, current phase (*Menstrual, Follicular, Ovulatory, Luteal*), and a one-line supportive message (e.g., *"Rest gently today — warm tea and light stretching can help."*).
3. **Next-Month Countdown Banner:**
   - Displays: *"Next period expected around [Date] (in [X] days)"*.
   - Highlights softly with a warm glow badge when **3 days or fewer** away.
   - Quick **"Add to Phone Calendar (.ics)"** icon button right on the banner.
4. **Quick Daily Trackers (Horizontal 3D Cards):**
   - **Hydration Counter:** `+` / `-` buttons with animated water fill indicator (target default: 8 glasses).
   - **Sleep Counter:** `+` / `-` hours selector (e.g., `7.5 hrs`).
   - **Medication / Supplement Toggle:** Quick check-off chips (*Iron, Magnesium, Painkiller, Multivitamin* — editable list).
5. **Today's Top Tip Card:** Auto-pulls 1 relevant Food Tip, 1 Yoga Pose preview, and 1 Pain Relief remedy matching the user's current phase.
6. **Quick Action Row:** Tappable pill buttons for *"Log Period"*, *"Log Mood"*, and *"4-7-8 Breathe"*.

### Screen 2: Calendar & Cycle History
1. **Interactive Monthly Calendar:**
   - Soft color-coded pill highlights for:
     - Logged Period Days (light, medium, heavy intensity dots)
     - Predicted Next Period Days (soft dashed rose ring)
     - Fertile Window & Ovulation Day (soft lavender/sage dot)
     - Days with a saved Mood/Note entry (tiny sparkle/dot indicator)
   - Tapping any date opens a smooth slide-up **Day Sheet** to start/end period, pick flow intensity (*Light, Medium, Heavy*), or jump to that day's Mood/Note log.
2. **Cycle History & Regularity Report:**
   - 3 compact 3D stat cards: **Shortest Cycle**, **Average Cycle**, **Longest Cycle**.
   - `recharts` Bar/Line Chart showing cycle length across the last 3–6 months.
   - List of past logged periods with date ranges and duration.

### Screen 3: Daily Mood, Symptoms & Journal Log
1. **Date Selector:** Switch between Today or any past date.
2. **Mood Swing Selector:** Tappable 3D emoji/icon pills (*Happy, Calm, Tired, Irritable, Anxious, Emotional, Energetic, Low*). Allows multi-select.
3. **Symptom & Pain Intensity Map:**
   - Selectable chips for: *Cramps, Bloating, Backache, Headache, Acne, Cravings, Breast Tenderness, Nausea*.
   - For each selected symptom, display a **1–5 severity slider/dots** (1 = mild, 5 = severe).
4. **Daily Journal Note:** Soft frosted textarea for free-text notes, feelings, or triggers with auto-save feedback (*"Saved privately on device"*).
5. **Mood-by-Phase Insights Card:**
   - Automatically analyzes saved logs across cycles and displays plain-language cards (e.g., *"You logged 'Fatigue' and 'Cramps' most often on Days 1–2"* or *"Mood felt calmest during the Follicular phase"*).

### Screen 4: Relief Hub (Visual Yoga, Sleep Angles, Food & Remedies)
Organized with a smooth segmented pill switcher at the top: **Yoga | Sleep Angles | Food | Remedies**

#### Tab A: Visual Yoga Poses (Illustrated SVG / Image Cards)
- Each pose sits in a 3D glass card with a **clean, high-contrast illustrated pose image/SVG diagram** (stored locally in `public/images/yoga/` or crisp inline custom SVG illustrations so they work 100% offline), step-by-step instructions, target benefit, and a **Start Pose Timer** button (e.g., 60s / 120s countdown).
- **Included Poses:**
  1. **Child's Pose (Balasana)** — Relieves lower back tension and abdominal cramps.
  2. **Cat-Cow Stretch (Marjaryasana-Bitilasana)** — Gently eases pelvic and spine stiffness.
  3. **Legs Up the Wall (Viparita Karani)** — Reduces fatigue, bloating, and heavy legs.
  4. **Supine Spinal Twist (Supta Matsyendrasana)** — Releases lower back tightness.
  5. **Butterfly Pose (Baddha Konasana)** — Opens hips and encourages gentle relaxation.

#### Tab B: Best Sleep Angles & Positions (Illustrated SVG / Image Cards)
- Visual 3D cards showing **clear illustrated sleep posture diagrams** (showing pillow placement and body angle) so users can instantly copy the position in bed:
  1. **Fetal Position (Side-Lying Curled):** Knees gently drawn toward chest to take pressure off abdominal muscles and reduce cramps.
  2. **Supine with Pillow Under Knees:** Lying on the back with a pillow tucked beneath the knees to flatten the lower spine and ease lower backache.
  3. **Side-Lying with Pillow Between Knees:** Keeps hips, pelvis, and spine neutrally aligned for restful sleep on heavy days.
  4. **Slightly Elevated Upper Body:** Optional gentle angle for nausea, bloating, or chest discomfort.
- Each card includes *Why it helps*, *Pillow placement tip*, and *Best for* tags (e.g., `Cramps`, `Back Pain`).

#### Tab C: Phase-Based Food Guide
- Shows active phase badge (*Menstrual / Follicular / Ovulatory / Luteal*) with ability to preview other phases.
- **Eat More Cards:**
  - *Iron-Rich:* Spinach, lentils (dal), chickpeas, beetroot, dates, jaggery (gur), pumpkin seeds (tip: pair with Vitamin C).
  - *Anti-Inflammatory:* Ginger, turmeric (haldi milk), walnuts/flaxseeds, bananas, dark chocolate (70%+).
  - *Warm Drinks:* Warm water, chamomile tea, ginger-lemon tea, peppermint tea, ajwain water.
- **Limit / Avoid Cards:** Excess caffeine, very salty packaged snacks, heavy fried/high-sugar foods.

#### Tab D: Pain Relief Remedies, Breathing & Comfort Kit
- **Quick Relief Cards:** Heat Therapy (includes a **15-minute interactive heat-pack timer**), Lower-Abdomen Self-Massage (warm sesame/coconut oil circular motion tip), Rest & Hydration. *(Includes a brief, subtle note: consult a doctor if pain regularly disrupts daily life.)*
- **Guided 4-7-8 Breathing Tool:** Smooth expanding/shrinking 3D glowing circle guiding *Inhale (4s) → Hold (7s) → Exhale (8s)* with start/pause controls.
- **PMS Comfort Kit Checklist:** Interactive tick-off checklist (*Heating pad, Warm water bottle, Herbal tea, Cozy playlist, Rest break, Loose comfortable clothes*).

### Screen 5: Settings, Reminders & Privacy
1. **Cycle Settings:** Average cycle length (default 28 days, editable 21–40), average period duration (default 5 days, editable 2–10).
2. **Next-Month Reminders:**
   - **Download Calendar Reminder (`.ics`):** Generates and downloads a valid `.ics` event for the next predicted period with a `TRIGGER:-P2D` (2-day advance alert) so Google Calendar / Apple Calendar notifies the user even when the PWA is closed.
   - **Local Browser Notifications Toggle:** Requests `Notification.requestPermission()` for optional gentle reminders.
3. **Theme Switcher:** Live preview pills for *Rose Bloom, Lavender Calm, Sage Serenity, Velvet Night*.
4. **App Lock (PIN):** Toggle to set, change, or remove the 4-digit PIN lock.
5. **Data Backup & Restore:**
   - **Export Backup (JSON):** Downloads all local logs, notes, and settings.
   - **Import Backup (JSON):** Restores data from a saved JSON file.
   - **Clear All Data:** Confirmation modal to wipe device storage cleanly.
6. **Doctor-Ready 3-Month Summary Export:** Clean printable/PDF view (using `window.print()` with print-specific Tailwind styles) summarizing the last 3 months of cycle dates, average length, flow intensity, and top logged symptoms.

---

## 6. Core Data Schema (`src/types/rituchakra.ts`)
```ts
export type FlowIntensity = 'light' | 'medium' | 'heavy';
export type CyclePhase = 'menstrual' | 'follicular' | 'ovulatory' | 'luteal';
export type ThemeName = 'rose' | 'lavender' | 'sage' | 'dark';

export interface PeriodLog {
  id: string;
  startDate: string; // YYYY-MM-DD
  endDate?: string;  // YYYY-MM-DD
  flowByDate: Record<string, FlowIntensity>;
}

export interface DailyEntry {
  date: string; // YYYY-MM-DD
  moods: string[];
  symptoms: Record<string, number>; // symptom -> severity (1..5)
  note: string;
  waterGlasses: number;
  sleepHours: number;
  medsTaken: string[];
}

export interface UserSettings {
  avgCycleLength: number; // default 28
  avgPeriodLength: number; // default 5
  theme: ThemeName;
  pinEnabled: boolean;
  pinHash?: string;
  customMeds: string[];
  installBannerDismissedAt?: number;
  notificationsEnabled: boolean;
}

export interface ComfortChecklistItem {
  id: string;
  label: string;
  checked: boolean;
}
