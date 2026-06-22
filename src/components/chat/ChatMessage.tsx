import { Message } from "@/types/chat";
import SourceList from "./SoruceList";

interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-2xl rounded-xl p-4 ${
          isUser ? "bg-blue-600 text-white" : "bg-white border"
        }`}
      >
        <p>{message.content}</p>

        {!isUser && message.sources && <SourceList sources={message.sources} />}
      </div>
    </div>
  );
}
