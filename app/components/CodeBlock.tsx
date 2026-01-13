"use client";

import { useState, useMemo } from "react";
import { Copy01, Check } from "@untitledui/icons";
import { cx } from "@/utils/cx";

interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  className?: string;
}

// Simple syntax highlighter for JavaScript/TypeScript/JSX
function highlightCode(code: string): string {
  // Order matters - process more specific patterns first
  const patterns: [RegExp, string][] = [
    // Comments (must be first to avoid being matched by other patterns)
    [/(\/\/.*$)/gm, '<span class="token-comment">$1</span>'],
    [/(\/\*[\s\S]*?\*\/)/g, '<span class="token-comment">$1</span>'],

    // Strings (double and single quotes, template literals)
    [/("(?:[^"\\]|\\.)*")/g, '<span class="token-string">$1</span>'],
    [/('(?:[^'\\]|\\.)*')/g, '<span class="token-string">$1</span>'],
    [/(`(?:[^`\\]|\\.)*`)/g, '<span class="token-string">$1</span>'],

    // JSX tags
    [/(&lt;\/?)([\w]+)/g, '$1<span class="token-jsx-tag">$2</span>'],
    [/(<\/?)([\w]+)/g, '$1<span class="token-jsx-tag">$2</span>'],

    // Keywords
    [/\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|new|typeof|instanceof|in|of|class|extends|import|export|default|from|as|async|await)\b/g, '<span class="token-keyword">$1</span>'],

    // Types (TypeScript)
    [/\b(string|number|boolean|void|null|undefined|any|never|unknown|object|Array|Promise|Record|Partial|Required|Pick|Omit)\b/g, '<span class="token-keyword">$1</span>'],

    // React hooks and common functions
    [/\b(useState|useEffect|useRef|useMemo|useCallback|useContext|useReducer|useLayoutEffect)\b/g, '<span class="token-function">$1</span>'],

    // Function calls
    [/\b([a-zA-Z_$][\w$]*)\s*\(/g, '<span class="token-function">$1</span>('],

    // Numbers
    [/\b(\d+\.?\d*)\b/g, '<span class="token-number">$1</span>'],

    // Properties after dot
    [/\.([a-zA-Z_$][\w$]*)/g, '.<span class="token-property">$1</span>'],

    // Operators
    [/(===|!==|==|!=|<=|>=|&&|\|\||=>|\+\+|--|\+=|-=|\*=|\/=)/g, '<span class="token-operator">$1</span>'],
  ];

  let highlighted = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  for (const [pattern, replacement] of patterns) {
    highlighted = highlighted.replace(pattern, replacement);
  }

  return highlighted;
}

export function CodeBlock({
  code,
  language = "typescript",
  showLineNumbers = true,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const highlightedCode = useMemo(() => highlightCode(code), [code]);
  const lines = highlightedCode.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className={cx("relative rounded-xl overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#161616] border-b border-30x">
        <span className="text-xs text-30x-muted font-medium uppercase tracking-wider">
          {language}
        </span>
        <button
          onClick={handleCopy}
          className={cx(
            "flex items-center gap-1.5 text-xs transition-colors",
            copied ? "text-30x-accent" : "text-30x-muted hover:text-30x-secondary"
          )}
        >
          {copied ? (
            <>
              <Check className="size-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy01 className="size-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <div className="code-block overflow-x-auto p-4 scrollbar-30x">
        <pre className="text-sm leading-relaxed">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="flex">
                {showLineNumbers && (
                  <span className="code-line-number select-none w-10 pr-4 text-right shrink-0">
                    {i + 1}
                  </span>
                )}
                <span
                  className="flex-1"
                  dangerouslySetInnerHTML={{ __html: line || '&nbsp;' }}
                />
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
