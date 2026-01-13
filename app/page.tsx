"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/app/components/Logo";
import { ChatInput } from "@/app/components/ChatInput";
import { TemplateCard } from "@/app/components/TemplateCard";
import { templates, type Template } from "@/app/lib/templates";
import { cx } from "@/utils/cx";

export default function HomePage() {
  const router = useRouter();
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleTemplateClick = (template: Template) => {
    setIsTyping(true);
    setInputValue("");

    // Animate typing effect
    const text = template.prompt;
    let index = 0;
    const typingSpeed = 15; // ms per character

    const typeNextChar = () => {
      if (index < text.length) {
        setInputValue(text.slice(0, index + 1));
        index++;
        setTimeout(typeNextChar, typingSpeed);
      } else {
        setIsTyping(false);
      }
    };

    typeNextChar();
  };

  const handleSubmit = (message: string) => {
    // Store the message in sessionStorage and navigate to builder
    sessionStorage.setItem("30x-initial-prompt", message);
    router.push("/builder");
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Header */}
      <header className="fixed left-0 right-0 top-0 z-50 px-6 py-4">
        <Logo size="md" />
      </header>

      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-32 pt-20">
        {/* Headline */}
        <div className="animate-fade-in mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl" style={{ color: '#fafafa' }}>
            ¿Cómo vamos a{" "}
            <span style={{ color: '#E9FF7B' }}>30x</span>
            {" "}tu startup hoy?
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg" style={{ color: '#a1a1a1' }}>
            Describe la herramienta que necesitas y la construiremos para ti en segundos
          </p>
        </div>

        {/* Chat input */}
        <div className="w-full max-w-2xl mb-8 animate-fade-in stagger-1">
          <ChatInput
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSubmit}
            placeholder="Describe la herramienta que necesitas..."
            size="large"
            autoFocus
            disabled={isTyping}
          />
        </div>

        {/* Templates section */}
        <div className="animate-fade-in stagger-2 w-full max-w-4xl">
          <p className="mb-4 text-center text-sm" style={{ color: '#666666' }}>
            O empieza con una plantilla:
          </p>

          {/* Horizontal scrollable templates */}
          <div className="relative">
            {/* Gradient masks for scroll indication */}
            <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-8" style={{ background: 'linear-gradient(to right, #0a0a0a, transparent)' }} />
            <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-8" style={{ background: 'linear-gradient(to left, #0a0a0a, transparent)' }} />

            <div className="flex gap-3 overflow-x-auto scrollbar-hide px-2 py-2 -mx-2">
              {templates.map((template, index) => (
                <div
                  key={template.id}
                  className={cx("animate-fade-in", `stagger-${index + 1}`)}
                  style={{ animationDelay: `${(index + 3) * 0.05}s` }}
                >
                  <TemplateCard
                    template={template}
                    onClick={handleTemplateClick}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center">
        <p className="text-xs" style={{ color: '#666666' }}>
          Powered by <span className="font-medium" style={{ color: '#E9FF7B' }}>30X</span> AI
        </p>
      </footer>
    </div>
  );
}
