"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import ChatMessage from "./components/ChatMessage";
import type { UIMessage } from "ai";

/* ---------- TYPE GUARD (VERY IMPORTANT) ---------- */
function isRenderableMessage(
  message: UIMessage
): message is UIMessage & { role: "user" | "assistant" } {
  return message.role === "user" || message.role === "assistant";
}

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat();

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">

      {/* CHAT MESSAGES */}
      {messages
        .filter(isRenderableMessage)
        .map((message) => {
          // combine streaming parts into single text
          const text = message.parts
            .filter((part) => part.type === "text")
            .map((part) => part.text)
            .join("");

          return (
            <ChatMessage
              key={message.id}
              role={message.role}
              text={text}
            />
          );
        })}

      {/* INPUT BOX */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim()) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          className="fixed dark:bg-zinc-900 bottom-0 w-full max-w-md p-2 mb-8 border border-zinc-300 dark:border-zinc-800 rounded shadow-xl"
          value={input}
          placeholder="Ask anything..."
          onChange={(e) => setInput(e.currentTarget.value)}
        />
      </form>
    </div>
  );
}
