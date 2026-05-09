"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  {
    year: "2021–Present",
    role: "Full Stack Developer",
    company: "Freelance & Personal Projects",
    description:
      "Architecting end-to-end web applications using Python (Django/Flask), React, and Next.js. Designing scalable backend APIs and polished, accessible frontends.",
    icon: "🌿",
    active: true,
  },
  {
    year: "Foundation",
    role: "Scalable Systems Intern",
    company: "Techolas Technologies",
    description:
      "The root system — where I mastered the balance of UI/UX precision and high-performance code. Built the architectural instincts that support every project I ship today.",
    icon: "🌱",
    active: false,
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, x: i % 2 === 0 ? -50 : 50 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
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
      id="about"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-emerald-50/60 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <SectionHeader
          eyebrow="About"
          title={
            <>
              Botanical Logic &{" "}
              <span className="text-gradient">Full Stack</span> Architecture
            </>
          }
          subtitle="Every great orchid grows from invisible roots. My stack is my root system."
        />

        <div className="mt-16 grid md:grid-cols-2 gap-10 items-start">
          {/* Bio card */}
          <div
            ref={(el) => { if (el) cardsRef.current[0] = el; }}
            className="glass-card rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xl shadow-md">
                🌸
              </div>
              <div>
                <h3
                  className="font-display text-xl font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  The Orchid Philosophy
                </h3>
                <p className="text-sm text-emerald-600 font-medium">Core Principle</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Much like an orchid,{" "}
              <span className="font-semibold text-gray-800">
                great software requires a strong root system
              </span>{" "}
              (Python & SQL) and a beautiful, delicate interface (React &
              Next.js). I build digital ecosystems that are as robust as they
              are elegant.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I approach every project with the precision of a botanist and the
              creativity of a designer — cultivating solutions that thrive under
              real-world conditions.
            </p>

            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-2 mt-6">
              {["Python", "Django", "Flask", "React", "Next.js", "SQL", "Figma"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100 transition-colors cursor-default"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Timeline */}
          <div
            ref={(el) => { if (el) cardsRef.current[1] = el; }}
            className="flex flex-col gap-4"
          >
            <h3
              className="font-display text-xl font-bold text-gray-900 mb-2"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Growth Timeline
            </h3>
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`relative glass-card rounded-2xl p-6 transition-all duration-300 hover:glow-md ${
                  item.active ? "border-l-4 border-emerald-400" : "border-l-4 border-emerald-200"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="text-2xl mt-1">{item.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          item.active
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.year}
                      </span>
                      {item.active && (
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                    </div>
                    <h4
                      className="font-display font-semibold text-gray-900 text-base"
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      {item.role}
                    </h4>
                    <p className="text-xs text-emerald-600 font-medium mb-2">
                      {item.company}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="flex flex-col items-center text-center gap-4">
      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase text-emerald-700 bg-emerald-50 border border-emerald-100">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {eyebrow}
      </span>
      <h2
        className="font-display text-4xl md:text-5xl font-bold text-gray-900 leading-tight"
        style={{ fontFamily: "var(--font-playfair), serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 text-base max-w-lg">{subtitle}</p>
      )}
      <div className="flex items-center gap-2 mt-1">
        <div className="w-12 h-px bg-gradient-to-r from-transparent to-emerald-400" />
        <div className="w-2 h-2 rounded-full bg-emerald-400" />
        <div className="w-12 h-px bg-gradient-to-l from-transparent to-emerald-400" />
      </div>
    </div>
  );
}
