"use client";

import { motion } from "framer-motion";

// Replace public/resume.pdf with your latest resume PDF anytime to update both View and Download.
const RESUME_PDF_PATH = "/resume.pdf";
const RESUME_DOWNLOAD_FILENAME = "Gaurika_Bhatt_Resume.pdf";

export default function Resume() {
  return (
    <div className="py-12 relative px-6 overflow-hidden max-w-5xl mx-auto">
      {/* Background Ambience */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-900/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2 block">
          06 // RESUME
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
          Curriculum{" "}
          <span className="text-gradient-cyan">
            Vitae
          </span>
        </h2>
        <p className="text-slate-300 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
          View my latest resume in your browser or download a PDF copy for offline review.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-2xl mx-auto"
      >
        <div className="glass-card rounded-3xl p-8 md:p-10 border border-white/10 transition-all duration-500 group bg-[#060d24]/90 hover:border-cyan-400/40 hover:shadow-[0_0_35px_rgba(34,211,238,0.18)] relative overflow-hidden flex flex-col backdrop-blur-xl">
          {/* Inner ambient glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-cyan-500 to-blue-500 blur-[90px] opacity-10 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none rounded-full" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 block mb-1">
                PDF DOCUMENT
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight group-hover:text-cyan-300 transition-colors">
                Gaurika Bhatt — Resume
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>

          <p className="relative z-10 text-slate-300 text-sm leading-relaxed font-light mb-8">
            Includes my academic background in B.Tech Computer Science &amp; Engineering, technical stack across Data Science, Machine Learning, Big Data, and AI, along with featured projects and certifications.
          </p>

          {/* Action Buttons */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl border border-white/15 bg-white/[0.03] text-white font-semibold text-sm hover:bg-white/[0.08] hover:border-white/30 transition-all hover:-translate-y-0.5 shadow-lg backdrop-blur-sm"
            >
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Resume
            </a>

            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_FILENAME}
              className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 border border-cyan-300/30 text-white font-semibold text-sm hover:brightness-110 transition-all hover:-translate-y-0.5 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
