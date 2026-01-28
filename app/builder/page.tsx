"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/app/components/Logo";
import { ChatInput } from "@/app/components/ChatInput";
import { Message, type MessageData, type MessageType } from "@/app/components/Message";
import { CodeBlock } from "@/app/components/CodeBlock";
import { PreviewPanel } from "@/app/components/PreviewPanel";
import { sampleGeneratedCode, mockAIResponses } from "@/app/lib/templates";
import { ArrowLeft } from "@untitledui/icons";
import { cx } from "@/utils/cx";

// Custom icons for tabs
function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CodeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

type TabType = "preview" | "code";

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 9);

export default function BuilderPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>("preview");
  const [isBuilding, setIsBuilding] = useState(false);
  const [buildComplete, setBuildComplete] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load initial prompt from sessionStorage
  useEffect(() => {
    const initialPrompt = sessionStorage.getItem("30x-initial-prompt");
    if (initialPrompt) {
      sessionStorage.removeItem("30x-initial-prompt");
      handleSendMessage(initialPrompt);
    }
  }, []);

  const addMessage = (type: MessageType, content: string, isAnimating = true) => {
    const newMessage: MessageData = {
      id: generateId(),
      type,
      content,
      timestamp: new Date(),
      isAnimating,
    };
    setMessages((prev) => [...prev, newMessage]);

    // Remove animation flag after animation completes
    if (isAnimating) {
      setTimeout(() => {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === newMessage.id ? { ...msg, isAnimating: false } : msg
          )
        );
      }, 300);
    }

    return newMessage.id;
  };

  const simulateAIBuilding = async () => {
    setIsBuilding(true);
    setBuildComplete(false);

    for (const response of mockAIResponses) {
      await new Promise((resolve) => setTimeout(resolve, response.delay));
      addMessage(response.type as MessageType, response.content);
    }

    setIsBuilding(false);
    setBuildComplete(true);
    setActiveTab("preview");
  };

  const handleSendMessage = async (message: string) => {
    // Add user message
    addMessage("user", message);

    // Simulate AI building
    await simulateAIBuilding();
  };

  const handleBack = () => {
    router.push("/");
  };

  return (
    <div className="h-screen flex flex-col bg-30x-background">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-30x glass-30x">
        <div className="flex items-center gap-4">
          <button
            onClick={handleBack}
            className="flex items-center justify-center size-8 rounded-lg text-30x-secondary hover:text-30x-primary hover:bg-30x-tertiary transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <Logo size="sm" />
        </div>
        <div className="flex items-center gap-2">
          {buildComplete && (
            <span className="text-xs text-30x-accent font-medium px-2 py-1 rounded-md bg-30x-accent/10 border border-30x-accent/30">
              Build Complete
            </span>
          )}
        </div>
      </header>

      {/* Main content - Split panel */}
      <div className="flex-1 flex min-h-0">
        {/* Left Panel - Chat */}
        <div className="w-[35%] min-w-[320px] max-w-[480px] flex flex-col border-r border-30x">
          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-30x">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center text-30x-muted">
                  <p className="text-sm">Describe la herramienta que quieres construir</p>
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <Message key={message.id} message={message} />
                ))}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Chat input */}
          <div className="shrink-0 p-4 border-t border-30x">
            <ChatInput
              onSubmit={handleSendMessage}
              placeholder="Describe tu idea..."
              disabled={isBuilding}
            />
          </div>
        </div>

        {/* Right Panel - Preview/Code */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Tabs */}
          <div className="shrink-0 flex items-center gap-1 px-4 py-3 border-b border-30x bg-30x-secondary/50">
            <button
              onClick={() => setActiveTab("preview")}
              className={cx(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === "preview"
                  ? "bg-30x-tertiary text-30x-primary"
                  : "text-30x-secondary hover:text-30x-primary hover:bg-30x-tertiary/50"
              )}
            >
              <EyeIcon className="size-4" />
              Preview
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={cx(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === "code"
                  ? "bg-30x-tertiary text-30x-primary"
                  : "text-30x-secondary hover:text-30x-primary hover:bg-30x-tertiary/50"
              )}
            >
              <CodeIcon className="size-4" />
              Code
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 min-h-0 overflow-hidden">
            {activeTab === "preview" ? (
              <div className="h-full">
                {buildComplete ? (
                  <PreviewPanel />
                ) : (
                  <div className="h-full flex items-center justify-center text-30x-muted">
                    <div className="text-center">
                      <PlayIcon className="size-12 mx-auto mb-4 opacity-30" />
                      <p className="text-sm">
                        {isBuilding
                          ? "Construyendo tu herramienta..."
                          : "El preview aparecerá aquí cuando tu herramienta esté lista"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full overflow-auto p-4 scrollbar-30x bg-[#0d0d0d]">
                {buildComplete ? (
                  <CodeBlock
                    code={sampleGeneratedCode}
                    language="typescript"
                    showLineNumbers
                  />
                ) : (
                  <div className="h-full flex items-center justify-center text-30x-muted">
                    <div className="text-center">
                      <CodeIcon className="size-12 mx-auto mb-4 opacity-30" />
                      <p className="text-sm">
                        {isBuilding
                          ? "Generando código..."
                          : "El código aparecerá aquí cuando tu herramienta esté lista"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
