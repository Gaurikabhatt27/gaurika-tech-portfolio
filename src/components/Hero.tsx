"use client"

import { motion } from "framer-motion";
import IsometricDataPipeline from "./IsometricDataPipeline";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[85vh] pt-32 pb-16 px-6 max-w-7xl mx-auto flex flex-col justify-center overflow-hidden">

      {/* Integrated 3D Isometric AI Processing Engine (Occupies ~60% of Hero, overflows container seamlessly) */}
      <IsometricDataPipeline />

      {/* Atmospheric Ambient Lighting */}
      <div className="absolute top-[15%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/08 blur-[180px] rounded-full pointer-events-none z-0"></div>

      {/* Hero Content */}
      <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">

        {/* Left Side: Name, Role, Dominant Heading, Value Proposition & Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 flex flex-col items-start text-left"
        >
          {/* Name & Role Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/20 backdrop-blur-md mb-6">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="text-xs font-mono font-bold text-white">Gaurika Bhatt</span>
            <span className="text-slate-500">•</span>
            <span className="text-xs font-mono text-cyan-300">Machine Learning Engineer</span>
          </div>

          {/* Dominant Headline */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.05]">
            Turning{" "}
            <span className="text-gradient-cyan">
              Data
            </span>
            <br />
            Into Intelligent Solutions.
          </h1>

          {/* Concise Value Proposition */}
          <p className="mt-6 text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed font-light">
            Computer Science undergraduate specializing in Machine Learning, Natural Language Processing, and intelligent software systems. I build AI-powered applications that combine data, automation, and scalable engineering to solve practical problems.
          </p>

          {/* Sleek Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <a
              href="#projects"
              className="group px-7 py-3.5 rounded-full bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:shadow-[0_0_35px_rgba(34,211,238,0.5)] hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>View AI Systems</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a
              href="#resume"
              className="group px-6 py-3.5 rounded-full bg-[#081534]/60 border border-white/10 hover:border-cyan-400/40 text-slate-200 hover:text-white font-bold text-xs tracking-wider uppercase backdrop-blur-md hover:scale-105 transition-all flex items-center gap-2"
            >
              <span>Download Resume</span>
              <svg className="w-4 h-4 text-cyan-400 group-hover:translate-y-0.5 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </a>
          </div>
        </motion.div>

      </div>

    </section>
  );
}


