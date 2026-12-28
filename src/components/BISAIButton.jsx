import React from 'react';

export default function BISAIButton({ onClick, onOpenAgent }) {
  const handleClick = onClick || onOpenAgent;
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 animate-fadeIn">
      <button
        onClick={handleClick}
        className="relative group flex items-center space-x-2.5 bg-gradient-to-r from-[#0B1F3A] via-[#122d54] to-[#0B1F3A] hover:from-orange-600 hover:via-amber-500 hover:to-orange-600 text-white font-bold pl-2 pr-4 py-2 rounded-full shadow-2xl shadow-[#0B1F3A]/40 hover:scale-105 transition-all duration-300 cursor-pointer border-2 border-orange-400/70"
        title="Open Pramaan AI Assistant (Voice & Chat - 22 Languages)"
        aria-label="Ask Pramaan AI"
      >
        <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-md shrink-0 overflow-hidden border border-orange-200">
          <img
            src="/pramaan-ai-logo.jpg"
            alt="Pramaan AI Logo"
            className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform"
          />
        </div>

        <div className="text-left leading-tight pr-0.5">
          <span className="text-xs sm:text-sm font-heading font-extrabold block tracking-tight">
            Ask Pramaan AI
          </span>
          <span className="text-[9px] font-mono text-orange-300 group-hover:text-white/90 block">
            Voice & Chat • 22 Langs
          </span>
        </div>

        <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#0B1F3A]"></span>
        </span>
      </button>
    </div>
  );
}
