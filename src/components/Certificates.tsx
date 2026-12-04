"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  image?: string;
  link?: string;
  summary: string;
}

interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  summary: string;
}

const certifications: Certification[] = [
  {
    id: "linkedin-genai-partnership",
    title: "Generative AI: From Prompts to Partnership",
    issuer: "LinkedIn Learning",
    date: "November 2026",
    badge: "GENERATIVE AI",
    image: "/linkedin_genai_partnership.png",
    link: "https://drive.google.com/file/d/1sAHLPvMwmbw0Bl2bErdz-V-fNXFhiQY3/view",
    summary:
      "Explored practical collaboration patterns with generative AI, structured prompting, and human-in-the-loop workflows."
  },
  {
    id: "deloitte-data-analytics",
    title: "Deloitte Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    date: "April 2026",
    badge: "DATA ANALYTICS",
    image: "/deloitte.png",
    link: "https://drive.google.com/file/d/14qJA1uap1Qbk9NZlRrrv8VdVpVari2e_/view",
    summary:
      "Completed practical data analytics tasks focused on structured data interpretation and business insight generation."
  },
  {
    id: "tata-genai-analytics",
    title: "Tata GenAI-Powered Data Analytics Job Simulation",
    issuer: "Tata (Forage)",
    date: "April 2026",
    badge: "GENAI • ANALYTICS",
    image: "/tata_genai.png",
    link: "https://drive.google.com/file/d/1bmS8QgQnw_VmTfJHkfLk1185Nw6X-9c2/view",
    summary:
      "Applied exploratory data analysis and generative AI-assisted analytical workflows to business decision scenarios."
  },
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic Academy",
    date: "March 2026",
    badge: "LLM FUNDAMENTALS",
    image: "/claude.png",
    link: "https://drive.google.com/file/d/1Kko6mL6pNSgKl9hdXoa4bEJSTlZdj7T7/view",
    summary:
      "Built foundational understanding of Claude capabilities, prompt design, and effective AI-assisted workflows."
  },
  {
    id: "google-ai-fundamentals",
    title: "Google AI Fundamentals",
    issuer: "Google",
    date: "March 2026",
    badge: "AI FUNDAMENTALS",
    image: "/GoogleAI.png",
    link: "https://drive.google.com/file/d/1BF8ouUnFyESQOdJNO1wmPoTdIPfSjczy/view",
    summary:
      "Covered core artificial intelligence concepts, real-world use cases, and responsible AI principles."
  },
  {
    id: "aws-ml-ai",
    title: "AWS Machine Learning and AI Fundamentals",
    issuer: "Amazon Web Services (AWS)",
    date: "November 2025",
    badge: "ML & AI",
    image: "/aws.png",
    link: "https://drive.google.com/file/d/1fJUMMM-i8VoXiTREIIFtsXvJjA5JDKZO/view",
    summary:
      "Studied core machine learning workflows, model training concepts, and foundational AI services in the AWS ecosystem."
  }
];

