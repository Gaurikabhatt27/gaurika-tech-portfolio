"use client";

import { motion } from "framer-motion";

const timelineEvents = [
  {
    id: "lpu-degree",
    category: "ACADEMIC FOUNDATION",
    period: "AUG 2023 — PRESENT",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Lovely Professional University",
    location: "Punjab, India",
    metric: "CGPA: 8.86 / 10",
    details: [
      "Final-year Computer Science & Engineering undergraduate focusing on Data Science, Machine Learning, and Artificial Intelligence.",
      "Built core foundations in Data Structures & Algorithms, DBMS, Operating Systems, and Computer Networks."
    ],
    accentColor: "border-cyan-400 text-cyan-300 bg-cyan-500/10",
    nodeGlow: "bg-cyan-400 shadow-[0_0_15px_#22d3ee]"
  },
  {
    id: "python-ml-foundations",
    category: "PROGRAMMING & ML",
    period: "MAR 2024 — JUL 2025",
    title: "Python, Data Analysis & Predictive Modeling",
    organization: "Skill & Project Milestones",
    location: "Python • Scikit-learn",
    metric: "HackerRank 5-Star Python",
    details: [
      "Earned HackerRank Python Certified (5 Star) in March 2024 and strengthened algorithmic problem-solving.",
      "Completed Advanced Python for ML & AI training and built the Heart Disease Prediction pipeline using EDA, feature engineering, and Logistic Regression."
    ],
    accentColor: "border-blue-400 text-blue-300 bg-blue-500/10",
    nodeGlow: "bg-blue-400 shadow-[0_0_15px_#3b82f6]"
  },
  {
    id: "recognition-sih-2025",
    category: "ACADEMIC & HACKATHON MILESTONES",
    period: "SEP 2025 — NOV 2025",
    title: "Hackathon Selection & Dean's Recognition",
    organization: "Lovely Professional University & SIH",
    location: "Top 10% • SIH 2025",
    metric: "Dean's Recognition (Nov 2025)",
    details: [
      "Achieved University-Level Selection in Smart India Hackathon 2025 (September 2025).",
      "Awarded Dean's Recognition for Top 10 Percent of Students at University (November 2025) and completed AWS Machine Learning & AI Fundamentals."
    ],
    accentColor: "border-emerald-400 text-emerald-300 bg-emerald-500/10",
    nodeGlow: "bg-emerald-400 shadow-[0_0_15px_#34d399]"
  },
  {
    id: "ai-bigdata-projects",
    category: "APPLIED AI & BIG DATA",
    period: "2025 — 2026",
    title: "AI, Big Data & Analytics Project Suite",
    organization: "Independent & Academic Projects",
    location: "7 Completed Projects",
    metric: "AI • ML • Spark • MongoDB",
    details: [
      "Built LYRA (AI desktop assistant with Groq & Cohere APIs), EchoChamber (AI-moderated debate platform), and FORTRESS (fraud detection & SHAP risk platform).",
      "Engineered large-scale NYC MTA ridership prediction with Apache Spark & PySpark, India Socio-Demographic Insights, and a MongoDB Smart Course Recommendation System."
    ],
    accentColor: "border-indigo-400 text-indigo-300 bg-indigo-500/10",
    nodeGlow: "bg-indigo-400 shadow-[0_0_15px_#818cf8]"
  },
  {
    id: "genai-analytics-2026",
    category: "CONTINUOUS LEARNING",
    period: "MAR 2026 — NOV 2026",
    title: "Generative AI & Industry Analytics Simulations",
    organization: "Google, Anthropic, Deloitte, Tata & LinkedIn Learning",
    location: "Certifications & Simulations",
    metric: "2026 Learning Milestones",
    details: [
      "Completed Google AI Fundamentals and Anthropic Academy's Claude 101 in March 2026.",
      "Completed Deloitte Data Analytics and Tata GenAI-Powered Data Analytics Job Simulations (April 2026), followed by Generative AI: From Prompts to Partnership (November 2026)."
    ],
    accentColor: "border-cyan-300 text-cyan-200 bg-cyan-400/10",
    nodeGlow: "bg-cyan-300 shadow-[0_0_20px_#67e8f9]"
  }
];

export default function Timeline() {
  return (
    <div className="relative px-6 max-w-7xl mx-auto flex flex-col gap-12">
      {/* Header */}
      <div className="flex flex-col items-start">
        <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest mb-3">
          04 // JOURNEY
        </span>

        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Academic &{" "}
          <span className="text-gradient-cyan">
            Technical Journey
          </span>
        </h2>

        <p className="mt-3 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          Key milestones across my B.Tech in Computer Science & Engineering, applied AI and data engineering projects, and continuous learning.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative mt-6">
        {/* Central Timeline Line */}
        <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-500 transform -translate-x-1/2 opacity-30" />

        <div className="space-y-12">
          {timelineEvents.map((event, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1
                }}
                className={`relative flex flex-col md:flex-row items-center ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 top-7 transform -translate-x-1/2 z-20 flex items-center justify-center">
                  <div className={`w-3.5 h-3.5 rounded-full ${event.nodeGlow}`} />
                </div>

                {/* Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <div className="group relative bg-[#060d24]/90 border border-white/10 rounded-3xl p-6 sm:p-8 hover:border-white/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 backdrop-blur-xl">
                    {/* Category + Period */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest ${event.accentColor}`}
                      >
                        {event.category}
                      </span>

                      <span className="text-xs font-mono text-cyan-400 font-medium">
                        {event.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-black text-white group-hover:text-cyan-300 transition-colors tracking-tight leading-tight">
                      {event.title}
                    </h3>

                    {/* Organization */}
                    <div className="text-sm font-medium text-slate-300 mt-1 mb-4">
                      {event.organization}
                      <span className="text-cyan-400/70"> • {event.location}</span>
                    </div>

                    {/* Metric */}
                    <div className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-[#04091a] border border-white/10 text-cyan-300 font-mono font-bold text-xs mb-5">
                      {event.metric}
                    </div>

                    {/* Details */}
                    <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      {event.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 opacity-80" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
