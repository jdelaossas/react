"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import { ArrowUp } from "@untitledui/icons";
import { cx } from "@/utils/cx";

interface ChatInputProps {
  onSubmit: (message: string) => void;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  size?: "default" | "large";
  className?: string;
}

export function ChatInput({
  onSubmit,
  placeholder = "Describe la herramienta que necesitas...",
  value: controlledValue,
  onChange,
  disabled = false,
  autoFocus = false,
  size = "default",
  className,
}: ChatInputProps) {
  const [internalValue, setInternalValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const setValue = onChange || setInternalValue;

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [autoFocus]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [value]);

  const handleSubmit = () => {
    if (value.trim() && !disabled) {
      onSubmit(value.trim());
      if (!controlledValue) {
        setInternalValue("");
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const isLarge = size === "large";

  return (
    <div
      className={cx(
        "relative flex w-full items-end gap-3 rounded-xl border border-30x bg-30x-secondary transition-all duration-200",
        "focus-within:border-30x-accent focus-within:shadow-[0_0_0_2px_rgba(233,255,123,0.15)]",
        isLarge ? "p-4" : "p-3",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
        className={cx(
          "flex-1 resize-none bg-transparent text-30x-primary outline-none placeholder:text-30x-muted",
          isLarge ? "text-lg min-h-[28px]" : "text-md min-h-[24px]",
          "scrollbar-30x"
        )}
      />
      <button
        onClick={handleSubmit}
        disabled={!value.trim() || disabled}
        className={cx(
          "flex shrink-0 items-center justify-center rounded-lg transition-all duration-200",
          isLarge ? "size-10" : "size-9",
          value.trim() && !disabled
            ? "bg-30x-accent text-[#0a0a0a] hover:bg-[#F2FF9E]"
            : "bg-30x-tertiary text-30x-muted cursor-not-allowed"
        )}
      >
        <ArrowUp className="size-5" />
      </button>
    </div>
  );
}
