# Wilson Kevin Ngatia — Personal Portfolio

Personal portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, featuring a light/dark design system, in-page certificate previews, an ATS-friendly HTML/PDF CV, and an AI portfolio assistant.

## Features

- **Single source of truth** for profile, skills, work experience, projects, and certifications in [`data/portfolio.ts`](data/portfolio.ts) (shared by the homepage and the AI assistant's system prompt).
- **Light & dark themes** with zero-flash initialization in [`app/layout.tsx`](app/layout.tsx) and CSS-driven toggle in [`components/Navbar.tsx`](components/Navbar.tsx).
- **In-page Certificate Previews** ([`components/CertificationsSection.tsx`](components/CertificationsSection.tsx)): local PDF and PNG certificates in [`public/certificates/`](public/certificates/) open in an accessible native `<dialog>` modal, while third-party badges like Credly link directly to the issuer for verification.
- **AI Chat Assistant** ([`components/ChatWidget.tsx`](components/ChatWidget.tsx) + [`app/api/chat/route.ts`](app/api/chat/route.ts)) powered by Groq (`llama-3.3-70b-versatile`) with input validation, IP rate limiting, and an automatic offline fallback when `GROQ_API_KEY` is not set.
- **Email actions via Resend**: visitors can ask the assistant to send a contact message to Wilson or email them a link to the CV (rate-limited, HTML-escaped, and template-rendered server-side).
- **ATS-friendly CV** served at `/cv/index.html` from [`public/cv/`](public/cv/).

## Project Structure

```text
app/
  api/chat/route.ts       # AI chat endpoint (Groq + Resend tools + rate limiting)
  globals.css             # Theme variables, typography, and modal scroll containment
  layout.tsx              # Root layout, Geist fonts, and theme init script
  page.tsx                # Static Server Component homepage
components/
  CertificationsSection.tsx  # Certificate cards + native <dialog> PDF/image preview modal
  ChatWidget.tsx             # Floating AI assistant chat widget
  Navbar.tsx                 # Responsive navigation bar and theme toggle
  ProjectCard.tsx            # Featured project card
  SkillCard.tsx              # Skill category card
  Section.tsx / FadeIn.tsx   # Section wrapper with IntersectionObserver reveal
data/
  portfolio.ts            # Centralized portfolio content (profile, skills, experience, projects, certs)
public/
  certificates/           # Locally hosted certificate PDFs and images
  cv/                     # ATS-friendly HTML and PDF CV
```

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

## Updating Content

- **Profile, skills, experience, projects, or certifications**: edit [`data/portfolio.ts`](data/portfolio.ts).
- **Certificates**: place PDF or image files in [`public/certificates/`](public/certificates/) and set `previewSrc` and `previewType` (`"pdf"` or `"image"`) in `data/portfolio.ts`. Omit `previewSrc` for external verification links (such as Credly).
- **CV**: update the files in [`public/cv/`](public/cv/).

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Run production server
- `npm run lint` — Run ESLint
