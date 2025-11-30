'use client';

import { motion } from 'framer-motion';

// A simple chat bubble icon
const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785A5.969 5.969 0 006 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337z" />
  </svg>
);


export default function VouchBotIcon() {
  return (
    <motion.div
      className="fixed bottom-8 left-8 z-50"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <button
        className="bg-gold text-midnight-blue p-4 rounded-full shadow-lg flex items-center justify-center hover:bg-opacity-90 transition-colors"
        aria-label="Chat with VouchBot"
      >
        <ChatIcon />
      </button>
      {/* The text bubble can be added here on hover later */}
    </motion.div>
  );
}
