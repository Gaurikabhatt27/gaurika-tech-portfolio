export default function StaticAiBackground() {
  return (
    <div className="fixed inset-0 z-[-10] overflow-hidden pointer-events-none bg-[#030712]">
      {/* Soft, quiet ambient lighting radial gradients (Apple / Vercel dark mode style) */}
      <div className="absolute top-[-15%] right-[15%] w-[800px] h-[800px] bg-blue-600/08 blur-[180px] rounded-full"></div>
      <div className="absolute top-[35%] left-[-10%] w-[700px] h-[700px] bg-cyan-500/06 blur-[180px] rounded-full"></div>
      <div className="absolute bottom-[-15%] right-[10%] w-[800px] h-[800px] bg-indigo-600/08 blur-[190px] rounded-full"></div>
    </div>
  );
}


