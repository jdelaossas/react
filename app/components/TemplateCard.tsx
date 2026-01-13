"use client";

import { cx } from "@/utils/cx";
import type { Template } from "@/app/lib/templates";

interface TemplateCardProps {
  template: Template;
  onClick: (template: Template) => void;
  className?: string;
}

export function TemplateCard({ template, onClick, className }: TemplateCardProps) {
  return (
    <button
      onClick={() => onClick(template)}
      className={cx(
        "group flex flex-col items-start gap-2 rounded-xl border border-30x bg-30x-secondary p-4",
        "transition-all duration-200 text-left min-w-[180px] max-w-[220px]",
        "hover:border-30x-hover hover:bg-30x-tertiary",
        "focus:outline-none focus:border-30x-accent focus:shadow-[0_0_0_2px_rgba(233,255,123,0.15)]",
        className
      )}
    >
      <span className="text-2xl">{template.icon}</span>
      <div className="space-y-1">
        <h3 className="text-sm font-semibold text-30x-primary group-hover:text-30x-accent transition-colors">
          {template.title}
        </h3>
        <p className="text-xs text-30x-secondary line-clamp-2">
          {template.description}
        </p>
      </div>
    </button>
  );
}
