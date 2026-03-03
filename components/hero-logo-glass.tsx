"use client";



type LogoLayer = {
  depth: number;
  opacity: number;
  blur: number;
  scale: number;
  saturate: number;
  brightness: number;
};

const LOGO_LAYERS: LogoLayer[] = [
  { depth: -72, opacity: 0.08, blur: 8, scale: 1.14, saturate: 0.8, brightness: 0.7 },
  { depth: -50, opacity: 0.12, blur: 6, scale: 1.11, saturate: 0.85, brightness: 0.78 },
  { depth: -34, opacity: 0.16, blur: 4, scale: 1.08, saturate: 0.9, brightness: 0.84 },
  { depth: -20, opacity: 0.24, blur: 2, scale: 1.05, saturate: 0.96, brightness: 0.9 },
  { depth: -10, opacity: 0.4, blur: 1.2, scale: 1.03, saturate: 1.02, brightness: 0.96 },
  { depth: 0, opacity: 1, blur: 0, scale: 1, saturate: 1.12, brightness: 1.05 },
  { depth: 12, opacity: 0.52, blur: 0.6, scale: 0.99, saturate: 1.2, brightness: 1.22 },
  { depth: 22, opacity: 0.26, blur: 1.8, scale: 0.98, saturate: 1.3, brightness: 1.36 },
];

export function HeroLogoGlassBackground() {
  return (
    <div
      className="hero-glass-bg pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      aria-hidden="true"
    >
      <div className="hero-glow hero-glow-a" />
      <div className="hero-glow hero-glow-b" />
      <div className="hero-glow hero-glow-c" />

      <div className="hero-logo-stage">
        <div className="hero-logo-float">
          <div className="hero-logo-rig">
            <div className="hero-logo-shadow" />
            <div className="hero-logo-rotor">
              {LOGO_LAYERS.map((layer) => (
                <div
                  key={layer.depth}
                  className="hero-logo-layer"
                  style={{
                    transform: `translate3d(${Math.round(layer.depth * -0.22)}px, ${Math.round(
                      layer.depth * -0.06,
                    )}px, ${layer.depth}px) scale(${layer.scale})`,
                    opacity: layer.opacity,
                    filter: `blur(${layer.blur}px) saturate(${layer.saturate}) brightness(${layer.brightness})`,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-4xl md:text-6xl lg:text-8xl font-black tracking-[0.2em] text-white">
                      LOGARITHM
                    </span>
                  </div>
                </div>
              ))}
              <span className="hero-logo-sheen" />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-orbit hero-orbit-a" />
      <div className="hero-orbit hero-orbit-b" />
    </div>
  );
}
