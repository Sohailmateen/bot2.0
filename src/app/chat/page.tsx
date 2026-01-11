"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  MessageSquare, Plus, Trash2, Menu, X, ChevronLeft, LogOut, ArrowUp,
  LogIn, UserPlus, Mail, Lock, AlertCircle, Loader2, ArrowRight, Sparkles,
  User as UserIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "@/context/AuthContext";
import { useSuggestions } from "@/hooks/useSuggestions";
import { fetchWithTimeout } from "@/lib/auth-utils";

// Auth Overlay Component
const AuthOverlay = () => {
  const { login } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    if (!isLoginView && (!name || name.length < 2)) {
      setError("Please enter your full name");
      return false;
    }
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setError("");
    setIsLoading(true);

    try {
      const endpoint = isLoginView ? "/api/auth/login" : "/api/auth/register";
      const body = isLoginView ? { email, password } : { email, password, name };

      const res = await fetchWithTimeout(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        timeout: 10000
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");

      if (isLoginView) {
        login(data.user);
      } else {
        // Auto login after register
        const loginRes = await fetchWithTimeout("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
          timeout: 10000
        });
        const loginData = await loginRes.json();
        if (loginRes.ok) login(loginData.user);
        else setIsLoginView(true); // Fallback
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-zinc-950/40 backdrop-blur-md p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-zinc-200 dark:border-zinc-800 p-8 sm:p-10 relative overflow-hidden"
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/10 dark:bg-blue-500/10 mb-4 transition-colors">
            {isLoginView ? (
              <LogIn className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            ) : (
              <UserPlus className="w-7 h-7 text-blue-600 dark:text-blue-400" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
            {isLoginView ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm font-medium">
            {isLoginView
              ? "Sign in to save your conversation history"
              : "Join our community to access history"}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 rounded-2xl text-xs border border-red-100 dark:border-red-500/20 flex items-start gap-3"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="font-semibold">{error}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginView && (
            <div className="relative group">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 focus:border-blue-500 dark:focus:border-blue-500/50 outline-none transition-all text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
                required
              />
            </div>
          )}
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 focus:border-blue-500 dark:focus:border-blue-500/50 outline-none transition-all text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
              required
            />
          </div>
          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-blue-500 transition-colors" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 focus:border-blue-500 dark:focus:border-blue-500/50 outline-none transition-all text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-zinc-900 dark:bg-zinc-50 hover:bg-zinc-800 dark:hover:bg-white text-zinc-50 dark:text-zinc-950 font-bold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>{isLoginView ? "Sign In" : "Sign Up"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 flex flex-col gap-3">
          <button
            onClick={() => { setIsLoginView(!isLoginView); setError(""); }}
            className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-bold"
          >
            {isLoginView ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>

        </div>
      </motion.div>
    </div>
  );
};

interface Message {
  id: number | string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date | string;
}


interface ChatSession {
  _id: string;
  title: string;
  updatedAt: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    text: "Hello! I'm your college assistant. I can help you with admissions, courses, faculty information, and campus life. What would you like to know?",
    sender: "bot",
    timestamp: new Date(),
  },
];

const QUICK_SUGGESTIONS = [
  "Admission Requirements",
  "Course Offered",
  "Campus Tours",
  "Scholarships",
  "Faculty Directory",
  "Tuition Fees",
  "Housing Options",
  "Academic Calendar"
];

export default function ChatPage() {
  const { user, login, logout, loading, isLoggingOut } = useAuth();
  const { getSuggestions } = useSuggestions();

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);

  // Sidebar State
  const [history, setHistory] = useState<ChatSession[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch History on Mount
  const fetchHistory = useCallback(async () => {
    if (!user) return;

    try {
      setLoadingHistory(true);
      const res = await fetch("/api/chat/history");
      if (res.ok) {
        const data = await res.json();
        setHistory(data.chats || []);
      }
    } catch (error) {
      console.error("Failed to fetch history", error);
    } finally {
      setLoadingHistory(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchHistory();
    }
  }, [fetchHistory, user]);

  // Load a specific chat
  const handleSelectChat = async (chatId: string) => {
    if (chatId === currentChatId) return; // Already selected

    // Optimistic UI update
    setCurrentChatId(chatId);
    setMessages([]); // Clear current messages
    setIsSidebarOpen(false); // Close mobile sidebar

    try {
      setIsTyping(true);
      const res = await fetch(`/api/chat/history?id=${chatId}`);
      if (res.ok) {
        const data = await res.json();
        const chat = data.chat;
        if (chat && chat.messages) {
          // Transform DB messages to UI messages
          const formattedMessages = chat.messages.map((m: any) => ({
            id: m._id || Date.now() + Math.random(),
            text: m.content,
            sender: m.role === 'assistant' ? 'bot' : 'user', // Map role to sender
            timestamp: m.timestamp
          }));
          setMessages(formattedMessages);
        }
      }
    } catch (error) {
      console.error("Failed to load chat", error);
      addMessage("Failed to load conversation history.", "bot");
    } finally {
      setIsTyping(false);
      setTimeout(scrollToBottom, 100);
    }
  };

  const deleteChat = async (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this chat?")) return;

    try {
      const res = await fetch(`/api/chat/history?id=${chatId}`, { method: 'DELETE' });
      if (res.ok) {
        setHistory(prev => prev.filter(c => c._id !== chatId));
        if (currentChatId === chatId) {
          handleNewChat();
        }
      }
    } catch (error) {
      console.error("Failed to delete chat", error);
    }
  };

  const handleNewChat = () => {
    setCurrentChatId(null);
    setMessages(INITIAL_MESSAGES);
    setIsSidebarOpen(false);
  };

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (!isTyping) {
      // Small timeout to allow render
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isTyping, currentChatId]); // Refocus on typing end or chat switch

  // Network status detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addMessage = useCallback((text: string, sender: "user" | "bot") => {
    const newMessage: Message = {
      id: Date.now() + Math.random(),
      text,
      sender,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || isTyping) return;

    addMessage(trimmedInput, "user");
    setInput("");
    setIsTyping(true);

    const botMsgId = Date.now().toString();
    let hasStarted = false;

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmedInput,
          chatId: currentChatId,
          sessionId: "user-session-v1"
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

      const newChatId = res.headers.get("X-Chat-Id");
      if (newChatId && !currentChatId) {
        setCurrentChatId(newChatId);
        // Refresh history to show the new chat in sidebar
        fetchHistory();
      }

      if (!res.body) throw new Error("No response body");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: DONE } = await reader.read();
        done = DONE;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });

          if (!hasStarted) {
            setIsTyping(false);
            hasStarted = true;
            setMessages(prev => [...prev, {
              id: botMsgId,
              text: chunk,
              sender: "bot",
              timestamp: new Date()
            }]);
          } else {
            setMessages(prev => prev.map(msg =>
              msg.id === botMsgId
                ? { ...msg, text: msg.text + chunk }
                : msg
            ));
          }
        }
      }

    } catch (err) {
      const errorMessage = err instanceof Error && err.name === 'AbortError'
        ? "Request timed out. Please try again."
        : !isOnline
          ? "You appear to be offline. Please check your connection."
          : "Sorry, I'm experiencing technical difficulties. Please try again shortly.";

      if (!hasStarted) {
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: botMsgId,
          text: errorMessage,
          sender: "bot",
          timestamp: new Date()
        }]);
      } else {
        setMessages(prev => prev.map(msg =>
          msg.id === botMsgId
            ? { ...msg, text: errorMessage }
            : msg
        ));
      }
    } finally {
      setIsTyping(false);
      // Ensure focus returns to input after sending
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };



  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);

    if (value.length >= 2) {
      const newSuggestions = getSuggestions(value);
      setSuggestions(newSuggestions);
      setShowSuggestions(newSuggestions.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
    inputRef.current?.focus();
    setSuggestions([]);
    setShowSuggestions(false);
  };



  const formatTime = (date: Date | string) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date(date));
  };

  if (loading) return <div className="flex h-screen items-center justify-center p-4 bg-slate-50 text-slate-500">Loading Assistant...</div>;

  return (
    <div className="flex bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden h-[calc(100vh-64px)]">
      {/* Auth Overlay - Prevent flash during logout */}
      {!user && !isLoggingOut && <AuthOverlay />}

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar - History */}
      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition duration-300 ease-in-out z-30 w-72 bg-white/80 backdrop-blur-xl border-r border-white/40 flex flex-col h-full shadow-2xl md:shadow-none`}>
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-slate-800 text-lg">History</h2>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-slate-500 hover:text-slate-800"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-3">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-all font-medium shadow-md hover:shadow-lg active:scale-95"
          >
            <Plus size={18} />
            <span>New Chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 custom-scrollbar">
          {loadingHistory ? (
            <div className="flex justify-center py-4">
              <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm">
              No history yet
            </div>
          ) : (
            history.map((chat) => (
              <div
                key={chat._id}
                onClick={() => handleSelectChat(chat._id)}
                className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 border border-transparent ${currentChatId === chat._id
                  ? 'bg-blue-50 border-blue-100 text-blue-700 shadow-sm'
                  : 'hover:bg-white hover:border-white/50 hover:shadow-sm text-slate-600'
                  }`}
              >
                <div className="flex items-center gap-3 overflow-hidden">

                  <MessageSquare size={16} className={`flex-shrink-0 ${currentChatId === chat._id ? 'text-blue-500' : 'text-slate-400'}`} />
                  <span className="truncate text-sm font-medium">{chat.title || "New Conversation"}</span>
                </div>
                <button
                  onClick={(e) => deleteChat(e, chat._id)}
                  className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-red-50 rounded-lg"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* User Profile Mini - High Contrast Edition */}
        <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-20 relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-zinc-900 dark:bg-zinc-50 flex items-center justify-center text-white dark:text-black text-sm font-bold shadow-lg">
              {user?.name?.[0] || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-black text-black dark:text-white truncate">
                {user?.name || "User"}
              </p>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${isOnline ? "bg-emerald-600 dark:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" : "bg-zinc-400"}`}></span>
                <p className="text-[10px] font-black text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">
                  {isOnline ? "Active Now" : "Offline"}
                </p>
              </div>
            </div>
            {(user) && (
              <button
                onClick={() => {
                  logout();
                }}
                className="p-2.5 text-zinc-500 hover:text-red-500 hover:bg-red-50 dark:text-zinc-400 dark:hover:text-red-400 dark:hover:bg-red-500/10 rounded-xl transition-all border border-transparent hover:border-red-100 dark:hover:border-red-500/20 shadow-sm hover:shadow-md"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-full relative w-full">
        {/* Mobile Header for Sidebar Toggle */}
        <div className="md:hidden flex items-center px-4 py-3 bg-white/80 backdrop-blur-md border-b border-white/20 z-10 sticky top-0">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 text-slate-600 hover:text-blue-600 rounded-lg">
            <Menu size={24} />
          </button>
          <span className="ml-2 font-bold text-slate-800">College Assistant</span>
        </div>

        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Chat Area - Centered Content */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-5xl mx-auto h-full overflow-hidden">

          {/* Conditional Header */}
          {messages.length < 3 && (
            <div className="w-full max-w-4xl mb-4 text-center mt-8 px-4">
              <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-900 bg-clip-text text-transparent mb-2">
                College Assistant
              </h1>
              <p className="text-slate-600">
                Ask me anything about admissions, courses, faculty, and campus life
              </p>
            </div>
          )}

          {/* Enhanced Chat Container */}
          <div className="flex-1 w-full flex flex-col overflow-hidden relative">

            {/* Chat Messages */}
            <div
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 custom-scrollbar scroll-smooth"
              aria-live="polite"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} animate-fadeIn`}
                >
                  <div
                    className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-3.5 shadow-sm relative leading-relaxed ${message.sender === "user"
                      ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-none"
                      : "bg-white/90 backdrop-blur-sm border border-white/50 text-slate-700 rounded-tl-none"
                      }`}
                  >
                    {message.sender === "bot" ? (
                      <div className="prose prose-sm max-w-none text-slate-700 prose-p:leading-relaxed prose-pre:bg-slate-100 prose-pre:text-slate-700">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={{
                            a: ({ node, ...props }) => <a {...props} className="text-blue-600 hover:text-blue-800 underline" target="_blank" rel="noopener noreferrer" />,
                            ul: ({ node, ...props }) => <ul {...props} className="list-disc pl-4 space-y-1" />,
                            ol: ({ node, ...props }) => <ol {...props} className="list-decimal pl-4 space-y-1" />,
                          }}
                        >
                          {message.text}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <div className="whitespace-pre-wrap">{message.text}</div>
                    )}

                    <div
                      className={`text-[10px] mt-1 text-right ${message.sender === "user"
                        ? "text-blue-100"
                        : "text-slate-400"
                        }`}
                    >
                      {formatTime(message.timestamp)}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start animate-fadeIn" role="status" aria-label="Assistant is typing">
                  <div className="bg-white/80 backdrop-blur-sm border border-white/40 rounded-2xl px-4 py-3 shadow-lg">
                    <div className="flex space-x-1" aria-hidden="true">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} aria-hidden="true" />
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 bg-transparent">
              <div className="max-w-3xl mx-auto">

                {/* Main Input Box with Send Button */}
                <div className="relative mb-4">
                  <div className="flex items-center gap-3 bg-white rounded-full border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 px-5 py-2.5">
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={handleInputChange}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSend();
                          setSuggestions([]);
                        }
                      }}
                      placeholder="Ask about admissions, courses, campus life..."
                      disabled={isTyping}
                      className="flex-1 bg-transparent outline-none text-slate-700 placeholder:text-slate-400 text-sm md:text-base disabled:opacity-60"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!input.trim() || isTyping}
                      className="p-2.5  bg-black text-white rounded-xl hover:shadow-md hover:scale-105 active:scale-95 disabled:opacity-100 disabled:hover:scale-100 transition-all duration-200 flex-shrink-0"
                    >
                      <ArrowUp size={18} className={isTyping ? "animate-pulse" : ""} />
                    </button>
                  </div>
                </div>

                {/* Smart Suggestions (when typing) */}
                {showSuggestions && (
                  <div className="mb-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/50 overflow-hidden animate-fadeIn">
                    <div className="p-1.5 max-h-52 overflow-y-auto custom-scrollbar">
                      {suggestions.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => handleSuggestionClick(s)}
                          className="w-full text-left px-3 py-2 text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors rounded-lg text-xs font-medium truncate flex items-center group"
                        >
                          <span className="w-1 h-1 rounded-full bg-slate-300 group-hover:bg-blue-400 mr-2 transition-colors"></span>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Suggestion Chips (Only when input empty and first message) */}
                {!input && messages.length === 1 && (
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {QUICK_SUGGESTIONS.slice(0, 5).map((s, i) => (
                        <button
                          key={i}
                          onClick={() => handleSuggestionClick(s)}
                          className="px-3.5 py-1.5 bg-white/80 border border-slate-200 rounded-full text-xs text-slate-600 hover:bg-white hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm hover:shadow-md whitespace-nowrap font-medium"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {QUICK_SUGGESTIONS.slice(5).map((s, i) => (
                        <button
                          key={i}
                          onClick={() => handleSuggestionClick(s)}
                          className="px-3.5 py-1.5 bg-white/80 border border-slate-200 rounded-full text-xs text-slate-600 hover:bg-white hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm hover:shadow-md whitespace-nowrap font-medium"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-center text-[10px] text-slate-400 mt-3 font-medium opacity-70">
                  AMC College AI Assistant •
                  <span className={`ml-1 ${isOnline ? "text-green-500" : "text-red-500"}`}>
                    {isOnline ? "Online" : "Offline"}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; height: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.3); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.5); }
      `}</style>
    </div>
  );
}
