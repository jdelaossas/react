"use client";

import { cx } from "@/utils/cx";
import { Check } from "@untitledui/icons";

// Custom spinner component
function Spinner({ className }: { className?: string }) {
  return (
    <svg className={cx("animate-spin", className)} viewBox="0 0 20 20" fill="none">
      <circle className="stroke-current opacity-30" cx="10" cy="10" r="8" strokeWidth="2" />
      <circle
        className="stroke-current"
        cx="10"
        cy="10"
        r="8"
        strokeWidth="2"
        strokeDasharray="12.5 50"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type MessageType = "user" | "ai" | "thinking" | "step" | "complete";

export interface MessageData {
  id: string;
  type: MessageType;
  content: string;
  timestamp?: Date;
  isAnimating?: boolean;
}

interface MessageProps {
  message: MessageData;
  className?: string;
}

export function Message({ message, className }: MessageProps) {
  const isUser = message.type === "user";
  const isThinking = message.type === "thinking";
  const isStep = message.type === "step";
  const isComplete = message.type === "complete";

  if (isUser) {
    return (
      <div className={cx("flex justify-end", className)}>
        <div
          className={cx(
            "max-w-[80%] rounded-2xl rounded-br-md px-4 py-3",
            "bg-30x-tertiary border border-30x text-30x-primary",
            message.isAnimating && "animate-fade-in"
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  if (isThinking) {
    return (
      <div className={cx("flex justify-start", className)}>
        <div
          className={cx(
            "flex items-center gap-2 rounded-2xl rounded-bl-md px-4 py-3",
            "bg-30x-secondary border border-30x",
            message.isAnimating && "animate-fade-in"
          )}
        >
          <Spinner className="size-4 text-30x-accent" />
          <span className="text-sm text-30x-secondary">{message.content}</span>
        </div>
      </div>
    );
  }

  if (isStep) {
    return (
      <div className={cx("flex justify-start", className)}>
        <div
          className={cx(
            "flex items-center gap-2 rounded-xl px-4 py-2",
            "bg-30x-secondary/50 border border-30x/50",
            message.isAnimating && "animate-slide-in"
          )}
        >
          <div className="size-5 rounded-full bg-30x-accent/20 flex items-center justify-center">
            <Check className="size-3 text-30x-accent" />
          </div>
          <span className="text-sm text-30x-secondary">{message.content}</span>
        </div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className={cx("flex justify-start", className)}>
        <div
          className={cx(
            "flex items-center gap-3 rounded-2xl rounded-bl-md px-4 py-3",
            "bg-30x-accent/10 border border-30x-accent/30",
            message.isAnimating && "animate-fade-in"
          )}
        >
          <div className="size-6 rounded-full bg-30x-accent flex items-center justify-center">
            <Check className="size-4 text-[#0a0a0a]" />
          </div>
          <span className="text-sm font-medium text-30x-accent">{message.content}</span>
        </div>
      </div>
    );
  }

  // Default AI message
  return (
    <div className={cx("flex justify-start", className)}>
      <div
        className={cx(
          "max-w-[80%] rounded-2xl rounded-bl-md px-4 py-3",
          "bg-30x-secondary border border-30x text-30x-primary",
          message.isAnimating && "animate-fade-in"
        )}
      >
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
}
