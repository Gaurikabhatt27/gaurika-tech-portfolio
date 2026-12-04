"use client";

import { motion } from "framer-motion";

const profileCards = [
  {
    id: "who-i-am",
    title: "Who I Am",
    badge: "ACADEMIC PROFILE",
    icon: (
      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    content:
      "Final-year B.Tech Computer Science and Engineering student at Lovely Professional University with a strong interest in Data Science, Data Analytics, Machine Learning, and Artificial Intelligence."
  },
  {
    id: "what-i-build",
    title: "What I Build",
    badge: "TECHNICAL EXPERIENCE",
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    content:
      "I work with Python, data analysis, machine learning, big data tools like Apache Spark, and AI APIs to turn raw datasets into meaningful insights and practical AI-powered applications."
  },
  {
    id: "current-focus",
    title: "Current Focus",
    badge: "LEARNING & GROWTH",
    icon: (
      <svg className="w-5 h-5 text-cyan-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    content:
      "Currently strengthening my skills in advanced AI application development and data engineering through projects spanning predictive modeling, distributed processing, and NoSQL analytics."
  },
  {
    id: "engineering-approach",
    title: "Engineering Approach",
    badge: "PROBLEM SOLVING",
    icon: (
      <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    content:
      "Focused on clean, reproducible code, rigorous data exploration, and clear model evaluation to build dependable systems that address concrete real-world problems."
  }
];

export default function About() {
  return (
    <div className="relative px-6 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Dominant Heading */}
      <div className="flex flex-col items-start">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
          01 // ABOUT
        </span>
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">
          PROFESSIONAL{" "}
          <span className="text-gradient-cyan">
            PROFILE
          </span>
        </h2>
      </div>

      {/* 4 Compact Profile Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {profileCards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative rounded-2xl border border-white/10 bg-[#060c21]/80 p-5 sm:p-6 flex flex-col justify-between hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center">
                  {card.icon}
                </div>
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest bg-[#04091a] px-2.5 py-0.5 rounded-full border border-white/05">
                  {card.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {card.title}
              </h3>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                {card.content}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
