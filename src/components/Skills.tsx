"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    id: "programming-databases",
    title: "Programming & Databases",
    badge: "CORE FOUNDATIONS",
    icon: (
      <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3-3 3 3m0 6l-3 3-3-3" />
      </svg>
    ),
    skills: [
      "Python",
      "C++",
      "SQL",
      "MongoDB",
      "MySQL"
    ]
  },
  {
    id: "data-science-analytics",
    title: "Data Science & Analytics",
    badge: "ANALYSIS & MODELING",
    icon: (
      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Exploratory Data Analysis (EDA)",
      "Feature Engineering",
      "Model Evaluation",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "Excel"
    ]
  },
  {
    id: "big-data",
    title: "Big Data Technologies",
    badge: "DISTRIBUTED PROCESSING",
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    skills: [
      "Apache Spark",
      "PySpark",
      "Spark MLlib",
      "Hadoop",
      "HDFS"
    ]
  },
  {
    id: "ai-machine-learning",
    title: "AI & Machine Learning",
    badge: "INTELLIGENT SYSTEMS",
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    skills: [
      "Machine Learning",
      "Generative AI",
      "Large Language Models (LLMs)",
      "Groq API",
      "Cohere API",
      "Hugging Face",
      "Speech Recognition",
      "Text-to-Speech"
    ]
  },
  {
    id: "development-tools",
    title: "Development & Tools",
    badge: "ENGINEERING TOOLKIT",
    icon: (
      <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    skills: [
      "Streamlit",
      "PyQt5",
      "Selenium",
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook"
    ]
  }
];

export default function Skills() {
  return (
    <div className="py-20 relative px-6 max-w-7xl mx-auto flex flex-col gap-10">
      {/* Header Badge & Title */}
      <div className="flex flex-col items-start">
        <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest mb-3">
          02 // TECHNICAL SKILLS
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Tools &{" "}
          <span className="text-gradient-cyan">
            Technical Stack
          </span>
        </h2>
        <p className="mt-3 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          Core technologies and frameworks I use across data science, machine learning, big data processing, and AI application development.
        </p>
      </div>

      {/* 5 Categorized Capability Glass Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group relative h-full rounded-3xl border border-cyan-500/20 bg-[#060d24]/90 p-6 flex flex-col justify-between hover:border-cyan-400/50 hover:shadow-[0_15px_40px_rgba(34,211,238,0.2)] transition-all duration-300 backdrop-blur-xl"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center group-hover:scale-110 transition-all shadow-inner">
                  {category.icon}
                </div>
                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest bg-[#04091a] px-2.5 py-1 rounded-full border border-cyan-500/15">
                  {category.badge}
                </span>
              </div>

              {/* Category Title */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                {category.title}
              </h3>

              {/* Animated Technology Badges */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#081534]/90 border border-cyan-500/20 text-slate-200 text-xs font-mono font-medium hover:border-cyan-400 hover:text-white hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all cursor-default"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_#22d3ee]"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Glow Accent */}
            <div className="mt-6 pt-3 border-t border-cyan-500/15 flex items-center justify-between text-[11px] font-mono text-cyan-400/80">
              <span>CATEGORY // {String(idx + 1).padStart(2, "0")}</span>
              <span className="group-hover:translate-x-1 transition-transform">❖</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
