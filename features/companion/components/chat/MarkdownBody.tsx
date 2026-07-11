"use client";

import type { ReactNode } from "react";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { CodeBlock } from "./CodeBlock";
import { ImagePreview } from "./ImagePreview";
import { cn } from "@/lib/utils";

interface MarkdownBodyProps {
  content: string;
  className?: string;
  streaming?: boolean;
}

function extractText(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node) {
    const el = node as { props?: { children?: ReactNode } };
    return extractText(el.props?.children);
  }
  return "";
}

const components: Components = {
  pre({ children }) {
    return <>{children}</>;
  },
  code({ className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || "");
    const text = extractText(children).replace(/\n$/, "");
    const isBlock = Boolean(match) || text.includes("\n");

    if (isBlock) {
      return <CodeBlock code={text} language={match?.[1]} />;
    }

    return (
      <code className={cn("chat-inline-code", className)} {...props}>
        {children}
      </code>
    );
  },
  img({ src, alt }) {
    if (!src || typeof src !== "string") return null;
    return <ImagePreview src={src} alt={alt || ""} />;
  },
  a({ href, children }) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="chat-link">
        {children}
      </a>
    );
  },
};

export function MarkdownBody({ content, className, streaming }: MarkdownBodyProps) {
  return (
    <div className={cn("chat-markdown", streaming && "chat-markdown--streaming", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
