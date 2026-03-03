"use client";

import { useMemo } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiNestjs,
  SiNuxtdotjs,
  SiGraphql,
  SiTypescript,
  SiTailwindcss,
  SiFlutter,
  SiSwift,
  SiKotlin,
  SiUnity,
  SiGodotengine,
  SiUnrealengine,
  SiPython,
  SiDocker,
  SiKubernetes,
  SiNginx,
  SiPrometheus,
  SiGrafana,
  SiRedis,
  SiGit,
} from "react-icons/si";
import {
  FaJava,
  FaAws,
  FaMicrosoft,
  FaMobileAlt,
} from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import type { IconType } from "react-icons";

type TechIcon = {
  Icon: IconType;
  name: string;
  color: string;
};

const ALL_TECHS: TechIcon[] = [
  { Icon: SiReact, name: "React", color: "#61DAFB" },
  { Icon: SiNextdotjs, name: "Next.js", color: "#000000" },
  { Icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  { Icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { Icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { Icon: SiPostgresql, name: "PostgreSQL", color: "#4169E1" },
  { Icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
  { Icon: SiGraphql, name: "GraphQL", color: "#E10098" },
  { Icon: SiExpress, name: "Express", color: "#000000" },
  { Icon: SiNestjs, name: "NestJS", color: "#E0234E" },
  { Icon: SiNuxtdotjs, name: "Nuxt.js", color: "#00DC82" },
  { Icon: SiMysql, name: "MySQL", color: "#4479A1" },
  { Icon: SiFlutter, name: "Flutter", color: "#02569B" },
  { Icon: SiSwift, name: "Swift", color: "#F05138" },
  { Icon: SiKotlin, name: "Kotlin", color: "#7F52FF" },
  { Icon: SiPython, name: "Python", color: "#3776AB" },
  { Icon: FaJava, name: "Java", color: "#ED8B00" },
  { Icon: FaMobileAlt, name: "Mobile", color: "#66e6ff" },
  { Icon: SiUnity, name: "Unity", color: "#000000" },
  { Icon: SiGodotengine, name: "Godot", color: "#478CBF" },
  { Icon: SiUnrealengine, name: "Unreal", color: "#000000" },
  { Icon: TbBrandCSharp, name: "C#", color: "#512BD4" },
  { Icon: SiDocker, name: "Docker", color: "#2496ED" },
  { Icon: SiKubernetes, name: "Kubernetes", color: "#326CE5" },
  { Icon: FaMicrosoft, name: "Azure", color: "#0078D4" },
  { Icon: FaAws, name: "AWS", color: "#FF9900" },
  { Icon: SiNginx, name: "Nginx", color: "#009639" },
  { Icon: SiPrometheus, name: "Prometheus", color: "#E6522C" },
  { Icon: SiGrafana, name: "Grafana", color: "#F46800" },
  { Icon: SiRedis, name: "Redis", color: "#DC382D" },
  { Icon: SiGit, name: "Git", color: "#F05032" },
];

function TechCard({ tech }: { tech: TechIcon }) {
  return (
    <div className="flex h-24 w-32 md:h-28 md:w-36 flex-col items-center justify-center gap-3 rounded-2xl glass-panel transition-all hover:bg-white/10 hover:border-white/20">
      <tech.Icon className="h-8 w-8 md:h-10 md:w-10 transition-transform hover:scale-110" style={{ color: tech.color }} />
      <span className="text-xs font-bold text-white tracking-wide md:text-sm">{tech.name}</span>
    </div>
  );
}

function MarqueeColumn({ items, reverse, speed }: { items: TechIcon[]; reverse: boolean; speed: number }) {
  return (
    <div className="flex flex-col gap-4 overflow-hidden relative" style={{ height: "600px" }}>
      <div
        className="flex flex-col gap-4 animate-vertical-marquee"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {/* Double items for seamless loop */}
        {[...items, ...items].map((tech, idx) => (
          <TechCard key={`${tech.name}-${idx}`} tech={tech} />
        ))}
      </div>
    </div>
  );
}

export function TechOrbit() {
  const columns = useMemo(() => {
    // Split into 3 arrays
    const cols: TechIcon[][] = [[], [], []];
    ALL_TECHS.forEach((tech, i) => {
      cols[i % 3].push(tech);
    });
    return cols;
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-4xl px-4 flex justify-center gap-4 md:gap-8" style={{ height: "600px" }}>
      {/* Top and Bottom Gradient Masks Removed to fix contrast/visibility issues */}

      {/* Columns */}
      <MarqueeColumn items={columns[0]} reverse={false} speed={35} />
      <MarqueeColumn items={columns[1]} reverse={true} speed={40} />
      <MarqueeColumn items={columns[2]} reverse={false} speed={30} />
    </div>
  );
}

// Fallback for mobile usages
export function TechOrbitMobile() {
  return (
    <div className="transform scale-75">
      <TechOrbit />
    </div>
  );
}