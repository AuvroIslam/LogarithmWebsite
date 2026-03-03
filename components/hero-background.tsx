export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#030303] z-0">
      {/* LAYER 1: Animated Ambient Glows (The Aurora) */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00E5FF] mix-blend-screen filter blur-[120px] opacity-40 animate-blob"></div>

      <div className="absolute top-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-[#FF007F] mix-blend-screen filter blur-[140px] opacity-30 animate-blob animation-delay-2000"></div>

      <div className="absolute bottom-[-20%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-[#7000FF] mix-blend-screen filter blur-[150px] opacity-50 animate-blob animation-delay-4000"></div>

      {/* LAYER 2: The Glassmorphism Pane */}
      <div className="absolute inset-0 backdrop-blur-[80px] bg-white/[0.02] border-t border-white/[0.05]"></div>

      {/* LAYER 3: Subtle Noise Texture (Crucial for a premium, non-plastic feel) */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>
    </div>
  );
}