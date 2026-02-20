"use client";

import { default as MarkdownPreview } from "@uiw/react-markdown-preview";
import "@uiw/react-markdown-preview/markdown.css";

type Props = {
  text: string;
  role: "user" | "assistant";
};

export default function ChatMessage({ text, role }: Props) {
  const isUser = role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        marginBottom: 18,
      }}
    >
      <div
        style={{
          maxWidth: "70%",
          padding: 14,
          borderRadius: 14,
          background: isUser ? "#2b7cff" : "#f1f1f1",
          color: isUser ? "white" : "red",
        }}
      >
        <div data-color-mode="light">
          <MarkdownPreview source={text} style={{ padding: 8 }} />
        </div>
      </div>
    </div>
  );
}
