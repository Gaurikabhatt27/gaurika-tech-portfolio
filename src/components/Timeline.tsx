"use client"

import { motion } from "framer-motion";

const timelineEvents = [
  {
    id: "lpu-degree",
    category: "EDUCATION & ACADEMICS",
    period: "AUG 2023 — PRESENT",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Lovely Professional University",
    location: "Punjab, India",
    metric: "CGPA: 8.86 / 10",
    details: [
      "Specializing in Artificial Intelligence, Machine Learning, and Data Science.",
      "Consistently maintaining an outstanding 8.82 Cumulative Grade Point Average.",
      "Mastered Data Structures & Algorithms, System Architecture, and Software Engineering principles."
    ],
    accentColor: "border-cyan-400 text-cyan-300 bg-cyan-500/10",
    nodeGlow: "bg-cyan-400 shadow-[0_0_15px_#22d3ee]"
  },
  {
    id: "cse-pathshala",
    category: "TRAINING & LEADERSHIP",
    period: "JUN 2024 — AUG 2024",
    title: "Advanced Python & Machine Learning Training",
    organization: "CSE Pathshala",
    location: "Professional Certification",
    metric: "Certified Specialist",
    details: [
      "Completed rigorous training in advanced Python data structures and ML algorithms.",
      "Developed predictive models and feature engineering pipelines for real-world scenarios.",
      "Strengthened statistical data analysis and machine learning foundations."
    ],
    accentColor: "border-blue-400 text-blue-300 bg-blue-500/10",
    nodeGlow: "bg-blue-400 shadow-[0_0_15px_#3b82f6]"
  },
  {
    id: "algouniversity",
    category: "ALGORITHMIC COMPETENCY",
    period: "NOV 2024 — DEC 2024",
    title: "Graphs Programming & Algorithmic Intensive",
    organization: "AlgoUniversity",
    location: "Mentored by Manas Kumar Verma (Codeforces Master)",
    metric: "17+ Graph Problems Solved",
    details: [
      "Selected for an intensive algorithmic camp focusing on complex graph theory and algorithms.",
      "Solved 17+ advanced graph problems (BFS/DFS, Shortest Paths, Minimum Spanning Trees, Topological Sort).",
      "Accelerated competitive problem-solving speed and algorithmic optimization techniques."
    ],
    accentColor: "border-indigo-400 text-indigo-300 bg-indigo-500/10",
    nodeGlow: "bg-indigo-400 shadow-[0_0_15px_#818cf8]"
  },
  {
    id: "ai-systems-deployment",
    category: "ENGINEERING MILESTONE",
    period: "JAN 2025 — PRESENT",
    title: "AI Systems Engineering & Production Deployments",
    organization: "Independent AI Developer",
    location: "Full-Stack AI Projects",
    metric: "3 Deployed AI Systems",
    details: [
      "Engineered Lyra AI Voice Assistant utilizing Python, intent NLP parsing, and desktop automation.",
      "Developed Heart Disease Prediction Engine achieving 94.7% cross-validated clinical accuracy.",
      "Architected EchoChamber Analytics platform handling 1.2k events/sec real-time graph vectorization."
    ],
    accentColor: "border-cyan-300 text-cyan-200 bg-cyan-400/10",
    nodeGlow: "bg-cyan-300 shadow-[0_0_20px_#67e8f9]"
  },
  {
    id: "greenfields-school",
    category: "FOUNDATIONAL ACADEMICS",
    period: "APR 2020 — MAR 2023",
    title: "Secondary & Senior Secondary Education",
    organization: "Greenfields Public School",
    location: "Delhi, India",
    metric: "10th: 92% | 12th: 73%",
    details: [
      "Completed Senior Secondary Education (12th Class) with focus on Science and Mathematics.",
      "Achieved 92% distinction in Secondary Matriculation (10th Class)."
    ],
    accentColor: "border-sky-400 text-sky-300 bg-sky-500/10",
    nodeGlow: "bg-sky-400 shadow-[0_0_15px_#38bdf8]"
  }
];

export default function Timeline() {
  return (
    <section id="experience" className="py-20 relative px-6 max-w-7xl mx-auto flex flex-col gap-12">

      {/* Header Badge & Title */}
      <div className="flex flex-col items-start">
        <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest mb-3">
          04 // PERFORMANCE — JOURNEY TIMELINE
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Engineering{" "}
          <span className="text-gradient-cyan">
            Journey
          </span>
        </h2>
        <p className="mt-3 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          A chronological journey through my academic excellence, algorithmic problem solving, specialized AI training, and production engineering accomplishments.
        </p>
      </div>

      {/* Vertical Alternating Timeline Container */}
      <div className="relative mt-6">

        {/* Central Illuminated Connecting Line */}
        <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-blue-500 to-indigo-500 transform -translate-x-1/2 opacity-40 shadow-[0_0_10px_#22d3ee]"></div>

        {/* Timeline Events */}
        <div className="space-y-12">
          {timelineEvents.map((event, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: idx * 0.12 }}
                className={`relative flex flex-col md:flex-row items-center ${isEven ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Glowing Node Circle on Line */}
                <div className="absolute left-4 md:left-1/2 top-6 transform -translate-x-1/2 z-20 flex items-center justify-center">
                  <div className={`w-4 h-4 rounded-full ${event.nodeGlow} animate-pulse`}></div>
                </div>

                {/* Content Card Container */}
                <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                  <div className="group relative bg-[#060d24]/90 border border-cyan-500/20 rounded-3xl p-6 sm:p-8 hover:border-cyan-400 hover:shadow-[0_15px_40px_rgba(34,211,238,0.2)] transition-all duration-300 backdrop-blur-xl">

                    {/* Event Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className={`px-3 py-1 rounded-full border text-[10px] font-mono font-bold uppercase tracking-widest ${event.accentColor}`}>
                        {event.category}
                      </span>
                      <span className="text-xs font-mono text-cyan-400 font-medium">
                        {event.period}
                      </span>
                    </div>

                    {/* Title & Organization */}
                    <h3 className="text-2xl font-black text-white group-hover:text-cyan-300 transition-colors tracking-tight leading-tight">
                      {event.title}
                    </h3>
                    <div className="text-sm font-medium text-slate-300 mt-1 mb-3">
                      {event.organization} <span className="text-cyan-400/80">• {event.location}</span>
                    </div>

                    {/* Key Metric Badge */}
                    <div className="inline-block px-3.5 py-1 rounded-xl bg-[#04091a] border border-cyan-500/20 text-cyan-300 font-mono font-bold text-xs mb-4 shadow-inner">
                      ⚡ {event.metric}
                    </div>

                    {/* Event Details List */}
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                      {event.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0"></span>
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

    </section>
  );
}
