"use client";

import { useState } from "react";
import { cx } from "@/utils/cx";
import type { Template } from "@/app/lib/templates";

interface TemplateCardProps {
  template: Template;
  onClick: (template: Template) => void;
  className?: string;
}

export function TemplateCard({ template, onClick, className }: TemplateCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={() => onClick(template)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cx(
        "group flex flex-col items-start gap-2 rounded-xl p-4",
        "min-w-[180px] max-w-[220px] text-left transition-all duration-200",
        "focus:outline-none",
        className
      )}
      style={{
        backgroundColor: isHovered ? '#1a1a1a' : '#141414',
        border: isHovered ? '1px solid #404040' : '1px solid #262626',
      }}
    >
      <span className="text-2xl">{template.icon}</span>
      <div className="space-y-1">
        <h3
          className="text-sm font-semibold transition-colors"
          style={{ color: isHovered ? '#E9FF7B' : '#fafafa' }}
        >
          {template.title}
        </h3>
        <p className="line-clamp-2 text-xs" style={{ color: '#a1a1a1' }}>
          {template.description}
        </p>
      </div>
    </button>
  );
}
