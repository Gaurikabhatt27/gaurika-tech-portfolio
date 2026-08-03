"use client"

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ProfilePopup from "./ProfilePopup";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [profileOpen, setProfileOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Achievements", href: "#certificates", id: "certificates" },
    { name: "Contact", href: "#contact", id: "contact" }
  ];

  // Scroll detection & active section IntersectionObserver
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -35% 0px",
        threshold: 0
      }
    );

    links.forEach((link) => {
      const section = document.getElementById(link.id);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-6 pointer-events-none"
    >
      <div className={`max-w-6xl mx-auto rounded-full transition-all duration-500 pointer-events-auto ${scrolled
          ? "bg-[#030712]/85 backdrop-blur-2xl border border-cyan-500/30 px-5 py-2.5 shadow-[0_20px_50px_rgba(2,6,23,0.85)]"
          : "bg-[#04091a]/70 backdrop-blur-xl border border-cyan-500/20 px-6 py-3 shadow-[0_10px_30px_rgba(2,6,23,0.5)]"
        } flex items-center justify-between`}>

        {/* Profile Image Button with Popup */}
        <div className="relative flex items-center gap-3">
          <button
            onClick={() => setProfileOpen((prev) => !prev)}
            aria-label={profileOpen ? "Close personal profile" : "Open personal profile"}
            aria-expanded={profileOpen}
            className="flex items-center gap-3 group cursor-pointer"
          >
            {/* Profile Image with interactive indicators */}
            <div className="relative">
              {/* Pulsing cyan ring — visible when popup is closed */}
              {!profileOpen && (
                <span className="absolute inset-0 rounded-full border-2 border-cyan-400/40 animate-ping opacity-40 pointer-events-none" />
              )}
              <div className={`w-[38px] h-[38px] rounded-full overflow-hidden border-2 transition-all duration-300 ${
                profileOpen
                  ? "border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.5)]"
                  : "border-cyan-500/40 shadow-[0_0_12px_rgba(34,211,238,0.3)] group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] group-hover:scale-105"
              }`}>
                <Image
                  src="/profile.png"
                  alt="Gaurika Bhatt"
                  width={38}
                  height={38}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
              {/* Tiny cyan status dot */}
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-400 border-2 border-[#060c21] shadow-[0_0_6px_rgba(34,211,238,0.6)]" />
            </div>

            <div className="flex flex-col">
              <span className="font-extrabold text-white text-sm tracking-tight leading-tight group-hover:text-cyan-300 transition-colors text-left">
                GAURIKA BHATT
              </span>
              <span className="text-[10px] font-mono font-medium text-cyan-400/90 tracking-wider uppercase text-left">
                Machine Learning Engineer
              </span>
            </div>

            {/* Small chevron indicator */}
            <svg
              className={`w-3 h-3 text-cyan-400/70 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Profile Popup */}
          <AnimatePresence>
            {profileOpen && (
              <ProfilePopup onClose={() => setProfileOpen(false)} />
            )}
          </AnimatePresence>
        </div>

        {/* Center Floating Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#060e24]/80 border border-cyan-500/20 px-3 py-1.5 rounded-full backdrop-blur-md">
          {links.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                className={`relative px-4 py-1.5 text-xs font-mono font-medium transition-colors duration-300 ${isActive ? "text-cyan-300 font-bold" : "text-slate-300 hover:text-white"
                  }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-cyan-500/15 border border-cyan-400/40 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 text-white font-bold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(34,211,238,0.35)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:scale-105 transition-all border border-cyan-300/30 flex items-center gap-1.5"
          >
            <span>Let&apos;s Connect</span>
            <svg className="w-3.5 h-3.5 text-cyan-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

      </div>
    </motion.header>
  );
}
