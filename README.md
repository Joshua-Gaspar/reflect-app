# 📝 Reflect – Journal App (MVP)

> ⚠️ This file is intended for use with the AI IDE **Windsurf**.  
> Do **not** modify this file unless you are **95% confident** in the changes.  
> If unsure, **ask clarifying questions** before making edits.

A simplified, mood‑tagging journal app. This README aligns with your **React + Vite** front end that is already set up.

---

## 🚀 Getting Started (Front End)

This codebase was bootstrapped from the Magic Patterns Vite template.

1) `npm install`  
2) `npm run dev`

Source Design: https://www.magicpatterns.com/c/grpp67vkdyade4c2wb64xn

---

## 🧭 Overview

The AI Journal App provides a clean UI to create, view, and analyze journal entries with mood tagging and simple analytics.

---

## ✨ Features (Front End)

- **User Authentication UI**: Login page supporting Google **and** Email/Password.
- **Signup Flow**: First Name, Last Name, Email, Password.
- **Journal Entries**: Create, view, edit, and manage entries.
- **Rich Text Editing**: Entry creation using **TipTap** editor.
- **Mood Analytics**: Visualize mood trends via **Recharts**.
- **Filtering**: Filter entries by date, mood, and search term.
- **Entry Cards & Modals**: Card layout with modal dialogs for create/edit.
- **Responsive Design**: Tailwind CSS for a modern, mobile‑friendly interface.

> Note: Authentication and data persistence require a backend; this README defines the expected API contracts to integrate later.

---

## 🧱 Tech Stack

### Front End
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Rich Text**: TipTap
- **Charts**: Recharts
- **Icons**: Lucide React
- **Linting**: ESLint, TypeScript ESLint

### Back End
- **Runtime**: Node.js (TypeScript)
- **Framework**: Express.js
- **ORM**: Prisma
- **Database**: PostgreSQL (Railway, Supabase, or AWS RDS)
- **Auth**: Email/Password (bcrypt) and Google OAuth
- **NLP/AI**: AWS Comprehend for sentiment analysis and categorization
- **Deployment**: Railway/Fly.io (backend) + Vercel/Netlify (frontend)
- **Security**: JWT or httpOnly cookies, CORS, rate limiting, bot protection

---

## 🗂️ Project Structure

```
index.html
package.json
postcss.config.js
README.md
tailwind.config.js
tsconfig.json
tsconfig.node.json
vite.config.ts
src/
  App.tsx
  index.css
  index.tsx
  components/
    EntryCard.tsx
    EntryModal.tsx
    Filters.tsx
    Header.tsx
    LoginPage.tsx
    MoodAnalytics.tsx
    NewEntryButton.tsx
  types/
    index.ts
```

---

## 🧩 Routing / Screens (Front End)

If using a client router (e.g., React Router), suggested routes/components:

- `/` → **LoginPage** (login + link to signup)
- `/signup` → Signup form (first name, last name, email, password)
- `/dashboard` → Feed of **EntryCard** with **Filters**
- `/analytics` → **MoodAnalytics** charts

---

## 🔐 Auth Design (Email/Password + Google)

**Front End UI**
- Login form: email, password + Google OAuth button
- Signup form: first name, last name, email, password

**Expected Backend Endpoints**
- `POST /api/auth/signup` → `{ firstName, lastName, email, password }`
- `POST /api/auth/login` → `{ email, password }`
- `POST /api/auth/oauth/google` → initiate/handle Google OAuth (or use a provider service)
- `GET /api/auth/me` → returns current user session
- `POST /api/auth/logout`

**Security Notes**
- Passwords must be hashed server‑side (e.g., bcrypt)
- Secure, httpOnly cookies or JWT for sessions
- Basic rate limiting and bot protection on auth routes

---

## 📦 Data & API Contracts (Backend‑Ready)

### JournalEntry (frontend types)
```ts
export type Mood = 'HAPPY' | 'SAD' | 'ANGRY' | 'ANXIOUS' | 'NEUTRAL';

export interface JournalEntry {
  id: string;
  title: string;
  content: string;   //json
  mood: Mood;
  createdAt: string;
  updatedAt: string;
  userId: string;
}
```

**Expected Backend Endpoints**
- `GET /api/journal` → list entries (supports `?mood=&q=&from=&to=`)
- `POST /api/journal` → create entry
- `PUT /api/journal/:id` → update entry
- `DELETE /api/journal/:id` → delete entry
- `GET /api/analytics/moods` → mood counts for charts

> You can back these with PostgreSQL + Prisma later. Schema example is in the previous section of this project history.

---

## 🤖 Sentiment Analysis & Categorization (AWS Comprehend)

The **Reflect Journal App** integrates with **AWS Comprehend** to automatically analyze each journal entry after creation or update.

### What AWS Comprehend Provides
- **Sentiment Analysis** → Returns Positive / Negative / Neutral / Mixed
- **Sentiment Scores** → Numeric confidence levels for each sentiment
- **Key Phrases** → Extracts important concepts from entries
- **Entity Recognition** → Detects people, places, organizations
- **Custom Categories** → Map phrases or entities to app-specific topics

### How We Map to App's Mood Enum
| AWS Sentiment | Mapped Mood Enum |
|---------------|------------------|
| Positive      | HAPPY            |
| Negative      | SAD              |
| Mixed         | ANXIOUS          |
| Neutral       | NEUTRAL          |

### Prisma Model Extension
```ts
model JournalEntry {
  id              String   @id @default(cuid())
  title           String
  content         String
  mood            Mood
  sentiment       Float    // e.g., positive - negative score
  sentimentLabel  String   // POSITIVE | NEGATIVE | NEUTRAL | MIXED
  keyPhrases      String[] // Extracted key phrases
  categories      String[] // App-defined categories (Work, Health, etc.)
  user            User     @relation(fields: [userId], references: [id])
  userId          String
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}
```

## 📊 Analytics

- Pie chart: percentage of each mood
- Line chart: mood trend over time

---

## 🧪 Quality

- ESLint + TypeScript ESLint configured
- Keep components small and focused
- Ask for clarifications before sweeping refactors (95% confidence rule)

---

## 🔮 Next Steps (Backend Integration)

- Implement a lightweight Node/Express (or Next.js API) backend
- Add PostgreSQL + Prisma for persistence
- Hook up auth endpoints and protected routes
- Connect front end API calls to backend

---

## 📝 Collaboration Rule (Windsurf)

- Do **not** change files unless **95% confident**
- When unsure, **ask clarifying questions** about intent and acceptance criteria before editing


