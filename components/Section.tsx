import { type PropsWithChildren, forwardRef } from "react";
import FadeIn from "./FadeIn";

type SectionProps = PropsWithChildren<{
  index?: string;
  title?: string;
  className?: string;
  id?: string;
}>;

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ index, title, children, className = "", id }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className={`px-6 py-16 sm:py-24 ${className}`}
      >
        <FadeIn className="max-w-5xl mx-auto">
          {title && (
            <div className="mb-10 sm:mb-12">
              {index && (
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)] mb-2">
                  {index} {"//"} {title}
                </p>
              )}
              <div className="flex items-center gap-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] tracking-tight shrink-0">
                  <span className="headline-accent">{title}</span>
                </h2>
                <div
                  className="h-px flex-1 bg-[var(--border)]"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
          {children}
        </FadeIn>
      </section>
    );
  }
);

Section.displayName = "Section";

export default Section;