const achievements: Achievement[] = [
  {
    id: "deans-recognition",
    title: "Dean's Recognition for Top 10 Percent of Students",
    issuer: "Lovely Professional University",
    date: "November 2025",
    badge: "ACADEMIC HONOUR",
    summary:
      "Recognized among the top 10% of students at the university for consistent academic excellence in B.Tech Computer Science & Engineering."
  },
  {
    id: "sih-2025",
    title: "Smart India Hackathon 2025: University-Level Selection",
    issuer: "Smart India Hackathon",
    date: "September 2025",
    badge: "HACKATHON SELECTION",
    summary:
      "Selected at the university level in Smart India Hackathon 2025 for proposing and developing a practical technology-driven solution."
  },
  {
    id: "hackerrank-python",
    title: "HackerRank Python Certified (5 Star)",
    issuer: "HackerRank",
    date: "March 2024",
    badge: "5-STAR PYTHON",
    summary:
      "Achieved 5-star Python proficiency and certification on HackerRank through algorithmic and problem-solving challenges."
  }
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="relative px-6 max-w-7xl mx-auto flex flex-col gap-12">
      {/* Main Section Header */}
      <div className="flex flex-col items-start">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
          05 // RECOGNITION & CREDENTIALS
        </span>

        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Achievements &{" "}
          <span className="text-gradient-cyan">
            Certifications
          </span>
        </h2>

        <p className="mt-2 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          Academic honors, hackathon milestones, and verified technical certifications across AI, machine learning, and data analytics.
        </p>
      </div>

      {/* Achievements Subsection */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Achievements
          </h3>
          <span className="text-xs font-mono text-slate-400">({achievements.length})</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group relative bg-[#0b0e17]/90 border border-emerald-500/20 rounded-2xl p-5 flex flex-col justify-between hover:border-emerald-400/40 hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-1 rounded-full text-[9px] font-mono text-emerald-300 font-semibold uppercase tracking-wider">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">
                    {item.date}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors leading-snug">
                  {item.title}
                </h4>

                <p className="text-xs font-mono text-cyan-400 mt-1.5 mb-3">
                  {item.issuer}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  {item.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications Subsection */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            Certifications
          </h3>
          <span className="text-xs font-mono text-slate-400">({certifications.length})</span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative bg-[#0b0e17]/90 border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-white/20 hover:-translate-y-1 transition-all duration-300 backdrop-blur-xl"
            >
              <div>
                {/* Thumbnail or Styled Header */}
                {cert.image ? (
                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-[#04060c] border border-white/5 mb-4 flex items-center justify-center">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-contain p-3 opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-[#090d18]/90 border border-white/15 px-2.5 py-1 rounded-full text-[9px] font-mono text-cyan-300 font-semibold backdrop-blur-md">
                      {cert.badge}
                    </span>
                  </div>
                ) : (
                  <div className="relative w-full h-36 rounded-xl overflow-hidden bg-gradient-to-br from-[#06112b] to-[#04060c] border border-cyan-500/20 mb-4 flex flex-col items-center justify-center p-4 text-center">
                    <span className="absolute top-2.5 left-2.5 bg-[#090d18]/90 border border-white/15 px-2.5 py-1 rounded-full text-[9px] font-mono text-cyan-300 font-semibold backdrop-blur-md">
                      {cert.badge}
                    </span>
                    <svg className="w-8 h-8 text-cyan-400/80 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    <span className="text-xs font-mono text-cyan-300/90 font-semibold">
                      {cert.issuer}
                    </span>
                  </div>
                )}

                {/* Title */}
                <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors leading-snug">
                  {cert.title}
                </h4>

                {/* Issuer & Date */}
                <p className="text-xs font-mono text-cyan-400 mt-1 mb-3">
                  {cert.issuer}
                  <span className="text-slate-400"> • {cert.date}</span>
                </p>

                {/* Summary */}
                <p className="text-xs text-slate-400 leading-relaxed">
                  {cert.summary}
                </p>
              </div>

              {/* Actions (only shown when preview image or credential link exists) */}
              {(cert.image || cert.link) && (
                <div className="pt-4 mt-5 border-t border-white/5 flex items-center gap-2">
                  {cert.image && (
                    <button
                      onClick={() => setSelectedImage(cert.image!)}
                      className="flex-1 py-2.5 px-3 rounded-lg bg-white/[0.03] border border-white/10 text-slate-300 hover:text-white hover:border-white/20 font-mono text-xs transition-all flex items-center justify-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      Preview
                    </button>
                  )}

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 font-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 hover:bg-cyan-500/15 hover:border-cyan-400/40"
                    >
                      Credential
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-[#030712]/90 backdrop-blur-xl p-6 flex items-center justify-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full h-[80vh] rounded-2xl overflow-hidden border border-white/10 bg-[#04091a] p-4 shadow-2xl"
            >
              <Image
                src={selectedImage}
                alt="Certificate Preview"
                fill
                className="object-contain p-4"
              />

              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close certificate preview"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#081534] border border-white/10 text-white flex items-center justify-center hover:border-white/30 hover:scale-105 transition-all"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
