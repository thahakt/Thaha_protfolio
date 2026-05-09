"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const orchidRef = useRef<HTMLDivElement>(null);
  const taglineLettersRef = useRef<HTMLSpanElement[]>([]);

  const tagline = "Python Full Stack Architect";

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger letter fade for tagline
      gsap.fromTo(
        taglineLettersRef.current,
        { opacity: 0, y: 20, filter: "blur(8px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.06,
          stagger: 0.035,
          ease: "power2.out",
          delay: 0.3,
        }
      );

      // Headline fade in
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.1 }
      );

      // Subtext
      gsap.fromTo(
        subRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 1.6 }
      );

      // CTA
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 2 }
      );

      // Orchid float in
      gsap.fromTo(
        orchidRef.current,
        { opacity: 0, scale: 0.7, y: 60 },
        { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: "back.out(1.4)", delay: 0.2 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-radial"
      id="hero"
    >
      {/* Ambient background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-emerald-100/40 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-green-200/30 blur-3xl" />
        <div className="absolute top-10 left-10 w-60 h-60 rounded-full bg-teal-100/25 blur-3xl" />
      </div>

      {/* Floating particles */}
      <FloatingParticles />

      <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pt-24">
        {/* Text side */}
        <div className="flex flex-col gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full w-fit glow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-emerald-700 tracking-widest uppercase">
              Available for Opportunities
            </span>
          </div>

          {/* Name heading */}
          <h1
            ref={headlineRef}
            className="font-display text-5xl md:text-6xl xl:text-7xl font-bold leading-tight text-gray-900 opacity-0"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Muhammed{" "}
            <span className="text-gradient">Thaha</span>
          </h1>

          {/* Tagline with letter animation */}
          <div className="flex flex-wrap gap-0">
            {tagline.split("").map((char, i) => (
              <span
                key={i}
                ref={(el) => {
                  if (el) taglineLettersRef.current[i] = el;
                }}
                className={`font-display text-xl md:text-2xl font-semibold opacity-0 ${
                  char === " " ? "mr-2" : ""
                }`}
                style={{
                  fontFamily: "var(--font-playfair), serif",
                  color: i < 6 ? "#22c55e" : "#374151",
                }}
              >
                {char === " " ? " " : char}
              </span>
            ))}
          </div>

          {/* Sub text */}
          <p
            ref={subRef}
            className="text-base md:text-lg text-gray-500 leading-relaxed max-w-md opacity-0"
          >
            Much like an orchid, great software requires a strong root system
            and a beautiful, delicate interface. I build digital ecosystems
            that are as{" "}
            <span className="font-semibold text-emerald-600">
              robust as they are elegant
            </span>
            .
          </p>

          {/* CTA buttons */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 opacity-0">
            <a
              href="#projects"
              className="btn-orchid px-7 py-3.5 rounded-full font-semibold text-sm inline-block"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="btn-ghost-orchid px-7 py-3.5 rounded-full font-semibold text-sm inline-block"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-2">
            {[
              { val: "3+", label: "Years Building" },
              { val: "10+", label: "Projects Shipped" },
              { val: "5+", label: "Technologies" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <span
                  className="text-2xl font-bold text-gradient font-display"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {s.val}
                </span>
                <span className="text-xs text-gray-500 mt-0.5">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Orchid visual side */}
        <div ref={orchidRef} className="flex justify-center items-center opacity-0">
          <OrchidHero />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-emerald-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

function OrchidHero() {
  return (
    <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px]">
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-100/60 to-green-50/40 animate-pulse-glow" />

      {/* Rotating ring */}
      <div className="absolute inset-4 rounded-full border border-dashed border-emerald-200/60 animate-spin-slow" />

      {/* Main orchid SVG */}
      <div className="absolute inset-0 flex items-center justify-center animate-float">
        <HeroOrchidSVG />
      </div>

      {/* Floating skill badges */}
      <FloatingBadge
        label="Python"
        className="absolute -top-4 left-8 animate-float-slow"
        delay="0s"
        color="bg-emerald-500"
      />
      <FloatingBadge
        label="React"
        className="absolute top-12 -right-8 animate-float"
        delay="1s"
        color="bg-teal-500"
      />
      <FloatingBadge
        label="Next.js"
        className="absolute bottom-16 -right-6 animate-float-slow"
        delay="2s"
        color="bg-green-600"
      />
      <FloatingBadge
        label="SQL"
        className="absolute -bottom-4 left-14 animate-float"
        delay="0.5s"
        color="bg-emerald-600"
      />
      <FloatingBadge
        label="Figma"
        className="absolute top-20 -left-10 animate-float-slow"
        delay="1.5s"
        color="bg-teal-400"
      />
    </div>
  );
}

function FloatingBadge({
  label,
  className,
  delay,
  color,
}: {
  label: string;
  className: string;
  delay: string;
  color: string;
}) {
  return (
    <div
      className={`${className} glass px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md`}
      style={{ animationDelay: delay }}
    >
      <span className={`w-2 h-2 rounded-full ${color}`} />
      <span className="text-xs font-semibold text-gray-700">{label}</span>
    </div>
  );
}

function HeroOrchidSVG() {
  return (
    <svg
      width="260"
      height="260"
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="petalGrad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bbf7d0" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#4ade80" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#22c55e" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="petalGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d1fae5" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="centerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <filter id="petalglow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="softglow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="glassPetal" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#86efac" stopOpacity="0.3" />
        </radialGradient>
      </defs>

      {/* Large background petals */}
      {[0, 72, 144, 216, 288].map((angle, i) => (
        <g key={i} transform={`rotate(${angle} 130 130)`}>
          <ellipse
            cx="130"
            cy="68"
            rx="22"
            ry="58"
            fill="url(#petalGrad1)"
            filter="url(#petalglow)"
            style={{ backdropFilter: "blur(4px)" }}
          />
          <ellipse
            cx="130"
            cy="68"
            rx="12"
            ry="40"
            fill="url(#glassPetal)"
            opacity="0.5"
          />
        </g>
      ))}

      {/* Inner petals (offset 36deg) */}
      {[36, 108, 180, 252, 324].map((angle, i) => (
        <g key={i} transform={`rotate(${angle} 130 130)`}>
          <ellipse
            cx="130"
            cy="85"
            rx="14"
            ry="40"
            fill="url(#petalGrad2)"
            opacity="0.8"
          />
        </g>
      ))}

      {/* Stem */}
      <path
        d="M130 155 Q125 185 120 210 Q118 225 122 235"
        stroke="#22c55e"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path
        d="M126 175 Q110 170 100 160 Q92 152 96 144"
        stroke="#4ade80"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M127 190 Q145 185 152 172"
        stroke="#4ade80"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />

      {/* Center */}
      <circle cx="130" cy="130" r="24" fill="white" opacity="0.9" filter="url(#softglow)" />
      <circle cx="130" cy="130" r="18" fill="url(#centerGrad)" opacity="0.95" />
      <circle cx="130" cy="130" r="8" fill="white" opacity="0.7" />
      <circle cx="126" cy="126" r="3" fill="white" opacity="0.9" />

      {/* Highlight specular */}
      <ellipse cx="122" cy="118" rx="6" ry="4" fill="white" opacity="0.45" transform="rotate(-20 122 118)" />
    </svg>
  );
}

function FloatingParticles() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 4,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-emerald-300/30"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            animation: `float ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
