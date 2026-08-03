"use client";

import { motion } from "framer-motion";

const timelineEvents = [
  {
    id: "greenfields-school",
    category: "ACADEMIC FOUNDATION",
    period: "APR 2020 — MAR 2023",
    title: "Secondary & Senior Secondary Education",
    organization: "Greenfields Public School",
    location: "Delhi, India",
    metric: "Class X: 92% • Class XII: 73%",
    details: [
      "Completed secondary and senior secondary education with a strong foundation in mathematics, science, and logical reasoning.",
      "Developed an early interest in computing and problem-solving that led to pursuing Computer Science."
    ],
    accentColor: "border-sky-400 text-sky-300 bg-sky-500/10",
    nodeGlow: "bg-sky-400 shadow-[0_0_15px_#38bdf8]"
  },
  {
    id: "lpu-degree",
    category: "COMPUTER SCIENCE",
    period: "AUG 2023 — PRESENT",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Lovely Professional University",
    location: "Punjab, India",
    metric: "CGPA: 8.86 / 10",
    details: [
      "Pursuing Computer Science & Engineering with a growing focus on Artificial Intelligence, Machine Learning, and Data Science.",
      "Built strong foundations in Data Structures & Algorithms, DBMS, Computer Networks, Operating Systems, and Software Engineering.",
      "Applying core concepts through programming practice and hands-on software and AI projects."
    ],
    accentColor: "border-cyan-400 text-cyan-300 bg-cyan-500/10",
    nodeGlow: "bg-cyan-400 shadow-[0_0_15px_#22d3ee]"
  },
  {
    id: "cse-pathshala",
    category: "TECHNICAL TRAINING",
    period: "JUN 2025 — JUL 2025",
    title: "Advanced Python for ML & AI",
    organization: "CSE Pathshala",
    location: "Technical Training",
    metric: "Python • ML • Data Analysis",
    details: [
      "Strengthened Python programming for machine learning and data analysis workflows.",
      "Worked with data preprocessing, exploratory data analysis, feature engineering, and Scikit-learn models.",
      "Applied the learning to a Heart Disease Prediction project using Logistic Regression."
    ],
    accentColor: "border-blue-400 text-blue-300 bg-blue-500/10",
    nodeGlow: "bg-blue-400 shadow-[0_0_15px_#3b82f6]"
  },
  {
    id: "algouniversity",
    category: "ALGORITHMIC DEVELOPMENT",
    period: "NOV 2025",
    title: "Graphs Programming Intensive",
    organization: "AlgoUniversity",
    location: "Algorithmic Learning Program",
    metric: "17+ Graph Problems",
    details: [
      "Participated in an intensive learning program focused on graph algorithms and problem-solving.",
      "Practiced BFS, DFS, shortest paths, minimum spanning trees, topological sorting, and related graph techniques.",
      "Strengthened algorithmic thinking, implementation skills, and problem-solving efficiency."
    ],
    accentColor: "border-indigo-400 text-indigo-300 bg-indigo-500/10",
    nodeGlow: "bg-indigo-400 shadow-[0_0_15px_#818cf8]"
  },
  {
    id: "ai-project-development",
    category: "APPLIED AI ENGINEERING",
    period: "2025 — PRESENT",
    title: "AI & Full-Stack Project Development",
    organization: "Independent Projects",
    location: "AI • ML • Full Stack",
    metric: "4+ AI & Data Projects",
    details: [
      "Built Lyra, an AI-powered desktop voice assistant integrating speech recognition, Gemini AI, and automation workflows.",
      "Developed a Heart Disease Prediction system using data preprocessing, feature engineering, Logistic Regression, and model evaluation.",
      "Built EchoChamber, a full-stack debate platform combining AI moderation, real-time communication, and graph-based interaction analysis."
    ],
    accentColor: "border-cyan-300 text-cyan-200 bg-cyan-400/10",
    nodeGlow: "bg-cyan-300 shadow-[0_0_20px_#67e8f9]"
  }
];

export default function Timeline() {
  return (
    <div
      className="relative px-6 max-w-7xl mx-auto flex flex-col gap-12"
    >
      {/* Header */}
      <div className="flex flex-col items-start">
        <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest mb-3">
          04 // ENGINEERING JOURNEY
        </span>

        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Engineering{" "}
          <span className="text-gradient-cyan">
            Growth Timeline
          </span>
        </h2>

        <p className="mt-3 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          A snapshot of my progression from academic foundations to applied
          AI engineering through computer science, technical training,
          algorithmic development, and hands-on projects.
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
                className={`relative flex flex-col md:flex-row items-center ${isEven ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 md:left-1/2 top-7 transform -translate-x-1/2 z-20 flex items-center justify-center">
                  <div
                    className={`w-3.5 h-3.5 rounded-full ${event.nodeGlow}`}
                  />
                </div>

                {/* Card */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <div
                    className="
                      group relative
                      bg-[#060d24]/90
                      border border-white/10
                      rounded-3xl
                      p-6 sm:p-8
                      hover:border-white/20
                      hover:-translate-y-1
                      hover:shadow-xl
                      hover:shadow-black/40
                      transition-all duration-300
                      backdrop-blur-xl
                    "
                  >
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
                      <span className="text-cyan-400/70">
                        {" "}
                        • {event.location}
                      </span>
                    </div>

                    {/* Metric */}
                    <div className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-[#04091a] border border-white/10 text-cyan-300 font-mono font-bold text-xs mb-5">
                      {event.metric}
                    </div>

                    {/* Details */}
                    <ul className="space-y-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      {event.details.map((detail, dIdx) => (
                        <li
                          key={dIdx}
                          className="flex items-start gap-2.5"
                        >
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