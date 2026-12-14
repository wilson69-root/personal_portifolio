"use client";

import { type FC, useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const sectionIds = [
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
] as const;

const navLinks = [
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#skills", id: "skills", label: "Skills" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#certifications", id: "certifications", label: "Certifications" },
  { href: "#contact", id: "contact", label: "Contact" },
  { href: profile.cvPath, id: "cv", label: "CV", external: true },
];

const Navbar: FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTop = () => {
      if (window.scrollY < 160) {
        setActiveId("");
      }
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nextDark);
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-6 h-16 flex justify-between items-center">
        <a
          href="#"
          onClick={() => setActiveId("")}
          className="font-mono text-sm font-semibold tracking-tight text-[var(--foreground)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
        >
          <span className="text-[var(--accent)]">&gt;_</span>
          <span>{profile.brand}</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = !link.external && activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                onClick={() => {
                  if (!link.external) setActiveId(link.id);
                }}
                data-active={isActive ? "true" : "false"}
                aria-current={isActive ? "location" : undefined}
                className={`nav-link-underline text-sm font-medium pb-0.5 transition-colors ${
                  isActive
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <button
            onClick={toggleTheme}
            className="icon-btn-sharp w-9 h-9 border border-[var(--border)] bg-[var(--card-bg)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)]"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <Sun size={16} className="hidden dark:block" aria-hidden="true" />
            <Moon size={16} className="block dark:hidden" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 border border-[var(--border)] bg-[var(--card-bg)] flex items-center justify-center text-[var(--muted)]"
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            <Sun size={16} className="hidden dark:block" aria-hidden="true" />
            <Moon size={16} className="block dark:hidden" aria-hidden="true" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-9 h-9 border border-[var(--border)] bg-[var(--card-bg)] flex items-center justify-center text-[var(--foreground)]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)]">
          <div className="px-6 py-3 flex flex-col">
            {navLinks.map((link) => {
              const isActive = !link.external && activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  onClick={() => {
                    if (!link.external) setActiveId(link.id);
                    setMobileOpen(false);
                  }}
                  aria-current={isActive ? "location" : undefined}
                  className={`py-3 text-sm font-medium border-b border-[var(--border)] last:border-0 transition-colors flex items-center justify-between ${
                    isActive
                      ? "text-[var(--accent)]"
                      : "text-[var(--foreground)] hover:text-[var(--accent)]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      className="w-6 h-0.5 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
