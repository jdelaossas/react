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
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <Logo size="md" />
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-32">
        {/* Headline */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-30x-primary tracking-tight">
            ¿Cómo vamos a{" "}
            <span className="text-30x-accent">30x</span>
            {" "}tu startup hoy?
          </h1>
          <p className="mt-4 text-30x-secondary text-lg max-w-xl mx-auto">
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
        <div className="w-full max-w-4xl animate-fade-in stagger-2">
          <p className="text-sm text-30x-muted mb-4 text-center">
            O empieza con una plantilla:
          </p>

          {/* Horizontal scrollable templates */}
          <div className="relative">
            {/* Gradient masks for scroll indication */}
            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-30x-background to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-30x-background to-transparent z-10 pointer-events-none" />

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
        <p className="text-xs text-30x-muted">
          Powered by <span className="text-30x-accent font-medium">30X</span> AI
        </p>
      </footer>
    </div>
  );
}
