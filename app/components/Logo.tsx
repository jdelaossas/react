"use client";

import { cx } from "@/utils/cx";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className }: LogoProps) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={cx("flex items-center gap-2", className)}>
      <div
        className={cx("font-bold tracking-tight", sizes[size])}
        style={{ color: '#fafafa' }}
      >
        <span style={{ color: '#E9FF7B' }}>30</span>
        <span>X</span>
      </div>
    </div>
  );
}
