"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "./AboutSection";

gsap.registerPlugin(ScrollTrigger);

const centerSkill = {
  name: "Python",
  icon: "🐍",
  color: "#22c55e",
  bg: "#f0fdf4",
  desc: "Core language",
};

const petalSkills = [
  { name: "React", icon: "⚛️", color: "#06b6d4", bg: "#ecfeff", desc: "UI Framework" },
  { name: "Next.js", icon: "▲", color: "#0f172a", bg: "#f8fafc", desc: "Full-stack" },
  { name: "Figma", icon: "🎨", color: "#a855f7", bg: "#faf5ff", desc: "UI/UX Design" },
  { name: "Django", icon: "🦄", color: "#059669", bg: "#ecfdf5", desc: "Backend" },
  { name: "SQL", icon: "🗄️", color: "#2563eb", bg: "#eff6ff", desc: "Databases" },
];

const tools = [
  { name: "Git & GitHub", icon: "🌿", level: 92 },
  { name: "REST APIs", icon: "🔌", level: 90 },
  { name: "TailwindCSS", icon: "💨", level: 88 },
  { name: "TypeScript", icon: "📘", level: 80 },
  { name: "Docker", icon: "🐳", level: 72 },
  { name: "PostgreSQL", icon: "🐘", level: 85 },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Bloom entrance
      gsap.fromTo(
        bloomRef.current,
        { opacity: 0, scale: 0.6, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: bloomRef.current,
            start: "top 80%",
          },
        }
      );

      // Skill bars
      barsRef.current.forEach((bar, i) => {
        const fill = bar.querySelector(".bar-fill") as HTMLElement;
        if (!fill) return;
        const target = fill.dataset.width ?? "0";
        gsap.fromTo(
          fill,
          { width: "0%" },
          {
            width: `${target}%`,
            duration: 1.2,
            ease: "power3.out",
            delay: i * 0.1,
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-emerald-50/40 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Skills"
          title={
            <>
              The{" "}
              <span className="text-gradient">Bloom</span> Architecture
            </>
          }
          subtitle="Python at the core, surrounded by a full ecosystem of petal technologies."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-16 items-center">
          {/* Bloom layout */}
          <div ref={bloomRef} className="flex justify-center opacity-0">
            <BloomDiagram />
          </div>

          {/* Skill bars */}
          <div className="flex flex-col gap-5">
            <h3
              className="font-display text-xl font-bold text-gray-800 mb-2"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Proficiency Spectrum
            </h3>
            {tools.map((tool, i) => (
              <div
                key={tool.name}
                ref={(el) => { if (el) barsRef.current[i] = el; }}
                className="flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                    <span>{tool.icon}</span>
                    {tool.name}
                  </span>
                  <span className="text-xs font-bold text-emerald-600">
                    {tool.level}%
                  </span>
                </div>
                <div className="relative h-2 w-full bg-emerald-50 rounded-full overflow-hidden border border-emerald-100">
                  <div
                    className="bar-fill absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 shadow-sm"
                    data-width={tool.level}
                    style={{ width: "0%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BloomDiagram() {
  const radius = 130;
  const centerX = 170;
  const centerY = 170;
  const count = petalSkills.length;

  return (
    <div className="relative w-[340px] h-[340px]">
      {/* Connecting lines (SVG) */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 340 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {petalSkills.map((_, i) => {
          const angle = (i * 360) / count - 90;
          const rad = (angle * Math.PI) / 180;
          const x = centerX + radius * Math.cos(rad);
          const y = centerY + radius * Math.sin(rad);
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={x}
              y2={y}
              stroke="#86efac"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.6"
            />
          );
        })}
        {/* Orbit ring */}
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          stroke="#bbf7d0"
          strokeWidth="1"
          strokeDasharray="6 4"
          opacity="0.4"
        />
      </svg>

      {/* Center node */}
      <div
        className="skill-node absolute flex flex-col items-center justify-center w-20 h-20 rounded-full shadow-lg border-2 border-white animate-pulse-glow z-10"
        style={{
          left: centerX - 40,
          top: centerY - 40,
          background: centerSkill.bg,
          borderColor: centerSkill.color,
          boxShadow: `0 0 30px ${centerSkill.color}40`,
        }}
      >
        <span className="text-2xl">{centerSkill.icon}</span>
        <span className="text-xs font-bold mt-0.5" style={{ color: centerSkill.color }}>
          {centerSkill.name}
        </span>
        <span className="text-xs text-gray-400">{centerSkill.desc}</span>
      </div>

      {/* Petal nodes */}
      {petalSkills.map((skill, i) => {
        const angle = (i * 360) / count - 90;
        const rad = (angle * Math.PI) / 180;
        const x = centerX + radius * Math.cos(rad);
        const y = centerY + radius * Math.sin(rad);
        return (
          <div
            key={skill.name}
            className="skill-node absolute flex flex-col items-center justify-center w-16 h-16 rounded-full shadow-md border border-white z-10 cursor-default"
            style={{
              left: x - 32,
              top: y - 32,
              background: skill.bg,
              borderColor: skill.color + "40",
            }}
          >
            <span className="text-xl">{skill.icon}</span>
            <span className="text-xs font-bold mt-0.5" style={{ color: skill.color }}>
              {skill.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}
