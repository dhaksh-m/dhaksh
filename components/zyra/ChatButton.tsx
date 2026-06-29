'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';

interface ChatButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function ChatButton({ isOpen, onClick }: ChatButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(125,82,253,0.6)] focus:outline-none focus:ring-2 focus:ring-secondary/50 border border-primary/20"
      aria-label="Toggle chat assistant"
    >
      {/* Background glow pulse effect */}
      <span className="absolute inset-0 rounded-full bg-primary/40 -z-10 animate-ping" />

      {isOpen ? (
        <X className="w-6 h-6" />
      ) : (
        <div className="relative">
          <MessageSquare className="w-6 h-6" />
          {/* Glowing Notification indicator dot */}
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-secondary border border-primary animate-pulse" />
        </div>
      )}
    </motion.button>
  );
}
