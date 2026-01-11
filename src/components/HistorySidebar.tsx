"use client";

import { MessageSquare, Plus, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cnHelper(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Chat {
    _id: string;
    title: string;
    updatedAt: string;
}

interface HistorySidebarProps {
    isOpen: boolean;
    onClose: () => void;
    chats: Chat[];
    currentChatId: string | null;
    onSelectChat: (id: string) => void;
    onNewChat: () => void;
    onDeleteChat: (id: string, e: React.MouseEvent) => void;
}

export default function HistorySidebar({
    isOpen,
    onClose,
    chats,
    currentChatId,
    onSelectChat,
    onNewChat,
    onDeleteChat
}: HistorySidebarProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay for mobile */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="md:hidden fixed inset-0 bg-black/50 z-30"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: -300 }}
                        animate={{ x: 0 }}
                        exit={{ x: -300 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed md:static inset-y-0 left-0 w-72 bg-bg-main/95 backdrop-blur-xl border-r border-slate-200/50 dark:border-white/5 z-40 flex flex-col h-full shadow-2xl md:shadow-none transition-colors duration-300"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-slate-200/50 dark:border-white/5 flex items-center justify-between">
                            <h2 className="font-semibold text-text-main">History</h2>
                            <button
                                onClick={onClose}
                                className="md:hidden p-2 hover:bg-surface rounded-lg text-slate-500"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* New Chat Button */}
                        <div className="p-4">
                            <button
                                onClick={() => {
                                    onNewChat();
                                    if (window.innerWidth < 768) onClose();
                                }}
                                className="w-full flex items-center justify-center gap-2 py-3 bg-brand hover:bg-brand/90 text-white rounded-xl transition-all shadow-lg shadow-brand/20 font-medium active:scale-95"
                            >
                                <Plus size={20} />
                                <span>New Chat</span>
                            </button>
                        </div>

                        {/* List */}
                        <div className="flex-1 overflow-y-auto p-3 space-y-2 scroller">
                            {chats.length === 0 ? (
                                <div className="text-center text-slate-400 mt-10 text-sm p-4">
                                    No conversation history found. Start a new chat!
                                </div>
                            ) : (
                                chats.map((chat) => (
                                    <button
                                        key={chat._id}
                                        onClick={() => {
                                            onSelectChat(chat._id);
                                            if (window.innerWidth < 768) onClose();
                                        }}
                                        className={cnHelper(
                                            "w-full text-left p-3 rounded-xl flex items-center gap-3 transition-all group",
                                            currentChatId === chat._id
                                                ? "bg-brand/10 text-brand font-medium"
                                                : "text-slate-500 hover:text-text-main hover:bg-surface"
                                        )}
                                    >
                                        <MessageSquare size={18} className="flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                            <div className="truncate text-sm">
                                                {chat.title || "New Chat"}
                                            </div>
                                            <div className="text-[10px] opacity-60">
                                                {new Date(chat.updatedAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <div
                                            onClick={(e) => onDeleteChat(chat._id, e)}
                                            className="p-1.5 opacity-0 group-hover:opacity-100 names-fade transition-opacity hover:bg-accent/10 hover:text-accent rounded-lg"
                                            title="Delete chat"
                                        >
                                            <Trash2 size={14} />
                                        </div>
                                    </button>
                                ))
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
