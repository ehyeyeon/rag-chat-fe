"use client";

import { useState } from "react";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";

import { Message } from "@/types/chat";

const initialMessages: Message[] = [
  {
    id: "1",
    role: "user",
    content: "회원 탈퇴 API 권한은?",
  },
  {
    id: "2",
    role: "assistant",
    content: "회원 탈퇴 API는 ADMIN 권한이 필요합니다.",
    sources: ["API_가이드_v2.pdf"],
  },
];

export default function ChatWindow() {
  const [messages, setMessages] = useState(initialMessages);

  const handleSend = (text: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    const aiMessage: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "현재는 목업 응답입니다.",
      sources: ["회원관리_매뉴얼.pdf"],
    };

    setMessages((prev) => [...prev, userMessage, aiMessage]);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}
