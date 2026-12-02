"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCheck,
  MessageSquare,
  Search,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

function MarketplaceMessagesContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();
  const { language } = useLanguage();
  const isHi = language === "hi";

  const initialWithUserId = searchParams.get("with") || searchParams.get("withUserId");
  const [activeWithUser, setActiveWithUser] = useState<any>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const [loadingConversations, setLoadingConversations] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?redirect=/marketplace/messages");
      return;
    }

    if (user) {
      loadConversations();
    }
  }, [user, authLoading]);

  // When initial query param exists, auto-load or select that conversation
  useEffect(() => {
    if (initialWithUserId && user) {
      loadMessagesForUser(initialWithUserId);
    }
  }, [initialWithUserId, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadConversations = async () => {
    setLoadingConversations(true);
    try {
      const res = await fetch("/api/marketplace/messages");
      const data = await res.json();
      if (data.conversations) {
        setConversations(data.conversations);
        if (!initialWithUserId && data.conversations.length > 0) {
          selectConversation(data.conversations[0].user);
        }
      }
    } catch (err) {
      console.error("Failed to load conversations:", err);
    } finally {
      setLoadingConversations(false);
    }
  };

  const selectConversation = (otherUser: any) => {
    setActiveWithUser(otherUser);
    loadMessagesForUser(otherUser.id);
  };

  const loadMessagesForUser = async (targetUserId: string) => {
    setLoadingMessages(true);
    try {
      const res = await fetch(`/api/marketplace/messages?withUserId=${targetUserId}`);
      const data = await res.json();
      if (data.targetUser) {
        setActiveWithUser(data.targetUser);
      }
      if (data.messages) {
        setMessages(data.messages);
        if (!activeWithUser && !data.targetUser && data.messages.length > 0) {
          const first = data.messages[0];
          const other = first.senderId === user?.id ? first.receiver : first.sender;
          setActiveWithUser(other);
        }
      }
    } catch (err) {
      console.error("Failed to load chat history:", err);
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeWithUser || sending) return;

    const content = messageInput.trim();
    setMessageInput("");
    setSending(true);

    try {
      const res = await fetch("/api/marketplace/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiverId: activeWithUser.id,
          content,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, data.message]);
        // Refresh conversations to update preview
        loadConversations();
      }
    } catch (err) {
      console.error("Failed to send message:", err);
    } finally {
      setSending(false);
    }
  };

  if (authLoading || loadingConversations) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-bold text-neutral-600">Opening Messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F5] min-h-[calc(100vh-68px)] text-black py-4 sm:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-neutral-200 shadow-xs overflow-hidden flex flex-col md:flex-row h-[750px]">
          {/* Left Sidebar: Conversations List (Hidden on mobile if a chat is active) */}
          <div
            className={`w-full md:w-80 lg:w-96 border-b md:border-b-0 md:border-r border-neutral-200 flex-col shrink-0 ${
              activeWithUser ? "hidden md:flex" : "flex"
            }`}
          >
            <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
              <div>
                <h1 className="text-base font-extrabold text-black">{isHi ? "इनबॉक्स" : "Inbox"}</h1>
                <p className="text-[11px] text-neutral-500">
                  {isHi ? "क्रिएटर्स, ब्रांड्स व यात्री" : "Creators, Brands & Clients"}
                </p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EAFBF4] text-[#004F32]">
                Live Chat
              </span>
            </div>

            {/* Conversation Items */}
            <div className="flex-1 overflow-y-auto divide-y divide-neutral-100">
              {conversations.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <MessageSquare className="w-8 h-8 text-neutral-300 mx-auto" />
                  <p className="text-xs font-bold text-neutral-600">No active chats yet</p>
                  <p className="text-[11px] text-neutral-400">
                    Reach out to a creator from their profile page to begin a conversation.
                  </p>
                  <Link
                    href="/creators"
                    className="inline-block mt-2 px-3 py-1 rounded-full bg-black text-white text-[11px] font-bold"
                  >
                    Browse Creators
                  </Link>
                </div>
              ) : (
                conversations.map((c) => {
                  const isSelected = activeWithUser?.id === c.user.id;
                  return (
                    <button
                      key={c.user.id}
                      type="button"
                      onClick={() => selectConversation(c.user)}
                      className={`w-full p-4 text-left transition-colors flex items-center gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-[#EAFBF4] border-l-4 border-[#00AA6C]"
                          : "hover:bg-neutral-50"
                      }`}
                    >
                      <img
                        src={c.user.profilePhoto || "/images/avatar-default.svg"}
                        alt={c.user.name}
                        className="w-11 h-11 rounded-full object-cover border border-neutral-200 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs sm:text-sm font-extrabold text-black truncate">
                            {c.user.name}
                          </p>
                          <span className="text-[10px] font-bold text-neutral-400">
                            {new Date(c.lastMessageAt).toLocaleDateString([], {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-500 truncate mt-0.5">
                          {c.lastMessage}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Pane: Message Thread (Hidden on mobile if no chat is active) */}
          <div
            className={`flex-1 flex-col bg-[#FAFAF8] ${
              !activeWithUser ? "hidden md:flex" : "flex"
            }`}
          >
            {activeWithUser ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-neutral-200 bg-white flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    {/* Mobile Back Button */}
                    <button
                      type="button"
                      onClick={() => setActiveWithUser(null)}
                      className="md:hidden p-1.5 -ml-1 rounded-full hover:bg-neutral-100 text-neutral-700 cursor-pointer"
                      title="Back to inbox"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <img
                      src={activeWithUser.profilePhoto || "/images/avatar-default.svg"}
                      alt={activeWithUser.name}
                      className="w-10 h-10 rounded-full object-cover border border-neutral-200"
                    />
                    <div>
                      <p className="text-sm font-extrabold text-black">
                        {activeWithUser.name}
                      </p>
                      <p className="text-[10px] font-bold text-[#00AA6C] uppercase tracking-wider">
                        {activeWithUser.role || "Marketplace Member"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href="/marketplace/bookings"
                      className="px-3.5 py-1.5 rounded-full border border-neutral-200 text-xs font-bold hover:bg-neutral-50 text-neutral-700"
                    >
                      View Bookings
                    </Link>
                  </div>
                </div>

                {/* Messages Body */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
                  {loadingMessages ? (
                    <div className="py-8 text-center text-xs text-neutral-400 font-bold">
                      Loading conversation...
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="py-12 text-center text-xs text-neutral-400">
                      Start the conversation with {activeWithUser.name}!
                    </div>
                  ) : (
                    messages.map((m) => {
                      const isMe = m.senderId === user?.id;
                      return (
                        <div
                          key={m.id}
                          className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[78%] sm:max-w-md rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-medium leading-relaxed ${
                              isMe
                                ? "bg-black text-white rounded-br-xs"
                                : "bg-white text-black border border-neutral-200 rounded-bl-xs shadow-2xs"
                            }`}
                          >
                            <p>{m.content}</p>
                            <span
                              className={`block text-[9px] mt-1 text-right ${
                                isMe ? "text-neutral-400" : "text-neutral-400"
                              }`}
                            >
                              {new Date(m.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input Box */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-3 sm:p-4 bg-white border-t border-neutral-200 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder={`Message ${activeWithUser.name}...`}
                    className="flex-1 px-4 py-2.5 rounded-full border border-neutral-300 bg-[#F2F1EC] text-xs sm:text-sm font-semibold outline-none focus:border-black focus:bg-white transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!messageInput.trim() || sending}
                    className="p-2.5 rounded-full bg-black hover:bg-neutral-800 text-white disabled:opacity-40 cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center p-8 text-center text-neutral-400 text-xs">
                Select a conversation from the left to view messages.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarketplaceMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center p-8">
          <div className="text-center space-y-3">
            <div className="w-10 h-10 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-neutral-600">Loading Messages...</p>
          </div>
        </div>
      }
    >
      <MarketplaceMessagesContent />
    </Suspense>
  );
}
