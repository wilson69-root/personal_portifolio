import { type FC } from "react";
import Section from "@/components/Section";
import SkillCard from "@/components/SkillCard";
import ProjectCard from "@/components/ProjectCard";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import ChatWidget from "@/components/ChatWidget";
import CertificationsSection from "@/components/CertificationsSection";
import {
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  certifications,
  experiences,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

const HomePage: FC = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-200">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-24 px-6 border-b border-[var(--border)] bg-tech-grid">
        <div className="relative max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 border border-[var(--border)] bg-[var(--card-bg)] font-mono text-xs text-[var(--muted)]">
            <span className="w-2 h-2 bg-[var(--accent)]" />
            <span>{profile.status}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[var(--foreground)] mb-4">
            {profile.firstName}{" "}
            <span className="headline-accent">{profile.lastName}</span>
          </h1>

          <p className="font-mono text-base sm:text-lg text-[var(--accent)] font-medium mb-5 flex items-center gap-1.5">
            <span className="text-[var(--muted)]" aria-hidden="true">{"//"}</span>
            <span>{profile.headline}</span>
            <span
              className="inline-block w-2 h-4 bg-[var(--accent)] animate-cursor"
              aria-hidden="true"
            />
          </p>

          <p className="max-w-2xl text-base sm:text-lg text-[var(--muted)] mb-6 leading-relaxed">
            {profile.summary}
          </p>

          <p className="text-sm text-[var(--muted)] mb-8 inline-flex items-center gap-1.5 font-mono">
            <MapPin size={14} className="text-[var(--accent)]" aria-hidden="true" />
            <span>{profile.location}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              aria-label="View Projects"
              title="View Projects"
              className="icon-btn-sharp w-11 h-11 bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white"
            >
              <FolderGit2 size={18} />
            </a>
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View CV"
              title="View CV"
              className="icon-btn-sharp w-11 h-11 border border-[var(--border)] bg-[var(--card-bg)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <FileText size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="icon-btn-sharp w-11 h-11 border border-[var(--border)] bg-[var(--card-bg)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="icon-btn-sharp w-11 h-11 border border-[var(--border)] bg-[var(--card-bg)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <Section
        index="01"
        title="Experience"
        className="bg-[var(--background)]"
        id="experience"
      >
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={`${exp.role}-${exp.company}`}
              className="grid md:grid-cols-[160px_1fr] gap-3 md:gap-8 p-6 border border-[var(--border)] bg-[var(--card-bg)]"
            >
              <div className="font-mono text-xs text-[var(--muted)] pt-1">
                {exp.period}
              </div>
              <div>
                <h3 className="text-lg font-bold text-[var(--foreground)]">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-[var(--accent)] mb-4">
                  {exp.company}
                </p>
                <ul className="space-y-2 text-sm text-[var(--muted)] leading-relaxed">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="text-[var(--accent)] font-mono mt-0.5 select-none"
                        aria-hidden="true"
                      >
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills Section */}
      <Section
        index="02"
        title="Skills"
        className="bg-[var(--surface)]/50 border-y border-[var(--border)]"
        id="skills"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {skills.map((group) => (
            <SkillCard
              key={group.category}
              category={group.category}
              icon={group.icon}
              items={group.items}
            />
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section
        index="03"
        title="Projects"
        className="bg-[var(--background)]"
        id="projects"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((proj) => (
            <ProjectCard
              key={proj.title}
              title={proj.title}
              type={proj.type}
              description={proj.description}
              techStack={proj.techStack}
              githubLink={proj.githubLink}
              demoLink={proj.demoLink}
            />
          ))}
        </div>
      </Section>

      {/* Certifications Section */}
      <Section
        index="04"
        title="Certifications"
        className="bg-[var(--surface)]/50 border-y border-[var(--border)]"
        id="certifications"
      >
        <CertificationsSection certifications={certifications} />
      </Section>

      {/* Contact Section */}
      <Section
        index="05"
        title="Contact"
        className="bg-[var(--background)]"
        id="contact"
      >
        <div className="p-6 sm:p-8 border border-[var(--border)] bg-[var(--card-bg)] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-md">
            <h3 className="text-lg font-bold text-[var(--foreground)] mb-1">
              Let&apos;s work together
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Open to IT support, cloud operations, and junior software
              engineering roles. Reach out directly or ask my assistant in the
              bottom right.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send email"
              title={profile.email}
              className="icon-btn-sharp w-11 h-11 bg-[var(--foreground)] text-[var(--background)] flex items-center justify-center hover:bg-[var(--accent)] hover:text-white"
            >
              <Mail size={18} />
            </a>
            <a
              href={`tel:${profile.phone}`}
              aria-label="Call phone"
              title={profile.phone}
              className="icon-btn-sharp w-11 h-11 border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Phone size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="icon-btn-sharp w-11 h-11 border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="icon-btn-sharp w-11 h-11 border border-[var(--border)] bg-[var(--background)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-8 border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--muted)] font-mono">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </footer>

      <ScrollToTop />
      <ChatWidget />
    </main>
  );
};

export default HomePage;
