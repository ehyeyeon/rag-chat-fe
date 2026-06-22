"use client";

import { useState } from "react";

interface Props {
  onSend: (text: string) => void;
}

export default function ChatInput({ onSend }: Props) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) return;

    onSend(text);
    setText("");
  };

  return (
    <div className="border-t bg-white p-4">
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }
          }}
          placeholder="질문을 입력하세요."
          className="flex-1 rounded-lg border px-4 py-3 outline-none focus:border-blue-500"
        />

        <button
          onClick={handleSubmit}
          className="rounded-lg bg-blue-600 px-6 text-white hover:bg-blue-700"
        >
          전송
        </button>
      </div>
    </div>
  );
}
