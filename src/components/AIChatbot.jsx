
"use client";

import { useState } from "react";
import { Bot, X, Send, Loader2, MessageCircle } from "lucide-react";
import { publicApiRequest } from "@/lib/api";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! 👋 Welcome to Smart Waste Assistant. Ask me anything about waste collection and recycling.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const result = await publicApiRequest("/ai/chat", {
        method: "POST",
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: result.reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: error.message || "Sorry! Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-100">
      {isOpen && (
<div className="mb-4 flex h-120 w-[calc(100vw-40px)] max-w-90 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:w-90">          {/* Chat Header */}
          <div className="flex items-center justify-between bg-[#245C45] px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/20 p-2">
                <Bot size={22} />
              </div>

              <div>
                <h3 className="font-semibold">Smart Waste Assistant</h3>
                <p className="text-xs text-green-100">
                  AI Recycling Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 transition hover:bg-white/20"
              aria-label="Close chatbot"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap wrap-break-word rounded-2xl px-4 py-3 text-sm ${
                    item.role === "user"
                      ? "rounded-br-sm bg-[#245C45] text-white"
                      : "rounded-bl-sm border border-gray-200 bg-white text-gray-700"
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                  <Loader2 size={16} className="animate-spin" />
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Message Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t bg-white p-3"
          >
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about recycling..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-[#245C45] focus:ring-1 focus:ring-[#245C45] disabled:bg-gray-100"
            />

            <button
              type="submit"
              disabled={!message.trim() || loading}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#245C45] text-white transition hover:bg-[#173F31] disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#245C45] text-white shadow-lg transition hover:scale-105 hover:bg-[#173F31]"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={26} />}
      </button>
    </div>
  );
}
