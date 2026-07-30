"use client"

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const certificatesData = [
  {
    id: "google-ai",
    title: "AI Fundamentals",
    issuer: "Google",
    image: "/GoogleAI.png",
    link: "https://drive.google.com/file/d/1BF8ouUnFyESQOdJNO1wmPoTdIPfSjczy/view",
    badge: "GOOGLE AI",
    description: "Google Artificial Intelligence Certification",
    points: [
      "Mastered core artificial intelligence principles and problem-solving.",
      "Learned Google-specific AI implementation strategies.",
      "Understood real-world deployment of AI solutions."
    ]
  },
  {
    id: "aws-ml",
    title: "Fundamentals of Machine Learning & AI",
    issuer: "AWS Training & Certifications",
    image: "/aws.png",
    link: "https://drive.google.com/file/d/1fJUMMM-i8VoXiTREIIFtsXvJjA5JDKZO/view",
    badge: "AWS SPECIALIZATION",
    description: "Amazon Web Services ML Specialization",
    points: [
      "Gained expertise in cloud-based machine learning on AWS.",
      "Learned model training, deployment, and operationalization.",
      "Applied AWS native AI/ML services to complex data sets."
    ]
  },
  {
    id: "gen-ai",
    title: "Gen AI Fundamentals",
    issuer: "Professional Certification",
    image: "/GenAI.png",
    link: "https://drive.google.com/file/d/1Qd_N07anvXXAzanJExH06UT2127v-Rzf/view",
    badge: "GENERATIVE AI",
    description: "Generative AI Core Concepts",
    points: [
      "Explored the architecture and capabilities of Generative AI models.",
      "Understood practical applications of LLMs and foundation models.",
      "Learned prompting frameworks and AI ethical guidelines."
    ]
  },
  {
    id: "python-ml",
    title: "Advanced Python for AI/ML",
    issuer: "CSE Pathshala",
    image: "/cse_pathshala_certificate.png",
    link: "https://drive.google.com/file/d/1ULNeo7hIXOgtVUdOrTwTlS2BQn1m8O4b/view",
    badge: "PYTHON ML",
    description: "Professional Training & Certification",
    points: [
      "Gained knowledge of advanced Python concepts for AI and ML.",
      "Applied learning to problem-solving and real-world scenarios.",
      "Strengthened foundation in data science and machine learning."
    ]
  },
  {
    id: "data-science",
    title: "Data Science Certification",
    issuer: "Board Infinity",
    image: "/data_science_certificate.png",
    link: "https://drive.google.com/file/d/19xlT-xfbicCOsK3att351RQlVIJrSjtV/view",
    badge: "DATA SCIENCE",
    description: "Comprehensive Data Science Program",
    points: [
      "Mastered core data science methodologies and statistical analysis.",
      "Developed predictive models and machine learning pipelines.",
      "Gained practical experience with industry-standard data tools."
    ]
  },
  {
    id: "graphs-programming-camp",
    title: "Graphs Programming Camp",
    issuer: "AlgoUniversity",
    image: "/algoUni.png",
    link: "https://drive.google.com/file/d/1cmqwJ2r9_yytiMSQdIh3TMcnkTJbe1WF/view",
    badge: "ALGORITHMIC GRAPHS",
    description: "Intensive Competitive Graph Training",
    points: [
      "Participated in an intensive programming camp focused on graph algorithms.",
      "Solved 17 advanced graph problems covering real-world scenarios.",
      "Learned under Codeforces Master Manas Kumar Verma."
    ]
  }
];

export default function Certificates() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="certificates" className="py-20 relative px-6 max-w-7xl mx-auto flex flex-col gap-10">

      {/* Section Header with Carousel Navigation */}
      <div className="flex flex-col md:flex-row md:items-end justify-between">
        <div>
          <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest block w-fit mb-3">
            05 // PERFORMANCE — CURATED ACHIEVEMENTS GALLERY
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
            Validated AI & Data{" "}
            <span className="text-gradient-cyan">
              Credentials
            </span>
          </h2>
          <p className="mt-2 text-slate-300 text-sm md:text-base font-light max-w-2xl">
            Industry-recognized certifications from Google, AWS, Board Infinity, CSE Pathshala, and AlgoUniversity.
          </p>
        </div>

        {/* Carousel Arrow Controls */}
        <div className="flex items-center gap-3 mt-6 md:mt-0">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-full bg-[#081229] border border-cyan-500/30 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400 hover:scale-110 transition-all shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-full bg-[#081229] border border-cyan-500/30 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400 hover:scale-110 transition-all shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Horizontal Carousel Container */}
      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-4 px-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {certificatesData.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="min-w-[320px] sm:min-w-[360px] max-w-[380px] snap-start flex-shrink-0 group relative bg-[#060d24]/90 border border-cyan-500/20 rounded-3xl p-6 flex flex-col justify-between hover:border-cyan-400 hover:scale-105 hover:shadow-[0_20px_50px_rgba(34,211,238,0.25)] transition-all duration-500 backdrop-blur-xl"
          >
            <div>
              {/* Compact Thumbnail Container */}
              <div className="relative w-full h-44 rounded-2xl overflow-hidden bg-[#04091a] border border-cyan-500/15 mb-5 flex items-center justify-center p-3">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  className="object-contain p-3 opacity-90 group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 bg-[#081534]/90 border border-cyan-400/30 px-3 py-1 rounded-full text-[9px] font-mono text-cyan-300 font-bold backdrop-blur-md">
                  {cert.badge}
                </span>
              </div>

              {/* Title & Issuer */}
              <h3 className="text-xl font-extrabold text-white group-hover:text-cyan-300 transition-colors tracking-tight leading-snug">
                {cert.title}
              </h3>
              <p className="text-xs font-mono text-cyan-400/90 font-medium mt-1 mb-3">
                {cert.issuer} • <span className="text-slate-400">{cert.description}</span>
              </p>

              {/* Revealed Bullet Points on Hover */}
              <ul className="space-y-2 mb-4 text-xs text-slate-300 font-light opacity-90">
                {cert.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dual Action Buttons: Preview & Credential */}
            <div className="pt-4 border-t border-cyan-500/15 flex items-center gap-3 mt-auto">
              {/* Preview Button */}
              <button
                onClick={() => setSelectedImage(cert.image)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-[#081534] border border-cyan-500/30 text-slate-200 hover:text-white hover:border-cyan-400 font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md"
              >
                <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                <span>Preview</span>
              </button>

              {/* Credential Link Button */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:brightness-110"
              >
                <span>Credential</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>

          </motion.div>
        ))}
      </div>

      {/* Light-Box Certificate Image Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-[#030712]/90 backdrop-blur-2xl p-6 flex items-center justify-center cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full h-[80vh] rounded-3xl overflow-hidden border border-cyan-400/50 bg-[#04091a] p-4 shadow-[0_0_80px_rgba(34,211,238,0.4)]"
            >
              <Image
                src={selectedImage}
                alt="Certificate High Resolution Preview"
                fill
                className="object-contain p-4"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#081534] border border-cyan-400 text-white flex items-center justify-center font-bold text-lg hover:scale-110 transition-transform"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}


