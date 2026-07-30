"use client"

import { motion } from "framer-motion";

const skillCategories = [
  {
    id: "machine-learning",
    title: "AI & Machine Learning",
    badge: "MODELING & INFERENCE",
    icon: (
      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    skills: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "EDA",
      "Feature Engineering",
      "Predictive Modeling",
      "Model Evaluation",
      "Data Visualization"
    ]
  },
  {
    id: "nlp",
    title: "Natural Language Processing",
    badge: "LANGUAGE INTELLIGENCE",
    icon: (
      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-4l-4 4v-4z" />
      </svg>
    ),
    skills: [
      "Natural Language Processing",
      "Speech Recognition",
      "Prompt Engineering",
      "Intent Recognition",
      "Voice Interaction",
      "Text Processing",
      "Conversational AI"
    ]
  },

  {
    id: "ai-engineering",
    title: "AI Engineering",
    badge: "INTELLIGENT SYSTEMS",
    icon: (
      <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3v2.25M14.25 3v2.25M4.5 9.75H2.25M21.75 9.75H19.5M6.364 6.364L4.773 4.773M19.227 4.773l-1.591 1.591M12 7a5 5 0 100 10 5 5 0 000-10z" />
      </svg>
    ),
    skills: [
      "Voice Assistant Development",
      "Desktop Automation",
      "API Integration",
      "Real-Time Processing",
      "AI Workflow Design",
      "Intelligent Automation"
    ]
  },

  {
    id: "full-stack",
    title: "Full Stack Development",
    badge: "WEB APPLICATIONS",
    icon: (
      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L15 12l-5.25-5" />
      </svg>
    ),
    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "REST APIs",
      "JavaScript"
    ]
  },
  {
    id: "generative-ai",
    title: "Generative AI & LLMs",
    badge: "FOUNDATION MODELS",
    icon: (
      <svg className="w-5 h-5 text-fuchsia-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 2l2.5 5.5L20 10l-5.5 2.5L12 18l-2.5-5.5L4 10l5.5-2.5L12 2z" />
      </svg>
    ),
    skills: [
      "OpenAI API",
      "Google Gemini API",
      "Claude API",
      "Prompt Engineering",
      "LLM Integration",
      "AI-Assisted Workflows",
      "Conversational AI"
    ]
  },

  {
    id: "programming",
    title: "Programming",
    badge: "FOUNDATION",
    icon: (
      <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3-3 3 3m0 6l-3 3-3-3" />
      </svg>
    ),
    skills: [
      "Python",
      "C++",
      "C",
      "JavaScript",
      "SQL",
      "Object-Oriented Programming",
      "Data Structures & Algorithms"
    ]
  },

  {
    id: "tools",
    title: "Development Tools",
    badge: "ENGINEERING TOOLKIT",
    icon: (
      <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l.7 2.155a1 1 0 00.95.69h2.265c.969 0 1.371 1.24.588 1.81l-1.833 1.332a1 1 0 00-.364 1.118l.7 2.155c.3.921-.755 1.688-1.54 1.118l-1.833-1.332a1 1 0 00-1.176 0l-1.833 1.332c-.784.57-1.838-.197-1.539-1.118l.7-2.155a1 1 0 00-.364-1.118L2.647 7.582c-.783-.57-.38-1.81.588-1.81H5.5a1 1 0 00.95-.69l.599-2.155z" />
      </svg>
    ),
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Postman",
      "Power BI",
      "Vercel"
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative px-6 max-w-7xl mx-auto flex flex-col gap-10">

      {/* Header Badge & Title */}
      <div className="flex flex-col items-start">
        <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest mb-3">
          02 // INTELLIGENCE STACK
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
          Engineering Intelligence{" "}
          <span className="text-gradient-cyan">
            With Modern Technologies
          </span>
        </h2>
        <p className="mt-3 text-slate-300 text-sm md:text-base font-light max-w-2xl">
          A curated technology stack powering my work across AI engineering, machine learning, full-stack development, and intelligent software systems.
        </p>
      </div>

      {/* 7 Categorized Capability Glass Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={`group relative rounded-3xl border border-cyan-500/20 bg-[#060d24]/90 p-6 flex flex-col justify-between hover:border-cyan-400/50 hover:shadow-[0_15px_40px_rgba(34,211,238,0.2)] transition-all duration-300 backdrop-blur-xl ${idx === 6 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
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

    </section>
  );
}

