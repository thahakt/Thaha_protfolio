"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "./AboutSection";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "caffeine-logic",
    title: "Caffeine Logic",
    subtitle: "Coffee Shop Website",
    description:
      "A premium digital experience for a specialty coffee brand. Features an interactive menu, online ordering, and a minimalist aesthetic that mirrors the precision of pour-over brewing.",
    tags: ["Next.js", "React", "TailwindCSS", "Animation"],
    icon: "☕",
    gradient: "from-amber-50 to-orange-50",
    accentColor: "#f59e0b",
    accentLight: "#fef3c7",
    metrics: [
      { val: "98", label: "Perf Score" },
      { val: "2s", label: "Load Time" },
    ],
    link: "#",
  },
  {
    id: "academic-core",
    title: "Academic Core",
    subtitle: "University Website",
    description:
      "A comprehensive institutional platform serving thousands of students. Built with scalable architecture, accessible design, and robust content management for academic workflows.",
    tags: ["Django", "Python", "PostgreSQL", "React"],
    icon: "🎓",
    gradient: "from-blue-50 to-indigo-50",
    accentColor: "#6366f1",
    accentLight: "#e0e7ff",
    metrics: [
      { val: "10K+", label: "Users" },
      { val: "99.9%", label: "Uptime" },
    ],
    link: "#",
  },
  {
    id: "aero-animation",
    title: "Aero-Animation",
    subtitle: "AirPods Product Site",
    description:
      "An immersive product landing page for premium wireless earbuds, featuring scroll-driven 3D-style animations, glassmorphic UI elements, and smooth micro-interactions that elevate the product narrative.",
    tags: ["React", "GSAP", "Three.js", "Figma"],
    icon: "🎧",
    gradient: "from-slate-50 to-gray-100",
    accentColor: "#64748b",
    accentLight: "#f1f5f9",
    metrics: [
      { val: "60fps", label: "Animations" },
      { val: "100", label: "A11y Score" },
    ],
    link: "#",
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            delay: i * 0.12,
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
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
      id="projects"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full bg-emerald-50/50 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Projects"
          title={
            <>
              Cultivated{" "}
              <span className="text-gradient">Digital</span> Ecosystems
            </>
          }
          subtitle="Each project is a living system — built to grow, adapt, and endure."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              cardRef={(el) => { if (el) cardsRef.current[i] = el; }}
            />
          ))}
        </div>

        {/* View more CTA */}
        <div className="flex justify-center mt-12">
          <a
            href="#contact"
            className="btn-ghost-orchid px-8 py-3.5 rounded-full font-semibold text-sm inline-flex items-center gap-2"
          >
            <span>See Full Portfolio</span>
            <svg
              className="w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  cardRef,
}: {
  project: (typeof projects)[0];
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={cardRef}
      className="group glass-card rounded-3xl overflow-hidden flex flex-col opacity-0 transition-all duration-400 hover:-translate-y-2 hover:glow-md cursor-pointer"
    >
      {/* Card header with gradient bg */}
      <div
        className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
          style={{ background: project.accentColor }}
        />
        <div
          className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-15"
          style={{ background: project.accentColor }}
        />

        {/* Project icon */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
            style={{ background: project.accentLight }}
          >
            {project.icon}
          </div>
          <div className="flex gap-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="glass px-2.5 py-1 rounded-xl text-center"
              >
                <div
                  className="text-sm font-bold"
                  style={{ color: project.accentColor }}
                >
                  {m.val}
                </div>
                <div className="text-xs text-gray-500">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <div>
          <h3
            className="font-display text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {project.title}
          </h3>
          <p className="text-xs font-semibold text-emerald-600 mt-0.5">
            {project.subtitle}
          </p>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: project.accentLight,
                color: project.accentColor,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <a
          href={project.link}
          className="flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors mt-1 group/link"
        >
          <span>View Project</span>
          <svg
            className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  );
}
