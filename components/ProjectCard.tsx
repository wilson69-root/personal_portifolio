import { type FC } from "react";
import { ExternalLink, Github } from "lucide-react";

type ProjectCardProps = {
  title: string;
  type: string;
  description: string;
  techStack: string[];
  githubLink: string;
  demoLink?: string;
};

const ProjectCard: FC<ProjectCardProps> = ({
  title,
  type,
  description,
  techStack,
  githubLink,
  demoLink,
}) => {
  return (
    <article className="bg-[var(--card-bg)] border border-[var(--border)] p-6 flex flex-col h-full transition-colors duration-200 hover:border-[var(--accent)]/60 group">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
          {type}
        </span>
      </div>

      <h3 className="text-lg font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--accent)] transition-colors">
        {title}
      </h3>

      <p className="text-sm text-[var(--muted)] mb-5 leading-relaxed flex-grow">
        {description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="font-mono px-2 py-0.5 text-xs text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-5 pt-4 border-t border-[var(--border)]">
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
        >
          <Github size={15} />
          Source
        </a>
        {demoLink && (
          <a
            href={demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
          >
            <ExternalLink size={15} />
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
