"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers } from "react-icons/fi";

const experiences = [
  {
    title: "Community Development Project (NGO)",
    organization: "Gyandeep Growth Foundation",
    role: "Volunteer Educator",
    icon: <FiUsers className="w-6 h-6 text-cyan-400 group-hover:text-sky-300 transition-colors" />,
    points: [
      "Taught English vocabulary and basic science concepts to students",
      "Conducted interactive activities, games, and craft sessions",
      "Improved student engagement through creative learning methods",
      "Developed communication, leadership, and teaching skills"
    ],
    images: [
      "/cdp1.jpeg", "/cdp2.jpeg", "/cdp3.jpeg", "/cdp4.jpeg",
      "/cdp5.jpeg", "/cdp6.jpeg", "/cdp7.jpeg", "/cdp8.jpeg"
    ]
  }
];

function PhotoStackedGallery({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);
  const handleNext = () => setIndex((prev) => (prev + 1) % images.length);

  if (!images || images.length === 0) return null;

  return (
    <div className="w-full flex flex-col items-center mt-4">
      <div className="text-center mb-6">
        <h4 className="text-cyan-300 font-bold text-xs uppercase tracking-widest bg-cyan-500/10 inline-block px-4 py-1.5 rounded-full border border-cyan-500/20">
          Volunteer Work Gallery
        </h4>
      </div>

      <div className="relative w-full max-w-3xl mx-auto h-[350px] md:h-[450px] flex items-center justify-center">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={index}
            initial={{ x: 100, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: -100, opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onClick={handleNext}
            className="cursor-pointer absolute w-[90%] h-full rounded-3xl overflow-hidden shadow-2xl border border-cyan-500/30 z-10 bg-[#040918] group"
          >
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
              <img src={images[index]} className="w-full h-full object-cover blur-2xl opacity-30 scale-125 saturate-150" alt="Background Blur" />
            </div>

            <img src={images[index]} alt={`Gallery ${index + 1}`} className="relative w-full h-full object-contain transition-transform duration-700 group-hover:scale-105 z-10 drop-shadow-2xl" />

            <div className="absolute bottom-5 right-5 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-white border border-white/20 z-30 flex items-center gap-2">
              <span>Next Photo</span>
              <span className="bg-cyan-500/20 px-2 py-0.5 rounded-full text-cyan-300 font-mono">{index + 1} / {images.length}</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="nexus-panel rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-[0_20px_50px_rgba(2,6,23,0.7)]"
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest">
            04 // PERFORMANCE — EXPERIENCE & IMPACT
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tight">
          Leadership &{" "}
          <span className="text-gradient-cyan">
            Community Real-world Work
          </span>
        </h2>

        <div className="flex flex-col gap-10">
          {experiences.map((exp, index) => (
            <div key={index} className="flex flex-col gap-6">
              <div className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-lg border border-cyan-500/20">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-950/60 flex items-center justify-center shrink-0 border border-cyan-500/30 shadow-inner">
                    {exp.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">{exp.title}</h3>
                    <div className="text-sm text-cyan-400 font-medium mt-1">{exp.organization} • <span className="text-slate-400 font-normal">{exp.role}</span></div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                      <span className="text-slate-300 text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {exp.images && (
                <div className="w-full">
                  <PhotoStackedGallery images={exp.images} />
                </div>
              )}
            </div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}

