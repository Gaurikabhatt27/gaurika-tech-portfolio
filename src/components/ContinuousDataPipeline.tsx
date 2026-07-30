"use client"

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ContinuousDataPipeline() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [dashOffset, setDashOffset] = useState(0);

  useEffect(() => {
    let animationId: number;
    const animateFlow = () => {
      setDashOffset((prev) => (prev - 1) % 40);
      animationId = requestAnimationFrame(animateFlow);
    };
    animationId = requestAnimationFrame(animateFlow);
    return () => cancelAnimationFrame(animationId);
  }, []);

  const pipelineStages = [
    { label: "DATA COLLECTION", topPercent: "5%" },
    { label: "MODEL ARCHITECTURE", topPercent: "20%" },
    { label: "FEATURE WRANGLING", topPercent: "35%" },
    { label: "MODEL DEPLOYMENT", topPercent: "52%" },
    { label: "TRAINING MILESTONES", topPercent: "68%" },
    { label: "VALIDATED CREDENTIALS", topPercent: "82%" },
    { label: "REAL-WORLD IMPACT", topPercent: "95%" }
  ];

  return (
    <div className="absolute left-[3%] sm:left-[4%] xl:left-[5%] top-0 bottom-0 w-8 pointer-events-none z-10 hidden md:block">

      {/* Background Static Track Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-cyan-500/10"></div>

      {/* Animated Glowing Active Scroll Energy Path */}
      <motion.div
        style={{ scaleY }}
        className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-cyan-400 via-blue-500 to-indigo-500 origin-top shadow-[0_0_12px_#22d3ee]"
      ></motion.div>

      {/* Continuous Animated Light Stream Overlay */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <line
          x1="50%"
          y1="0"
          x2="50%"
          y2="100%"
          stroke="#22d3ee"
          strokeWidth="1.5"
          strokeDasharray="6 14"
          strokeDashoffset={dashOffset}
          strokeOpacity="0.4"
        />
      </svg>

      {/* Pipeline Stage Processing Nodes */}
      {pipelineStages.map((stage, idx) => (
        <div
          key={stage.label}
          style={{ top: stage.topPercent }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-3"
        >
          {/* Glowing Node Point */}
          <div className="relative flex items-center justify-center">
            <div className="w-3.5 h-3.5 rounded-full bg-[#04091a] border border-cyan-400 flex items-center justify-center shadow-[0_0_10px_#22d3ee]">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-ping"></div>
            </div>
          </div>

          {/* Micro Stage Label */}
          <div className="opacity-0 hover:opacity-100 transition-opacity bg-[#081534]/90 border border-cyan-500/25 px-2.5 py-1 rounded-md text-[9px] font-mono text-cyan-300 font-bold tracking-widest whitespace-nowrap backdrop-blur-md shadow-md">
            0{idx + 1} // {stage.label}
          </div>
        </div>
      ))}

    </div>
  );
}
