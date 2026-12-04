"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface ProjectButton {
  type: "github" | "liveDemo" | "watchDemo" | "report";
  label: string;
  url: string;
}

type ProjectCategory =
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Data Science"
  | "Data Analytics"
  | "Big Data"
  | "Software Development";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  image: string;
  capabilityBadge: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  buttons: ProjectButton[];
}

const filterCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All (7)" },
  { id: "Artificial Intelligence", label: "Artificial Intelligence" },
  { id: "Machine Learning", label: "Machine Learning" },
  { id: "Data Science", label: "Data Science" },
  { id: "Data Analytics", label: "Data Analytics" },
  { id: "Big Data", label: "Big Data" },
  { id: "Software Development", label: "Software Development" }
];

const projects: Project[] = [
  {
    id: "lyra",
    title: "LYRA – Personal Desktop Assistant",
    subtitle: "AI-Powered Desktop Automation",
    categories: ["Artificial Intelligence", "Software Development"],
    image: "/lyra_soundwave.png",
    capabilityBadge: "🎤 Voice & Automation",
    problem:
      "Desktop workflows require repetitive manual task execution and fragmented application switching.",
    solution:
      "Voice-driven desktop assistant using Groq and Cohere APIs, speech recognition, Edge-TTS, Selenium, and PyQt5 for hands-free automation.",
    impact:
      "Streamlined daily PC workflows with real-time voice commands, web search, and system control.",
    technologies: [
      "Python",
      "Groq API",
      "Cohere API",
      "PyQt5",
      "Selenium",
      "Speech Recognition",
      "Edge-TTS"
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
    id: "echochamber",
    title: "EchoChamber",
    subtitle: "AI-Moderated Real-Time Debate Platform",
    categories: ["Artificial Intelligence", "Software Development"],
    image: "/echo_network.png",
    capabilityBadge: "🌐 AI Moderation",
    problem:
      "Online discussion platforms suffer from unstructured toxicity and opinion polarization.",
    solution:
      "Full-stack real-time debate platform using Socket.io, JWT authentication, Gemini AI moderation, and interactive analytics.",
    impact:
      "Elevated discussion quality with live 1v1 debate rooms, automated moderation, and visual insights.",
    technologies: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "Gemini API"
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
  },
  {
    id: "public-transport-ridership",
    title: "Public Transport Ridership Prediction",
    subtitle: "Big Data Processing & Spark MLlib",
    categories: ["Big Data", "Machine Learning", "Data Analytics"],
    image: "/ridership_dashboard.png",
    capabilityBadge: "⚡ 447M+ Raw Records",
    problem:
      "Transit authorities need accurate route-level hourly demand forecasts to prevent overcrowding and underutilization.",
    solution:
      "Processed 32.65 GB of NYC MTA bus ridership data with Apache Spark & PySpark, trained Spark MLlib regression models, and built a Power BI dashboard.",
    impact:
      "Aggregated 3.73M hourly records across 425 bus routes to support data-driven transit scheduling.",
    technologies: [
      "Python",
      "Apache Spark",
      "PySpark",
      "Spark MLlib",
      "Power BI"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/predicting_public_transport_ridership"
      }
    ]
  },
  {
    id: "heart-disease",
    title: "Heart Disease Prediction",
    subtitle: "Clinical Predictive Modeling",
    categories: ["Machine Learning", "Data Science"],
    image: "/heart_ekg.png",
    capabilityBadge: "⚡ 80.3% Test Accuracy",
    problem:
      "Early cardiovascular risk assessment requires interpretable modeling across complex clinical health indicators.",
    solution:
      "Supervised ML pipeline with exploratory data analysis, feature engineering, and calibrated Logistic Regression.",
    impact:
      "Delivered reliable binary risk classification supporting data-driven clinical screening.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib"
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
    id: "india-socio-demographic",
    title: "India Socio-Demographic Insights",
    subtitle: "Exploratory Data & Statistical Analysis",
    categories: ["Data Science", "Data Analytics"],
    image: "/india.png",
    capabilityBadge: "📊 Statistical EDA",
    problem:
      "Large socio-demographic datasets contain complex regional patterns that are difficult to interpret in raw form.",
    solution:
      "Cleaned and analyzed demographic indicators using Python, Pandas, NumPy, Matplotlib, and Seaborn to uncover correlations.",
    impact:
      "Transformed raw population data into clear visual insights highlighting key demographic trends.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/india-socio-demographic-insights.git"
      }
    ]
  },
  {
    id: "fortress",
    title: "Fortress",
    subtitle: "Fraud Detection & Risk Intelligence Platform",
    categories: ["Machine Learning", "Data Science"],
    image: "/fortress_risk.jpg",
    capabilityBadge: "🛡️ 0.8936 ROC-AUC",
    problem:
      "Financial transaction fraud involves severe class imbalance and requires calibrated risk scoring with explainability.",
    solution:
      "End-to-end platform on 590,540 IEEE-CIS transactions combining XGBoost, Random Forest, PyTorch Autoencoder, Platt scaling, SHAP, FastAPI, and Streamlit.",
    impact:
      "Delivered calibrated fraud probabilities, transaction-level SHAP explanations, and a 6-page monitoring dashboard.",
    technologies: [
      "Python",
      "XGBoost",
      "PyTorch",
      "Scikit-learn",
      "SHAP",
      "FastAPI",
      "Streamlit"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/FORTRESS"
      },
      {
        type: "liveDemo",
        label: "Live Demo",
        url: "https://fortress-fraud-detection.streamlit.app/"
      }
    ]
  },
  {
    id: "smart-course-recommendation",
    title: "Smart Course Recommendation System",
    subtitle: "MongoDB NoSQL & Analytics Platform",
    categories: ["Software Development", "Data Analytics"],
    image: "/course_recommendation.png",
    capabilityBadge: "🗄️ MongoDB 8.x",
    problem:
      "Students struggle to find courses matching their skills and goals, while administrators lack visibility into enrollment trends.",
    solution:
      "Built a MongoDB + PyMongo platform with $jsonSchema validation, aggregation pipelines, indexed query benchmarking, and an explainable weighted recommender.",
    impact:
      "Combined deterministic skill-interest-rating scoring with real-time enrollment analytics in Streamlit.",
    technologies: [
      "Python",
      "MongoDB",
      "PyMongo",
      "Streamlit"
    ],
    buttons: [
      {
        type: "github",
        label: "GitHub",
        url: "https://github.com/Gaurikabhatt27/Smart_Course_Recommendation_System"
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
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <div className="relative px-6 max-w-7xl mx-auto flex flex-col gap-8">
      {/* Dominant Section Header */}
      <div className="flex flex-col items-start">
        <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-2">
          FEATURED WORK // 7 PROJECTS
        </span>
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight font-heading">
          Projects That{" "}
          <span className="text-gradient-cyan">
            Solve Complex Problems
          </span>
        </h2>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {filterCategories.map((cat) => {
          const isActive = activeFilter === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 py-2 rounded-full font-mono text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 shadow-sm shadow-cyan-500/10 font-semibold"
                  : "bg-white/[0.03] border border-white/10 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Responsive Project Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const buttonCount = project.buttons.length;
            const buttonGridClass =
              buttonCount === 1
                ? "w-full"
                : buttonCount === 2
                  ? "grid grid-cols-2 gap-2"
                  : "grid grid-cols-1 sm:grid-cols-3 gap-2";

            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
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

                  {/* [Layer 4] Impact */}
                  <div className="border-l-2 border-emerald-400 bg-emerald-500/10 pl-3 py-2 rounded-r-lg mb-4 shadow-[0_0_15px_rgba(16,185,129,0.06)]">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1 mb-0.5">
                      ✓ IMPACT
                    </span>
                    <p className="text-[13px] text-emerald-100 font-medium leading-relaxed line-clamp-2">
                      {project.impact}
                    </p>
                  </div>

                  {/* [Layer 5] Key Technologies */}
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
        </AnimatePresence>
      </div>
    </div>
  );
}
