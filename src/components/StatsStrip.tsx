"use client"

import { useEffect, useState, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

function CountUpNumber({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [isInView, value, decimals]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsStrip() {
  const performanceMetrics = [
    { id: "leetcode", target: 175, suffix: "+", decimals: 0, label: "LeetCode Solved", detail: "Data Structures & Algorithms" },
    { id: "projects", target: 7, suffix: "", decimals: 0, label: "Featured Projects", detail: "AI • ML • Big Data • Analytics" },
    { id: "certificates", target: 5, suffix: "+", decimals: 0, label: "Certificates", detail: "Continuous Learning" },
    { id: "cgpa", target: 8.86, suffix: "", decimals: 2, label: "Academic CGPA", detail: "Computer Science" }
  ];

  const domains = ["Data Science", "Machine Learning", "Generative AI", "Big Data", "Data Analytics"];

  return (
    <section className="py-8 px-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="rounded-2xl border border-white/10 bg-[#060c21]/80 p-6 md:p-8 backdrop-blur-xl flex flex-col gap-6"
      >
        {/* 4 Sleek Stat Blocks */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y lg:divide-y-0 lg:divide-x divide-white/05">
          {performanceMetrics.map((metric, idx) => (
            <div key={metric.id} className={`${idx !== 0 ? "pt-4 lg:pt-0 lg:pl-6" : ""} flex flex-col justify-between`}>
              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight text-gradient-cyan">
                <CountUpNumber value={metric.target} decimals={metric.decimals} suffix={metric.suffix} />
              </div>
              <div className="mt-2">
                <div className="text-xs font-bold text-slate-200 font-mono uppercase tracking-wider">
                  {metric.label}
                </div>
                <div className="text-[11px] text-slate-400 font-light mt-0.5">
                  {metric.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Domains Chips */}
        <div className="pt-4 border-t border-white/05 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">CORE DOMAINS:</span>
          <div className="flex flex-wrap gap-2">
            {domains.map((d) => (
              <span key={d} className="px-3 py-1 rounded-md bg-white/05 border border-white/05 text-slate-300 text-[11px]">
                {d}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}


