# LuminaLearn: Adaptive Kids Academy

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-cyan.svg)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![COPPA Compliant](https://img.shields.io/badge/COPPA-Certified%20Safe-10b981.svg)]()
[![Offline Ready](https://img.shields.io/badge/Offline-PWA%20Ready-f59e0b.svg)]()

**LuminaLearn** is an interactive, ad-free, COPPA-compliant educational academy tailored for learners across four distinct developmental tiers: Pre-Primary (Kindergarten), Primary (Grades 1–5), Middle School (Grades 6–8), and High School (Grades 9–12).

---

## 🌟 Key Features

### 1. Differentiated School Cohorts & Curriculums
- **🌱 Kindergarten / Pre-Primary (Ages 3–5)**: Non-reader vocal assistance, interactive Phonics Soundboard, Shape Safari, Bubble Counting (1–5), Magic Finger Letter Tracing Canvas, and printable diplomas.
- **🚀 Primary School (Grades 1–5)**: Fraction Pizza Factory, Reading Fluency runner with live WPM tracking, Junior Robo-Code pathfinder mazes, and Keyboard Speed Arcade.
- **🔬 Middle School (Grades 6–8)**: Algebraic Equation Balance Scale, Mars Rover scientific reading analysis, Photosynthesis & Closed Circuit physics lab, and live Peer Study Rooms.
- **🎓 High School (Grades 9–12)**: AP/College Preparatory tracks (Stoichiometry, Calculus models, Algorithmic Data Structures), Standardized Exam Readiness, and an integrated Pomodoro Study Sprint timer.

### 2. Prioritized Reading & Typing Fluency
- **Reading Fluency Lab**: Audio read-along with synchronized speech pacing, tap-to-pronounce phonics, oral reading stopwatch, and comprehension quizzes.
- **Typing Fluency Arcade**: Falling letters and words game with live WPM counters, accuracy metrics, and an on-screen touch keyboard for tablet learners.

### 3. Gamification & Positive Reinforcement
- **🐾 Companion Pet Sanctuary ("My Pet")**: Adopt Sparky the Dragon, Comet the Pup, or Archie the Owl. Feed treats with earned stars and equip custom accessories (Crown, Wizard Hat, Astronaut Helmet).
- **🎯 Daily Quest Board & Mystery Star Chest**: Daily learning missions with a golden treasure chest unlocking bonus stars and streak medals.
- **🏆 Badge Cabinet & Printable Diplomas**: 8+ achievement medals and verified milestone certificates with custom signatures.

### 4. Parental Controls & COPPA Data Privacy
- **Screen Time Manager**: Daily minute allowance slider (15–180 mins), bedtime curfew locks, and a friendly rest-your-eyes overlay with PIN override.
- **Screen-Free Printable Worksheets**: PDF/print worksheets for kindergarten tracing, fraction math, and photosynthesis formulas.
- **Privacy Shield**: 100% ad-free, zero 3rd-party trackers, AES-256 encrypted cloud backup exporter, and biometric/PIN authentication.

### 5. Instructor & Administrator Portals
- **Teacher Dashboard**: Cohort roster management, per-subject mastery analytics, personalized feedback composer, and curriculum announcement broadcaster.
- **Admin Hub**: Role-Based Access Control (RBAC) matrix, Google Classroom and Canvas LMS integration connectors, and encrypted snapshot backups.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Google Fonts (*Fredoka*, *Nunito*, *JetBrains Mono*)
- **Audio & Speech**: Web Audio API Synthesizer (100% offline, zero external audio assets) + Web Speech API (`window.speechSynthesis`)
- **Animation & Effects**: `canvas-confetti`, custom CSS bounce/pulse keyframes
- **Icons**: `lucide-react`

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+) or [Bun](https://bun.sh/)

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repo-name>.git
cd luminalearn

# Install dependencies
npm install
# or
bun install

# Start local development server
npm run dev
# or
bun dev
```

Visit `http://localhost:3000` in your browser.

### Building for Production

```bash
npm run build
```

---

## 🔒 Privacy & Safety

LuminaLearn adheres strictly to the Children's Online Privacy Protection Act (COPPA) standards:
- No behavioral tracking or third-party advertising cookies.
- Local-first encrypted storage with exportable JSON containers.
- Biometric (WebAuthn Platform Authenticator) and 4-digit PIN access gates for parents and educators.

---

## 📄 License
MIT License. Built with ❤️ for curious young minds.
