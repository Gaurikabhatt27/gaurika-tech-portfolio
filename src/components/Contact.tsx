

"use client"

import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "7522b9b5-44d9-4851-816c-a333e8417d24",
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Contact Message from ${formData.name}`,
          from_name: "Gaurika Portfolio Contact Form",
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage(data.message || "Failed to send message. Please try again.");
      }
    } catch (err: unknown) {
      setStatus("error");
      const msg = err instanceof Error ? err.message : "Network error. Please check your connection and try again.";
      setErrorMessage(msg);
    }
  };

  const socials = [
    {
      name: "GitHub",
      href: "https://github.com/Gaurikabhatt27",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      )
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/gaurika-bhatt-869600283/",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      name: "Email",
      href: "mailto:gaurikabhatt27@gmail.com",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      name: "LeetCode",
      href: "https://leetcode.com/u/gaurika_bhatt2702/",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863 0-.713.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.853 1.494 3.835l4.332 4.363c.982.982 2.338 1.495 3.836 1.495 1.497 0 2.853-.513 3.835-1.495l2.609-2.636c.514-.515.496-1.366-.039-1.901-.535-.535-1.386-.552-1.901-.038zM20.811 13.01H10.666c-.726 0-1.314.588-1.314 1.314 0 .726.588 1.314 1.314 1.314h10.145c.726 0 1.314-.588 1.314-1.314 0-.726-.588-1.314-1.314-1.314z" />
        </svg>
      )
    }
  ];

  return (
    <footer id="contact" className="py-24 relative px-6 max-w-7xl mx-auto overflow-hidden">

      {/* Background Neural Particles Mesh Overlay & Cyan Radial Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full pointer-events-none -z-10"></div>

      {/* Neural Particle Nodes SVG overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none -z-10" xmlns="http://www.w3.org/2000/svg">
        <circle cx="15%" cy="30%" r="3" fill="#22d3ee" className="animate-pulse" />
        <circle cx="85%" cy="20%" r="4" fill="#3b82f6" />
        <circle cx="50%" cy="80%" r="3" fill="#22d3ee" />
        <line x1="15%" y1="30%" x2="50%" y2="80%" stroke="#22d3ee" strokeWidth="1" strokeDasharray="4,4" />
        <line x1="85%" y1="20%" x2="50%" y2="80%" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,4" />
      </svg>

      {/* Main Final Scene CTA Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9 }}
        className="rounded-[3rem] border border-cyan-500/25 bg-[#060c21]/90 p-8 sm:p-14 md:p-16 relative overflow-hidden shadow-[0_25px_70px_rgba(2,6,23,0.85)] backdrop-blur-2xl flex flex-col gap-12"
      >
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Strong Call To Action Invitation */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-[10px] font-bold uppercase tracking-widest mb-4">
              06 // DEPLOYMENT — FINAL CALL TO ACTION
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Ready to Build{" "}
              <span className="text-gradient-cyan drop-shadow-[0_0_35px_rgba(34,211,238,0.5)]">
                Intelligent Solutions
              </span>{" "}
              Together?
            </h2>

            <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed font-light max-w-xl">
              Available for Machine Learning Engineering internships, AI research collaborations, and full-stack software development opportunities.
            </p>

            {/* Premium Circular Glowing Social Link Icons */}
            <div className="flex items-center gap-4 mt-8">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-13 h-13 rounded-full bg-[#081534] border border-cyan-500/30 flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400 hover:scale-110 hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all p-3.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Direct Message Transmission Form */}
          <div className="lg:col-span-5">
            <form onSubmit={handleSubmit} className="bg-[#04091a] p-6 sm:p-8 rounded-3xl border border-cyan-500/20 flex flex-col gap-4 shadow-2xl">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-xs font-mono text-slate-300">YOUR NAME</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#071128] border border-cyan-500/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-xs font-mono text-slate-300">EMAIL ADDRESS</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#071128] border border-cyan-500/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-mono text-slate-300">MESSAGE</label>
                <textarea
                  id="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-[#071128] border border-cyan-500/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-cyan-400 transition-all resize-none"
                  placeholder="How can we collaborate on AI projects?"
                ></textarea>
              </div>

              {status === "error" && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-mono flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="mt-2 w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 text-white font-bold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(34,211,238,0.4)] hover:shadow-[0_0_35px_rgba(34,211,238,0.7)] hover:scale-[1.02] transition-all disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {(status === "idle" || status === "error") && <span>Send Message →</span>}
                {status === "loading" && <span>Processing...</span>}
                {status === "success" && <span>Message Sent Successfully! ✓</span>}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Copyright & Footer Metadata Line */}
        <div className="pt-8 border-t border-cyan-500/15 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-400 gap-3">
          <span>© 2026 GAURIKA BHATT — AI & MACHINE LEARNING ENGINEER.</span>
          <span className="text-cyan-400/80">SYSTEM DEPLOYMENT // ALL SYSTEMS NOMINAL</span>
        </div>

      </motion.div>
    </footer>
  );
}