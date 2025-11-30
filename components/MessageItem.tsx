import React from "react";
import { Message, Language } from "../types";
import GroundingChip from "./GroundingChip";
import { UI_TEXT } from "../constants";

interface MessageItemProps {
  message: Message;
  language: Language;
}

// Simple formatter to handle basic markdown-like syntax for bolding
const formatText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      // Removed dark:text-white because the message bubble background is always white/light
      return (
        <strong key={index} className="font-bold text-slate-900">
          {" "}
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

const MessageItem: React.FC<MessageItemProps> = ({ message, language }) => {
  const isUser = message.role === "user";
  const hasGrounding =
    message.groundingMetadata?.groundingChunks &&
    message.groundingMetadata.groundingChunks.length > 0;
  const t = UI_TEXT[language];

  return (
    <div
      className={`flex w-full mb-6 ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 sm:p-5 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-white text-slate-800 border border-slate-100 rounded-bl-none"
        }`}
      >
        <div
          className={`prose prose-sm max-w-none leading-relaxed whitespace-pre-wrap ${
            isUser ? "text-white" : "text-slate-700"
          }`}
        >
          {formatText(message.text)}
        </div>

        {/* Render Grounding Chips (Maps/Web) */}
        {!isUser && hasGrounding && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap">
            <div className="w-full text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
              {t.sources}
            </div>
            {message.groundingMetadata?.groundingChunks?.map((chunk, idx) => (
              <GroundingChip key={idx} chunk={chunk} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageItem;
