import { type FC } from "react";
import { Cloud, Code2, Server, Users } from "lucide-react";
import type { SkillIconKey } from "@/data/portfolio";

type SkillCardProps = {
  category: string;
  icon: SkillIconKey;
  items: string[];
};

const iconMap: Record<SkillIconKey, typeof Cloud> = {
  cloud: Cloud,
  server: Server,
  code: Code2,
  users: Users,
};

const SkillCard: FC<SkillCardProps> = ({ category, icon, items }) => {
  const Icon = iconMap[icon];

  return (
    <div className="bg-[var(--card-bg)] border border-[var(--border)] p-5 transition-colors duration-200 hover:border-[var(--accent)]/60">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center flex-shrink-0">
          <Icon size={16} aria-hidden="true" />
        </div>
        <h3 className="text-sm font-semibold text-[var(--foreground)] tracking-tight">
          {category}
        </h3>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {items.map((skill) => (
          <li
            key={skill}
            className="font-mono px-2.5 py-1 text-xs text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)]"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCard;
