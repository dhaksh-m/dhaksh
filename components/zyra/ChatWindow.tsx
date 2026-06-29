'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, X, RefreshCw } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_QUESTIONS = [
  'Show featured projects',
  'What is Dhaksh\'s tech stack?',
  'Where has Dhaksh interned?',
  'How do I contact Dhaksh?'
];

export default function ChatWindow({ isOpen, onClose }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Greetings.\nI'm ZYRA, Dhaksh's personal AI assistant.\nHow may I assist you today?"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || "I encountered an issue processing that query. Please try again.";
      
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);

    } catch (error) {
      console.error('ZYRA Chat Error:', error);
      setMessages((prev) => [
        ...prev, 
        { 
          role: 'assistant', 
          content: "I am having trouble connecting to the host server. Please verify your connection or try again shortly." 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputValue);
  };

  const resetChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: "Greetings.\nI'm ZYRA, Dhaksh's personal AI assistant.\nHow may I assist you today?"
      }
    ]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-24 right-6 z-40 w-[90%] sm:w-[400px] h-[500px] max-h-[80vh] rounded-2xl glass-panel border border-primary/20 shadow-2xl flex flex-col overflow-hidden bg-background/95 md:bg-surface/85 backdrop-blur-xl"
        >
          {/* Glowing gradient strip on top header */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-primary pointer-events-none" />

          {/* Header */}
          <div className="p-4 bg-surface/50 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-primary/20 border border-primary/30">
                <Bot className="w-5 h-5 text-secondary animate-pulse-slow" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-wide flex items-center gap-1.5">
                  ZYRA AI <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-ping" />
                  <span className="text-[10px] text-muted">Active Agent</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Reset chat button */}
              <button 
                onClick={resetChat}
                className="p-1.5 rounded-md hover:bg-white/5 text-muted hover:text-white transition-colors"
                title="Reset conversation"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              {/* Close button */}
              <button
                onClick={onClose}
                className="p-1.5 rounded-md hover:bg-white/5 text-muted hover:text-white transition-colors"
                title="Close Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Conversation history area */}
          <div className="flex-grow overflow-y-auto p-4 flex flex-col gap-4 scrollbar-none">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div className={`p-1.5 rounded-full h-8 w-8 shrink-0 flex items-center justify-center border ${
                  msg.role === 'user' 
                    ? 'bg-secondary/15 border-secondary/20' 
                    : 'bg-primary/10 border-primary/20'
                }`}>
                  {msg.role === 'user' ? (
                    <User className="w-4 h-4 text-secondary" />
                  ) : (
                    <Bot className="w-4 h-4 text-primary" />
                  )}
                </div>

                {/* Bubble message */}
                <div className={`p-3.5 rounded-2xl max-w-[80%] text-xs leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-tr-none'
                    : 'glass-panel text-muted rounded-tl-none border-white/5'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Waiting response dots */}
            {isLoading && (
              <div className="flex gap-2.5 items-center">
                <div className="p-1.5 rounded-full h-8 w-8 shrink-0 flex items-center justify-center border bg-primary/10 border-primary/20">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="glass-panel p-3.5 rounded-2xl rounded-tl-none border-white/5 flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick presets prompts (visible only when not waiting response) */}
          {!isLoading && messages.length === 1 && (
            <div className="px-4 pb-3 flex flex-wrap gap-1.5">
              {PRESET_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-[10px] font-semibold text-muted bg-white/5 border border-white/5 hover:border-primary/20 hover:text-white px-2.5 py-1.5 rounded-full cursor-pointer transition-all duration-200"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Chat input box */}
          <form 
            onSubmit={handleFormSubmit}
            className="p-4 bg-surface/30 border-t border-white/5 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask ZYRA something..."
              disabled={isLoading}
              className="glass-input flex-grow px-4 py-2.5 text-xs h-10 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="h-10 w-10 shrink-0 rounded-lg bg-primary hover:bg-primary/90 text-white flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed border border-primary/20"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
