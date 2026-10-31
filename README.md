# 🌟 LuminaLearn: Adaptive Kids & K-12 AI Educational Academy

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-cyan.svg)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![NVIDIA Nemotron](https://img.shields.io/badge/NVIDIA-Nemotron%203.5%20Lightning-76b900.svg)](https://openrouter.ai/models/nvidia/nemotron-3.5-lightning:free)
[![Prisma ORM](https://img.shields.io/badge/Prisma-ORM%20v6-2d3748.svg)](https://www.prisma.io/)
[![FastAPI / PyTorch](https://img.shields.io/badge/FastAPI%20%2F%20PyTorch-Indic%20TTS-ff6f00.svg)](https://fastapi.tiangolo.com/)
[![COPPA Compliant](https://img.shields.io/badge/COPPA-Certified%20Child%20Safe-10b981.svg)]()
[![Tests](https://img.shields.io/badge/Tests-836%20Passed%20(100%25)-success.svg)]()

> **LuminaLearn** is a state-of-the-art, COPPA-compliant, full-stack educational academy tailored for learners from Kindergarten through Grade 12. Powered by an advanced **NVIDIA Nemotron Socratic AI Tutor**, an Indian-English **Neural TTS speech engine**, and standard **CBSE, ICSE, and Telangana SSC** curricula, LuminaLearn transforms digital learning into an adaptive, engaging, and safe experience.

---

## 📑 Table of Contents
- [Architecture Overview](#-architecture-overview)
- [NVIDIA Nemotron Socratic AI Tutor](#-nvidia-nemotron-socratic-ai-tutor)
  - [Pedagogical Teaching Profiles (A through E)](#pedagogical-teaching-profiles-a-through-e)
  - [Multilingual & Hinglish Language Policy](#multilingual--hinglish-language-policy)
  - [Deterministic Quiz Generator & Validator](#deterministic-quiz-generator--validator)
- [Audio & Speech Synthesis Engine](#-audio--speech-synthesis-engine)
  - [Indian English Neural TTS Microservice](#indian-english-neural-tts-microservice)
  - [Phonetic Normalization & Pronunciation Dictionary](#phonetic-normalization--pronunciation-dictionary)
  - [Child-Safe Speech-to-Text (STT)](#child-safe-speech-to-text-stt)
- [Curriculum Coverage (CBSE, ICSE & Telangana SSC)](#-curriculum-coverage-cbse-icse--telangana-ssc)
- [Adaptive Mastery & Learning Engine](#-adaptive-mastery--learning-engine)
- [Interactive Learning Hubs & Labs](#-interactive-learning-hubs--labs)
- [Security, COPPA Compliance & Auth Matrix](#-security-coppa-compliance--auth-matrix)
- [Directory Structure](#-directory-structure)
- [Getting Started & Setup](#-getting-started--setup)
- [Verification & Test Suites](#-verification--test-suites)
- [Roadmap & Next Steps](#-roadmap--next-steps)

---

## 🏛 Architecture Overview

```mermaid
graph TD
    Client[React 19 Frontend SPA\nVite + TailwindCSS v4]
    
    subgraph Express Backend Layer
        Express[Express 4.21 API Server]
        AuthRouter[/api/auth - JWT & Biometrics/]
        AIRouter[/api/ai - Nemotron & TTS/]
        CurriculumRouter[/api/curriculum - Board Syllabi/]
        ProgressRouter[/api/progress - Mastery Tracking/]
        AdminRouter[/api/admin - Audit & RBAC/]
        SafetyFilter[COPPA Safety & PII Sanitizer]
    end

    subgraph AI & Speech Services
        OpenRouter[OpenRouter / NVIDIA NIM API\nNemotron 3.5 Lightning & Nemotron 3 Ultra]
        TTSMicroservice[Python FastAPI / PyTorch Microservice\nIndic-TTS & MeloTTS :5002]
        WebSpeech[Browser Web Speech API Fallback]
    end

    subgraph Data & Persistence Layer
        Prisma[Prisma ORM 6.4 Client]
        SQLite[(Local SQLite dev.db)]
        Postgres[(Production PostgreSQL)]
    end

    Client -->|REST & SSE| Express
    Express --> AuthRouter
    Express --> AIRouter
    Express --> CurriculumRouter
    Express --> ProgressRouter
    Express --> AdminRouter

    AIRouter --> SafetyFilter
    SafetyFilter --> OpenRouter
    AIRouter --> TTSMicroservice
    Client -.->|Fallback Audio| WebSpeech

    CurriculumRouter --> Prisma
    ProgressRouter --> Prisma
    AuthRouter --> Prisma
    AdminRouter --> Prisma
    Prisma --> SQLite
    Prisma -.-> Postgres
```

---

## 🤖 NVIDIA Nemotron Socratic AI Tutor

LuminaLearn integrates NVIDIA Nemotron via OpenRouter and NVIDIA NIM to provide intelligent, patient, and conversational Socratic instruction.

### Key Capabilities
- **Strict Socratic Pedagogy**: Never dumps final homework or exam answers. It praises curiosity, decomposes problems into bite-sized questions, and provides progressive scaffolding.
- **Dual-Model Strategy**:
  - **Primary Model**: `nvidia/nemotron-3.5-lightning:free` for low-latency, real-time student interactions, hints, and rapid quiz generation.
  - **Secondary Model**: `nvidia/nemotron-3-ultra-550b-a55b:free` for complex curriculum evaluation, deep derivations, and teacher lesson planning.
- **Child-Safe COPPA Directives**: Strictly forbids requesting or storing Personally Identifiable Information (PII) like phone numbers, addresses, social handles, or school locations. Automatically sanitizes inbound prompts and outbound model generations.

### Pedagogical Teaching Profiles (A through E)

The AI dynamically adjusts tone, vocabulary complexity, sentence length, and scaffolding based on the student's developmental tier:

| Profile | Target Cohort | Age Group | Pedagogical Focus | Tone & Persona |
| :--- | :--- | :--- | :--- | :--- |
| **Profile A** | Kindergarten – Class 2 | Ages 3–7 | Phonics, simple words, 2–3 sentence limits, concrete objects, joyful reinforcement | 🦁 Playful, warm, enthusiastic |
| **Profile B** | Classes 3–5 (Primary) | Ages 8–10 | Relatable analogies (e.g. pizza fractions), structured numbered steps, vocabulary introduction | 🚀 Encouraging explorer, helpful |
| **Profile C** | Classes 6–8 (Middle) | Ages 11–13 | Conceptual "Why & How", scientific reasoning, pattern identification, guided problem solving | 💡 Budding scholar mentor |
| **Profile D** | Classes 9–10 (Secondary) | Ages 14–16 | Board-exam mark criteria, formulas, derivations, diagrams, step-by-step numerical solutions | 📐 Rigorous, exam-focused coach |
| **Profile E** | Classes 11–12 (Senior Sec.) | Ages 16–18 | College-prep rigor, formal proofs, multi-step calculus, stream-specific tracks (Science/Commerce/Humanities) | 🎓 Academic precision, deep inquiry |

### Multilingual & Hinglish Language Policy

Recognizing the bilingual nature of learners across India:
1. **Hinglish Mode (Default)**: Conversational phrases are rendered in natural, colloquial Hindi written in the Latin alphabet (e.g., *"Samjho", "Dekho", "Chalo step-by-step karte hain"*), while **strictly preserving all technical terms, scientific terminology, chemical formulas, and mathematical symbols in English** (*"Photosynthesis", "Quadratic Equation", "Mitochondria", "CO2"*).
2. **English Mode**: Pure academic English calibrated to the student's grade level.
3. **Hindi Mode**: Authentic Hindi rendered in pure Devanagari script, keeping internationally accepted chemical and mathematical symbols intact.

### Deterministic Quiz Generator & Validator

The backend incorporates deterministic schema enforcement and automatic corrective regeneration for pop quizzes:
- Ensures exactly 4 unique choices per question (no duplicate text or degenerate choices).
- Validates that `correctAnswerIndex` falls strictly within the `[0..3]` range.
- Guarantees non-empty explanation rationale.
- Implements immediate fallback to verified curriculum question banks if upstream LLM generations fail structural validation.

---

## 🔊 Audio & Speech Synthesis Engine

### Indian English Neural TTS Microservice
LuminaLearn includes a dedicated Python FastAPI microservice (`scripts/start_neural_tts.py` & `scripts/start_indictts.py`) running on port `5002` that provides high-fidelity, natural Indian-accented neural speech:
- Built with **MeloTTS** / **Indic-TTS** using PyTorch.
- Offers calibrated speech pacing, sentence breaks, and natural micro-pauses.
- Gracefully falls back to browser-based Web Speech API if the neural microservice is offline.

### Phonetic Normalization & Pronunciation Dictionary
To eliminate robotic pronunciation of complex academic terms and regional Indian concepts, LuminaLearn features a custom phonetic engine (`src/services/pronunciationDictionary.ts`):
- **Phonetic Transcriptions**: 500+ specialized terms (e.g., *Mitochondria* $\rightarrow$ `my-toe-kon-dree-a`, *Photosynthesis* $\rightarrow$ `photo-sin-thuh-sis`, *Quadrilateral* $\rightarrow$ `kwod-rih-lat-er-al`).
- **Chemical & Physical Notation**: Verbalizes chemical reactions (e.g., $6\text{CO}_2 + 6\text{H}_2\text{O} \rightarrow \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2$ expands to *"6 C O 2 plus 6 H 2 O reacts to form glucose plus 6 O 2"*).
- **Mathematical Formulations**: Expands fractions ($1/4 \rightarrow \text{"1 divided by 4"}$), exponents ($x^2 \rightarrow \text{"x squared"}$), integrals ($\int \rightarrow \text{"integral of"}$), and units ($9.8\text{ m/s}^2 \rightarrow \text{"9.8 meters per second squared"}$).
- **Academic Abbreviations**: Seamlessly expands *e.g.*, *i.e.*, *vs.*, *Fig.*, *No.*, and currency *Rs.* to their spoken equivalents.
- **Dynamic Overrides**: Teachers and administrators can register real-time phonetic pronunciation overrides on demand.

### Child-Safe Speech-to-Text (STT)
- Integrated Web Speech Recognition with explicit mic controls (Start, Stop, Cancel).
- COPPA-compliant privacy disclosure: LuminaLearn servers never store or transmit raw audio recordings.

---

## 📚 Curriculum Coverage (CBSE, ICSE & Telangana SSC)

LuminaLearn comes pre-seeded with complete multi-board curriculum structures:

| Education Board | Grade Spans Covered | Key Subjects & Streams |
| :--- | :--- | :--- |
| **CBSE** | Kindergarten to Class 12 | Math, Science (Physics/Chemistry/Bio), Social Science, English, IT, Senior Streams (Science, Commerce, Humanities) |
| **ICSE / ISC** | Classes 1 through 10 | Mathematics, Physics, Chemistry, Biology, History & Civics, Geography, Commercial Applications |
| **Telangana SSC** | Classes 1 through 10 | Physical Science, Biological Science, Mathematics, Social Studies, English, Telugu |

Each topic features Bloom's Taxonomy learning objectives, prerequisite mapping, estimated completion times, and difficulty rankings.

---

## 📈 Adaptive Mastery & Learning Engine

The app tracks learning mastery across four distinct tiers:
- **Novice (< 60%)**: Triggers high-scaffolding explanations, visual aids, and intuitive worked examples.
- **Developing (60% – 74%)**: Provides targeted hints and checks for pattern recognition.
- **Proficient (75% – 89%)**: Encourages independent problem solving with standard difficulty problems.
- **Mastered ($\ge$ 90%)**: Unlocks advanced challenge questions, board-exam problem variations, and prerequisite chapters.

The **Curriculum Chapter Browser** and **Adaptive Recommendations Engine** dynamically suggest the highest-impact next topics based on the student's mastery gaps and learning velocity.

---

## 🎮 Interactive Learning Hubs & Labs

1. **🌱 Kindergarten Hub (Ages 3–5)**:
   - Phonics Soundboard & vocal letter recognition.
   - Magic Finger Letter & Shape Tracing Canvas with touch tracking.
   - Bubble Counting & Shape Safari games.
   - Printable Milestone Diplomas.
2. **🚀 Primary School Hub (Classes 1–5)**:
   - **Fraction Pizza Factory**: Visual interactive pizza slicing.
   - **Reading Fluency Lab**: Audio read-along with live Words-Per-Minute (WPM) tracking and oral reading stopwatch.
   - **Junior Robo-Code**: Step-by-step logic and algorithm mazes.
   - **Keyboard Typing Arcade**: Falling letter mechanics with accuracy metrics.
3. **🔬 Middle School Hub (Classes 6–8)**:
   - **Interactive Circuit Lab**: Virtual breadboard with batteries, switches, resistors, and light bulbs.
   - **Equation Balance Scale**: Visual algebraic equilibrium solver.
   - **Mars Rover Science Lab**: Reading comprehension and scientific telemetry analysis.
4. **🎓 High School Hub (Classes 9–12)**:
   - **AP / College-Prep Simulators**: Stoichiometry, Calculus limits, and Algorithmic Data Structures.
   - **Exam Readiness Sprint**: Board-style question timers and Pomodoro study integration.
5. **🐾 Gamification & Sanctuary**:
   - Adoptable companion pets (Sparky the Dragon, Comet the Pup, Archie the Owl).
   - Feed treats earned through learning stars, equip custom hats, and track daily quest chests.

---

## 🔒 Security, COPPA Compliance & Auth Matrix

LuminaLearn implements bank-grade privacy protections:

- **Authentication Matrix**:
  - **Students**: 4-digit numeric visual PIN, username/password, or one-click biometric passkey.
  - **Parents & Teachers**: Email/password authentication, JWT signed cookies, and WebAuthn biometric unlock gates.
  - **Administrators**: Role-Based Access Control (RBAC), security audit event logs, and database snapshot exporters.
- **Cryptographic Security**:
  - Passwords hashed using standard **Bcrypt** ($2a/2b) with salt rounds.
  - Timed session tokens with database revocation on logout.
  - **Constant-time string comparison** for timing attack defense on PINs and credentials.
  - Cryptographic **CSRF tokens** protecting state-altering requests.
  - Rate limiting on AI chat and quiz endpoints to protect against abuse.

---

## 📁 Directory Structure

```text
lumina-learn/
├── prisma/                          # Database schemas, migrations & curriculum seeders
│   ├── curriculum/                  # CBSE, ICSE, and Telangana SSC curriculum definitions
│   │   ├── cbseMiddle6_8.ts
│   │   ├── cbseSecondary9_10.ts
│   │   ├── cbseSeniorSecondaryStreams.ts
│   │   ├── icseSecondaryComplete.ts
│   │   ├── telanganaSscClass10.ts
│   │   └── curriculumRegistry.ts
│   ├── migrations/                  # Version-controlled database migrations
│   ├── schema.prisma                # SQLite / local dev schema
│   ├── schema.postgresql.prisma     # Production PostgreSQL schema
│   └── seed.ts                      # Database seeding script
├── scripts/                         # Speech synthesis & microservice utilities
│   ├── start_neural_tts.py          # FastAPI / MeloTTS neural speech server (:5002)
│   ├── start_indictts.py            # High-performance Indic-TTS Indian languages server
│   └── requirements-tts.txt         # Python dependencies for neural audio
├── src/
│   ├── components/
│   │   ├── admin/                   # Administrator portal, RBAC, and audit views
│   │   ├── ai/                      # Nemotron Socratic Tutor modal and streaming chat UI
│   │   ├── audio/                   # Expressive audio player with soundwave animation
│   │   ├── auth/                    # Student, Parent, and Staff login views
│   │   ├── common/                  # Header, navigation, biometric auth modals
│   │   ├── games/                   # Interactive educational mini-games & labs
│   │   │   ├── CodingGame.tsx       # Robo-code maze
│   │   │   ├── MathGame.tsx         # Fraction Pizza Factory
│   │   │   ├── ReadingFluencyGame.tsx # Reading WPM runner
│   │   │   ├── ScienceLabGame.tsx   # Interactive virtual circuit simulator
│   │   │   └── TypingGame.tsx       # Typing speed arcade
│   │   ├── instructor/              # Teacher cohort analytics and feedback compose
│   │   ├── parent/                  # Parental controls, screen-time locks, PIN overrides
│   │   └── student/                 # Grade-specific hubs, Chapter Browser, Recommendations
│   ├── context/                     # Global AppContext with persistent role-based routing
│   ├── server/                      # Express backend API
│   │   ├── adminRoutes.ts           # Audit logs & administrator operations
│   │   ├── aiRoutes.ts              # Nemotron AI chat, quiz generation, and TTS routes
│   │   ├── app.ts                   # Express server initialization & security middleware
│   │   ├── auditService.ts          # Security and administrative event auditing
│   │   ├── authMiddleware.ts        # Role-based access control and CSRF validation
│   │   ├── authRoutes.ts            # Authentication, session, and biometric endpoints
│   │   ├── authService.ts           # Bcrypt hashing, JWT sessions, and PIN verification
│   │   ├── curriculumRoutes.ts      # Multi-board chapter and lesson retrieval
│   │   ├── db.ts                    # Prisma Client instance and health monitor
│   │   ├── evalSuite.ts             # Comparative AI evaluation benchmark suite
│   │   ├── nemotronService.ts       # NVIDIA Nemotron prompting and OpenRouter bridge
│   │   ├── progressRoutes.ts        # Student activity tracking & mastery endpoints
│   │   ├── quizValidator.ts         # Deterministic quiz structure validator
│   │   ├── rateLimiter.ts           # Endpoint rate limiting
│   │   ├── safetyFilter.ts          # COPPA child safety filter & PII sanitizer
│   │   └── ttsService.ts            # Python neural TTS bridge with fallback handling
│   ├── services/                    # Frontend client services
│   │   ├── adaptiveLearning.ts      # Client-side mastery calculations & recommendations
│   │   ├── aiService.ts             # Client API client for Nemotron tutor
│   │   ├── pronunciationDictionary.ts # 500+ term phonetic & math speech normalizer
│   │   ├── speechRecognitionService.ts # Child-safe Web Speech recognition wrapper
│   │   └── speechSynthesisService.ts # Unified speech coordinator & audio provider
│   ├── test/                        # Comprehensive automated test suites
│   │   ├── expansionTests.ts        # 836-test full verification suite
│   │   └── verifyDatabasePersistence.ts # DB persistence & restart test
│   └── utils/                       # Storage encryption & curriculum utility functions
├── server.ts                        # Production Node.js server launcher
└── vite.config.ts                   # Vite configuration with Express middleware integration
```

---

## 🚀 Getting Started & Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **bun**
- *(Optional for Neural TTS)*: **Python 3.10+** with PyTorch installed

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/mohsin8427/Lumina-learn.git
cd Lumina-learn

# Install Node.js dependencies
npm install
```

### 2. Environment Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` to configure your settings:
```env
# Server Port & Environment
PORT=3000
NODE_ENV=development

# Database Configuration
DATABASE_URL="file:./dev.db"

# Security & Sessions
JWT_SECRET="your-secure-jwt-secret-at-least-32-chars-long"
COOKIE_SECRET="your-secure-cookie-secret-at-least-32-chars-long"

# NVIDIA Nemotron AI Integration (via OpenRouter)
OPENROUTER_API_KEY="sk-or-v1-your-api-key-here"
```

### 3. Database Setup (Prisma)

Initialize the database schema and seed standard curriculum data:

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations on local SQLite database
npx prisma migrate dev --name init

# Seed standard curriculum, demo students, and teachers
npm run prisma:seed
```

### 4. Running the Development Server

Start the integrated Vite + Express server on `http://localhost:3000`:

```bash
npm run dev
```

### 5. (Optional) Starting the Neural TTS Microservice

To enable high-fidelity Indian-accented neural voice synthesis:

```bash
# Install Python audio dependencies
pip install -r scripts/requirements-tts.txt

# Start the neural TTS microservice on port 5002
npm run tts:neural
```

---

## 🧪 Verification & Test Suites

LuminaLearn includes an extensive verification suite covering all aspects of the application:

```bash
# Run the 836-test automated verification suite
npm test

# Run database persistence across server restarts
npm run test:db

# Run comparative AI benchmark suite (Nemotron Lightning vs Ultra)
npm run eval

# Check TypeScript type safety
npm run lint
```

---

## 🗺 Roadmap & Next Steps

- [x] **Phase 1**: Core adaptive cohort hubs (Kindergarten, Primary, Middle, High School).
- [x] **Phase 2**: Full multi-board curriculum registry (CBSE, ICSE, Telangana SSC).
- [x] **Phase 3**: Express backend integration with Prisma ORM persistence.
- [x] **Phase 4**: NVIDIA Nemotron Socratic AI integration with COPPA safety guardrails.
- [x] **Phase 5**: Indian English neural TTS microservice and 500+ term phonetic normalizer.
- [ ] **Phase 6**: WebRTC peer study rooms with encrypted whiteboard collaboration.
- [ ] **Phase 7**: Offline progressive web app (PWA) sync with local IndexedDB queuing.
- [ ] **Phase 8**: Native iOS and Android builds via Capacitor.

---

## 📄 License
This project is licensed under the MIT License. Built with ❤️ for young learners everywhere.
