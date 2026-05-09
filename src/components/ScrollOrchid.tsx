"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollOrchid() {
  const orchidRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!orchidRef.current) return;

    const petals = orchidRef.current.querySelectorAll(".scroll-petal");
    const center = orchidRef.current.querySelector(".scroll-center");

    gsap.set(petals, { scale: 0, transformOrigin: "130px 130px" });
    gsap.set(center, { scale: 0, transformOrigin: "130px 130px" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });

    tl.to(petals, { scale: 1, stagger: 0.08, ease: "power2.out" })
      .to(center, { scale: 1, ease: "back.out(2)" }, "-=0.3");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 pointer-events-none opacity-20">
      <svg
        ref={orchidRef}
        width="80"
        height="80"
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="scrollPetalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#86efac" />
            <stop offset="100%" stopColor="#22c55e" />
          </linearGradient>
        </defs>
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <ellipse
            key={i}
            className="scroll-petal"
            cx="130"
            cy="68"
            rx="22"
            ry="58"
            fill="url(#scrollPetalGrad)"
            transform={`rotate(${angle} 130 130)`}
          />
        ))}
        <circle className="scroll-center" cx="130" cy="130" r="20" fill="#22c55e" />
      </svg>
    </div>
  );
}
