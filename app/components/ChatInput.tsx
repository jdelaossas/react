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
  const [isFocused, setIsFocused] = useState(false);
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
        "relative flex w-full items-end gap-3 rounded-xl transition-all duration-200",
        isLarge ? "p-4" : "p-3",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
      style={{
        backgroundColor: '#141414',
        border: isFocused ? '1px solid #E9FF7B' : '1px solid #262626',
        boxShadow: isFocused ? '0 0 0 2px rgba(233,255,123,0.15)' : 'none',
      }}
    >
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        disabled={disabled}
        rows={1}
        className={cx(
          "flex-1 resize-none bg-transparent outline-none",
          isLarge ? "min-h-[28px] text-lg" : "min-h-[24px] text-base"
        )}
        style={{
          color: '#fafafa',
        }}
      />
      <button
        onClick={handleSubmit}
        disabled={!value.trim() || disabled}
        className={cx(
          "flex shrink-0 items-center justify-center rounded-lg transition-all duration-200",
          isLarge ? "size-10" : "size-9"
        )}
        style={{
          backgroundColor: value.trim() && !disabled ? '#E9FF7B' : '#1a1a1a',
          color: value.trim() && !disabled ? '#0a0a0a' : '#666666',
          cursor: !value.trim() || disabled ? 'not-allowed' : 'pointer',
        }}
      >
        <ArrowUp className="size-5" />
      </button>
    </div>
  );
}
