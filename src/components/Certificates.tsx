"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const categories = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI & Machine Learning" },
  { id: "data-analytics", label: "Data & Analytics" },
  { id: "programming-ai", label: "Programming & Emerging AI" },
];

const allCertificates = [
  {
    id: "google-ai",
    title: "Google AI Fundamentals",
    issuer: "Google",
    image: "/GoogleAI.png",
    link: "https://drive.google.com/file/d/1BF8ouUnFyESQOdJNO1wmPoTdIPfSjczy/view",
    badge: "AI FUNDAMENTALS",
    description: "Artificial Intelligence Foundations",
    categoryId: "ai-ml",
    categoryLabel: "AI & MACHINE LEARNING",
    points: [
      "Built foundational understanding of artificial intelligence concepts.",
      "Explored practical applications and responsible use of AI.",
      "Strengthened understanding of how AI can be applied to real-world problems."
    ]
  },
  {
    id: "aws-ml",
    title: "ML & AI Fundamentals",
    issuer: "AWS",
    image: "/aws.png",
    link: "https://drive.google.com/file/d/1fJUMMM-i8VoXiTREIIFtsXvJjA5JDKZO/view",
    badge: "ML & AI",
    description: "Machine Learning & AI Foundations",
    categoryId: "ai-ml",
    categoryLabel: "AI & MACHINE LEARNING",
    points: [
      "Developed foundational understanding of machine learning and AI concepts.",
      "Explored machine learning workflows and practical applications.",
      "Built familiarity with AI and ML concepts in the AWS ecosystem."
    ]
  },
  {
    id: "tata-genai",
    title: "GenAI Powered Data Analytics Job Simulation",
    issuer: "TATA",
    image: "/tata_genai.png",
    link: "https://drive.google.com/file/d/1bmS8QgQnw_VmTfJHkfLk1185Nw6X-9c2/view",
    badge: "GENAI • ANALYTICS",
    description: "Data Analytics Job Simulation",
    categoryId: "data-analytics",
    categoryLabel: "DATA & ANALYTICS",
    points: [
      "Completed a practical job simulation focused on data analytics and generative AI.",
      "Worked through structured, business-oriented analytical tasks.",
      "Strengthened data-driven problem-solving and analytical thinking."
    ]
  },
  {
    id: "deloitte-data",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    image: "/deloitte.png",
    link: "https://drive.google.com/file/d/14qJA1uap1Qbk9NZlRrrv8VdVpVari2e_/view",
    badge: "DATA ANALYTICS",
    description: "Analytics Job Simulation",
    categoryId: "data-analytics",
    categoryLabel: "DATA & ANALYTICS",
    points: [
      "Completed a practical data analytics job simulation.",
      "Worked through structured analytical problem-solving scenarios.",
      "Strengthened understanding of data interpretation and insight generation."
    ]
  },
  {
    id: "data-science",
    title: "Data Science Certification",
    issuer: "Board Infinity",
    image: "/data_science_certificate.png",
    link: "https://drive.google.com/file/d/19xlT-xfbicCOsK3att351RQlVIJrSjtV/view",
    badge: "DATA SCIENCE",
    description: "Data Science Program",
    categoryId: "data-analytics",
    categoryLabel: "DATA & ANALYTICS",
    points: [
      "Built foundational understanding of data science methodologies and analytical workflows.",
      "Worked with data analysis, visualization, and machine learning concepts.",
      "Strengthened practical understanding of data-driven problem solving."
    ]
  },
  {
    id: "python-ml",
    title: "Advanced Python for ML & AI",
    issuer: "CSE Pathshala",
    image: "/cse_pathshala_certificate.png",
    link: "https://drive.google.com/file/d/1ULNeo7hIXOgtVUdOrTwTlS2BQn1m8O4b/view",
    badge: "PYTHON • ML",
    description: "Advanced Python for AI & ML",
    categoryId: "programming-ai",
    categoryLabel: "PROGRAMMING & EMERGING AI",
    points: [
      "Strengthened Python programming for machine learning and data analysis.",
      "Worked with data preprocessing, exploratory analysis, and feature engineering.",
      "Applied the learning to practical machine learning projects."
    ]
  },
  {
    id: "claude-101",
    title: "Claude 101",
    issuer: "Anthropic Academy",
    image: "/claude.png",
    link: "https://drive.google.com/file/d/1Kko6mL6pNSgKl9hdXoa4bEJSTlZdj7T7/view",
    badge: "GENERATIVE AI",
    description: "Claude & Generative AI",
    categoryId: "programming-ai",
    categoryLabel: "PROGRAMMING & EMERGING AI",
    points: [
      "Explored foundational concepts surrounding Claude and generative AI.",
      "Developed familiarity with AI-assisted workflows and applications.",
      "Expanded understanding of emerging generative AI technologies."
    ]
  }
];

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const filteredCertificates =
    activeCategory === "all"
      ? allCertificates
      : allCertificates.filter((cert) => cert.categoryId === activeCategory);

  const scroll = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const containerWidth = carouselRef.current.clientWidth;
      const scrollAmount =
        direction === "left" ? -containerWidth * 0.8 : containerWidth * 0.8;

      carouselRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative px-6 max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
      {/* Main Section Header */}
      <div className="flex flex-col items-start">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
          05 // LEARNING & DEVELOPMENT
        </span>

        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Learning{" "}
          <span className="text-gradient-cyan">
            Journey
          </span>
        </h2>

        <p className="mt-2 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          A curated collection of learning experiences across AI, machine learning, data analytics, programming, and emerging technologies.
        </p>
      </div>

      {/* Filter Tabs & Carousel Navigation Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (carouselRef.current) {
                    carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
                  }
                }}
                className={`
                  px-4 py-2 rounded-full font-mono text-xs font-medium transition-all duration-200
                  ${isActive
                    ? "bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 shadow-sm shadow-cyan-500/10 font-semibold"
                    : "bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06]"
                  }
                `}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Carousel Navigation Arrow Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll certificates left"
            className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={() => scroll("right")}
            aria-label="Scroll certificates right"
            className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Single Unified Certificate Carousel */}
      <div
        ref={carouselRef}
        className="flex gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 px-1"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none"
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredCertificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.05
              }}
              className="w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] snap-start shrink-0 group"
            >
              <div
                className="
                  relative h-full
                  bg-[#0b0e17]/90
                  border border-white/10
                  rounded-2xl
                  p-5
                  flex flex-col justify-between
                  hover:border-white/20
                  hover:-translate-y-1
                  transition-all duration-300
                  backdrop-blur-xl
                "
              >
                <div>
                  {/* Category Label Inside Card */}
                  <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400/90 uppercase block mb-3">
                    {cert.categoryLabel}
                  </span>

                  {/* Certificate Image Thumbnail */}
                  <div className="relative w-full h-40 rounded-xl overflow-hidden bg-[#04060c] border border-white/5 mb-4 flex items-center justify-center">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-contain p-3 opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />

                    <span className="absolute top-3 left-3 bg-[#090d18]/90 border border-white/15 px-2.5 py-1 rounded-full text-[9px] font-mono text-cyan-300 font-semibold backdrop-blur-md">
                      {cert.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors leading-snug">
                    {cert.title}
                  </h4>

                  {/* Issuer */}
                  <p className="text-xs font-mono text-cyan-400 mt-1 mb-3">
                    {cert.issuer}
                    <span className="text-slate-500">
                      {" "}
                      • {cert.description}
                    </span>
                  </p>

                  {/* Learning Points */}
                  <ul className="space-y-2 text-xs text-slate-400 leading-relaxed">
                    {cert.points.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/70 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="pt-4 mt-5 border-t border-white/5 flex items-center gap-2">
                  {/* Preview */}
                  <button
                    onClick={() => setSelectedImage(cert.image)}
                    className="
                      flex-1
                      py-2.5 px-3
                      rounded-lg
                      bg-white/[0.03]
                      border border-white/10
                      text-slate-300
                      hover:text-white
                      hover:border-white/20
                      font-mono text-xs
                      transition-all
                      flex items-center justify-center gap-1.5
                    "
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                      />
                    </svg>

                    Preview
                  </button>

                  {/* Credential Link */}
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex-1
                        py-2.5 px-3
                        rounded-lg
                        bg-cyan-500/10
                        border border-cyan-500/25
                        text-cyan-300
                        font-mono text-xs
                        font-semibold
                        transition-all
                        flex items-center justify-center gap-1.5
                        hover:bg-cyan-500/15
                        hover:border-cyan-400/40
                      "
                    >
                      Credential

                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  ) : (
                    <span
                      className="
                        flex-1
                        py-2.5 px-3
                        rounded-lg
                        bg-white/[0.02]
                        border border-white/5
                        text-slate-500
                        font-mono text-xs
                        flex items-center justify-center
                      "
                    >
                      Credential
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="
              fixed inset-0 z-50
              bg-[#030712]/90
              backdrop-blur-xl
              p-6
              flex items-center justify-center
              cursor-pointer
            "
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative
                max-w-4xl
                w-full
                h-[80vh]
                rounded-2xl
                overflow-hidden
                border border-white/10
                bg-[#04091a]
                p-4
                shadow-2xl
              "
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
                className="
                  absolute top-4 right-4
                  w-9 h-9
                  rounded-full
                  bg-[#081534]
                  border border-white/10
                  text-white
                  flex items-center justify-center
                  hover:border-white/30
                  hover:scale-105
                  transition-all
                "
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