# Wilson Kevin Ngatia — Personal Portfolio

Personal portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, featuring a light/dark design system, an ATS-friendly HTML/PDF CV, and an AI portfolio assistant.

## Features

- **Single source of truth** for profile, skills, experience, projects, and certifications in [`data/portfolio.ts`](data/portfolio.ts).
- **Light & dark themes** with zero-flash initialization in [`app/layout.tsx`](app/layout.tsx).
- **AI Chat Assistant** ([`components/ChatWidget.tsx`](components/ChatWidget.tsx) + [`app/api/chat/route.ts`](app/api/chat/route.ts)) powered by Groq (`llama-3.3-70b-versatile`) with an automatic offline fallback when no API key is configured.
- **Email actions via Resend**: visitors can ask the assistant to send a contact message to Wilson or email them a link to the CV (rate-limited and template-rendered server-side).
- **ATS-friendly CV** served at `/cv/index.html` from [`public/cv/`](public/cv/).

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Configure environment variables in `.env.local`:

   ```env
   GROQ_API_KEY=your_groq_api_key
   RESEND_API_KEY=your_resend_api_key
   # Optional: verified sender address for Resend (defaults to onboarding@resend.dev)
   RESEND_FROM_EMAIL="Wilson Portfolio <hello@yourdomain.com>"
   ```

   Without `GROQ_API_KEY`, the chat assistant automatically runs in local mock mode.

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Run production server
- `npm run lint` — Run ESLint
