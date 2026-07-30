"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProjectButton {
  type: "github" | "liveDemo" | "watchDemo" | "report";
  label: string;
  url: string;
}

interface Project {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  capabilityBadge: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  buttons: ProjectButton[];
}

const projects: Project[] = [
  {
    id: "lyra",
    title: "Lyra AI Assistant",
    subtitle: "Intelligent Desktop Automation",
    image: "/lyra_soundwave.png",
    capabilityBadge: "🎤 Speech Recognition",
    problem:
      "Desktop workflows require repetitive manual task execution and fragmented application switching.",
    solution:
      "Voice-driven AI assistant powered by Gemini for hands-free system automation and natural language execution.",
    impact:
      "Simplified desktop workflows through intelligent voice automation.",
    technologies: [
      "Python",
      "Speech Recognition",
      "Gemini API",
      "NLP",
      "PyQt"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/Lyra-PC-Assistant-.git"
      },
      {
        type: "watchDemo",
        label: "Watch Demo",
        url: "https://drive.google.com/file/d/1L_fDuNYu6dZgj9eKmr2eUhFTtEIZMRes/view"
      }
    ]
  },

  {
    id: "heart-disease",
    title: "Heart Disease Predictor",
    subtitle: "Clinical Predictive Modeling",
    image: "/heart_ekg.png",
    capabilityBadge: "⚡ 80.3% Test Accuracy",
    problem:
      "Early cardiovascular risk assessment requires high interpretability across complex clinical data.",
    solution:
      "Machine learning pipeline using feature engineering and calibrated Logistic Regression.",
    impact:
      "Delivered reliable risk classification supporting data-driven clinical decisions.",
    technologies: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "Logistic Regression"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/Heart_Disease_Prediction.git"
      },
      {
        type: "report",
        label: "Report",
        url: "https://drive.google.com/file/d/1ihsewtUpM29GiCniwSQ-LIRMwiNjbRUB/view"
      }
    ]
  },

  {
    id: "echochamber",
    title: "EchoChamber",
    subtitle: "AI-Powered Debate Platform",
    image: "/echo_network.png",
    capabilityBadge: "🌐 AI Moderation",
    problem:
      "Online discussion platforms suffer from unstructured toxicity and opinion polarization.",
    solution:
      "Real-time debate platform integrating Gemini AI moderation and graph-based interaction analysis.",
    impact:
      "Elevated discussion quality with graph visualization and automated content moderation.",
    technologies: [
      "React.js",
      "Node.js",
      "Gemini API",
      "MongoDB"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/EchoChamber-backend.git"
      },
      {
        type: "liveDemo",
        label: "Live Demo",
        url: "https://echo-chamber-frontend.vercel.app"
      }
    ]
  }
];

function getButtonStyles(type: ProjectButton["type"]) {
  switch (type) {
    case "github":
      return "bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 hover:border-white/20 hover:text-white";
    case "liveDemo":
      return "bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400/50 font-semibold";
    case "watchDemo":
      return "bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-400/50 font-semibold";
    case "report":
      return "bg-blue-500/10 border border-blue-500/30 text-blue-300 hover:bg-blue-500/20 hover:border-blue-400/50 font-semibold";
    default:
      return "bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10";
  }
}

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Dominant Section Header */}
      <div className="flex flex-col items-start">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
          FEATURED WORK // AI PRODUCTS
        </span>
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight font-heading">
          Projects That{" "}
          <span className="text-gradient-cyan">
            Solve Complex Problems
          </span>
        </h2>
      </div>

      {/* 3 AI Engineering Case Study Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => {
          const buttonCount = project.buttons.length;
          const buttonGridClass =
            buttonCount === 1
              ? "w-full"
              : buttonCount === 2
                ? "grid grid-cols-2 gap-2"
                : "grid grid-cols-1 sm:grid-cols-3 gap-2";

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-[#0b0e17]/90 border border-white/10 rounded-2xl p-5 flex flex-col justify-between hover:border-white/20 transition-all duration-300 hover:-translate-y-1 backdrop-blur-xl hover:shadow-2xl hover:shadow-black/70"
            >
              <div>
                {/* [Layer 1] Thumbnail & Capability Badge */}
                <div className="relative w-full h-40 rounded-xl overflow-hidden bg-[#04060c] border border-white/05 mb-4 flex items-center justify-center">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-[#04060c]/90 border border-white/15 px-2.5 py-1 rounded-full text-[10px] font-mono text-cyan-300 font-semibold backdrop-blur-md flex items-center gap-1 shadow-md">
                    {project.capabilityBadge}
                  </div>
                </div>

                {/* [Layer 2] Title & Subtitle */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight font-heading">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-400 font-mono font-medium mt-0.5 mb-3.5 tracking-wide">
                  {project.subtitle}
                </p>

                {/* [Layer 3] Problem & Solution Narrative */}
                <div className="space-y-2.5 mb-3">
                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400 block mb-0.5">
                      PROBLEM
                    </span>
                    <p className="text-[13px] text-slate-300 font-normal leading-relaxed line-clamp-2">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-blue-400 block mb-0.5">
                      SOLUTION
                    </span>
                    <p className="text-[13px] text-slate-300 font-normal leading-relaxed line-clamp-2">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* [Layer 4] Impact (ONLY HIGHLIGHTED SECTION) */}
                <div className="border-l-2 border-emerald-400 bg-emerald-500/10 pl-3 py-2 rounded-r-lg mb-4 shadow-[0_0_15px_rgba(16,185,129,0.06)]">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1 mb-0.5">
                    ✓ IMPACT
                  </span>
                  <p className="text-[13px] text-emerald-100 font-medium leading-relaxed line-clamp-2">
                    {project.impact}
                  </p>
                </div>

                {/* [Layer 5] Key Technologies (VISUALLY QUIET) */}
                <div className="mb-4 max-h-[56px] overflow-hidden">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-white/[0.02] border border-white/05 text-[10px] font-mono text-slate-400 hover:text-slate-300 hover:border-white/15 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* [Layer 6] Dynamic Action Buttons */}
              <div className="pt-3.5 border-t border-white/05 mt-auto">
                <div className={buttonGridClass}>
                  {project.buttons.map((btn) => (
                    <a
                      key={btn.label}
                      href={btn.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-mono text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all text-center ${getButtonStyles(
                        btn.type
                      )}`}
                    >
                      <span>{btn.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}



