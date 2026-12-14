import { type FC } from "react";
import Typewriter from "@/components/Typewriter";
import Section from "@/components/Section";
import SkillCard from "@/components/SkillCard";
import ProjectCard from "@/components/ProjectCard";
import Navbar from "@/components/Navbar";
import ScrollToTop from "@/components/ScrollToTop";
import ChatWidget from "@/components/ChatWidget";
import CertificationsSection from "@/components/CertificationsSection";
import { Mail, Phone, Github, Linkedin, ArrowRight } from "lucide-react";
import {
  certifications,
  experiences,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

const HomePage: FC = () => {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-36 pb-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,var(--accent)/15%,transparent)]" />
        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-[var(--border)] bg-[var(--card-bg)] text-sm font-medium text-[var(--muted)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            Welcome to my portfolio
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight mb-6">
            {profile.firstName}{" "}
            <span className="gradient-text">{profile.lastName}</span>
          </h1>

          <h2 className="text-xl sm:text-2xl text-[var(--muted)] mb-6 flex flex-wrap items-center gap-2">
            <span>Hi, I&apos;m a</span>
            <span className="text-[var(--foreground)] font-semibold border-b-2 border-[var(--accent)] pb-0.5">
              <Typewriter text={profile.headline} speed={90} />
            </span>
          </h2>

          <p className="text-lg text-[var(--muted)] mb-4 flex items-center gap-2">
            <span className="text-xl">🇰🇪</span> {profile.location}
          </p>

          <p className="max-w-2xl text-lg text-[var(--muted)] mb-12 leading-relaxed">
            {profile.summary}{" "}
            <span className="text-[var(--foreground)] font-medium">
              {profile.tagline}
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-semibold rounded-lg hover:bg-[var(--accent)] transition-colors"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href={profile.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] font-semibold rounded-lg hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              View CV
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <Section title="⚡ Skills" className="bg-[var(--background)]" id="skills">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {skills.map((group) => (
            <SkillCard
              key={group.category}
              category={group.category}
              items={group.items}
            />
          ))}
        </div>
      </Section>

      {/* Work Experience Section */}
      <Section
        title="💼 Work Experience"
        className="bg-[var(--card-bg)] border-y border-[var(--border)]"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          {experiences.map((exp) => (
            <div
              key={`${exp.role}-${exp.company}`}
              className="border border-[var(--border)] rounded-xl p-8 bg-[var(--background)]"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-[var(--foreground)] mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-[var(--accent)] font-medium">
                    {exp.company}
                  </p>
                </div>
                <span className="px-3 py-1 text-sm font-medium text-[var(--muted)] bg-[var(--card-bg)] rounded-md border border-[var(--border)] w-fit">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-3 text-[var(--muted)]">
                {exp.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-[var(--accent)] mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section
        title="🚀 Featured Projects"
        className="bg-[var(--background)]"
        id="projects"
      >
        <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
          {projects.map((proj) => (
            <ProjectCard
              key={proj.title}
              title={proj.title}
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
        title="🎓 Learning"
        className="bg-[var(--card-bg)] border-y border-[var(--border)]"
      >
        <CertificationsSection certifications={certifications} />
      </Section>

      {/* Contact Section */}
      <Section
        title="💬 Let's Connect"
        className="bg-[var(--background)]"
        id="contact"
      >
        <div className="max-w-2xl mx-auto text-center">
          <p className="mb-12 text-lg text-[var(--muted)]">
            Interested in collaborating or have a proposition?{" "}
            <span className="text-[var(--foreground)] font-medium">
              I&apos;d love to hear from you.
            </span>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-lg font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            >
              <Mail size={20} />
              Email
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-lg font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            >
              <Phone size={20} />
              Phone
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-lg font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 border border-[var(--border)] rounded-lg font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-12 border-t border-[var(--border)] bg-[var(--card-bg)]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-sm text-[var(--muted)]">
            © {new Date().getFullYear()} {profile.name}. Built with{" "}
            <span className="text-[var(--accent)]">Next.js</span> &{" "}
            <span className="text-[var(--accent)]">Tailwind CSS</span>.
          </p>
        </div>
      </footer>

      <ScrollToTop />
      <ChatWidget />
    </main>
  );
};

export default HomePage;
