"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ProfilePopupProps {
  onClose: () => void;
}

const highlights = [
  { icon: "🎓", label: "B.Tech CSE", detail: "CGPA 8.86 / 10" },
  { icon: "🤖", label: "AI / ML", detail: "Project-focused" },
  { icon: "💻", label: "DSA", detail: "Algorithmic problem solving" },
];

export default function ProfilePopup({ onClose }: ProfilePopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  const handleViewJourney = () => {
    onClose();
    const section = document.getElementById("experience");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      ref={popupRef}
      initial={{ opacity: 0, scale: 0.96, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="absolute top-full left-0 mt-3 w-[300px] sm:w-[340px] rounded-2xl bg-[#060c21]/95 border border-cyan-500/25 backdrop-blur-2xl shadow-[0_20px_60px_rgba(2,6,23,0.9),0_0_20px_rgba(34,211,238,0.08)] z-[60] overflow-hidden"
    >
      {/* Header with profile image */}
      <div className="px-5 pt-5 pb-4 border-b border-white/5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-cyan-500/40 shadow-[0_0_12px_rgba(34,211,238,0.3)] shrink-0">
              <Image
                src="/profile.png"
                alt="Gaurika Bhatt"
                width={44}
                height={44}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h3 className="text-sm font-black text-white tracking-tight leading-tight">
                Gaurika Bhatt
              </h3>
              <p className="text-[10px] font-mono font-semibold text-cyan-400 tracking-wider uppercase mt-0.5">
                Computer Science & Engineering Student
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close personal profile"
            className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/25 transition-all text-xs shrink-0 mt-0.5"
          >
            ✕
          </button>
        </div>

        <p className="text-xs text-slate-400 font-light leading-relaxed">
          Building AI-powered software, exploring machine learning, and continuously strengthening problem-solving and engineering skills.
        </p>

        {/* Status indicator */}
        <div className="flex items-center gap-2 mt-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)] animate-pulse" />
          <span className="text-[10px] font-mono font-medium text-emerald-400/90 tracking-wider uppercase">
            Open to Opportunities
          </span>
        </div>
      </div>

      {/* Highlights */}
      <div className="px-5 py-3.5 space-y-2">
        {highlights.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/5"
          >
            <span className="text-base leading-none">{item.icon}</span>
            <div className="flex-1 min-w-0">
              <span className="text-xs font-bold text-white block">{item.label}</span>
              <span className="text-[10px] text-slate-400 font-mono">{item.detail}</span>
            </div>
          </div>
        ))}
      </div>

      {/* View Journey CTA */}
      <div className="px-5 pb-4 pt-1">
        <button
          onClick={handleViewJourney}
          className="w-full py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs font-semibold tracking-wide hover:bg-cyan-500/15 hover:border-cyan-400/40 transition-all flex items-center justify-center gap-1.5"
        >
          View Journey
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}
