"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "./AboutSection";

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  {
    label: "GitHub",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
    href: "https://github.com",
    color: "#0f172a",
  },
  {
    label: "LinkedIn",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    href: "https://linkedin.com",
    color: "#0077b5",
  },
  {
    label: "Email",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    href: "mailto:muhammed@example.com",
    color: "#22c55e",
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-emerald-50/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-teal-50/40 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Contact"
          title={
            <>
              Let&apos;s Grow{" "}
              <span className="text-gradient">Something</span> Together
            </>
          }
          subtitle="Great projects start with a conversation. Reach out and let's build."
        />

        <div
          ref={cardRef}
          className="mt-16 glass-card rounded-3xl overflow-hidden opacity-0"
        >
          <div className="grid md:grid-cols-2">
            {/* Left: info */}
            <div className="p-10 bg-gradient-to-br from-emerald-500 to-teal-600 flex flex-col justify-between">
              <div>
                <h3
                  className="font-display text-2xl font-bold text-white mb-4"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  Muhammed Thaha
                </h3>
                <p className="text-emerald-100 text-sm leading-relaxed mb-8">
                  Python Full Stack Architect based in India. Available for
                  freelance projects, full-time roles, and collaborative
                  ventures.
                </p>

                <div className="flex flex-col gap-4">
                  {[
                    { icon: "📍", val: "India" },
                    { icon: "🌐", val: "Open to Remote" },
                    { icon: "⚡", val: "24h Response Time" },
                  ].map((item) => (
                    <div key={item.val} className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-emerald-100 text-sm font-medium">
                        {item.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-3 mt-10">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl bg-white/20 hover:bg-white/35 transition-all duration-200 flex items-center justify-center text-white hover:scale-110"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="p-10">
              {sent ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl animate-pulse-glow">
                    🌸
                  </div>
                  <h4
                    className="font-display text-xl font-bold text-gray-900"
                    style={{ fontFamily: "var(--font-playfair), serif" }}
                  >
                    Message Received!
                  </h4>
                  <p className="text-gray-500 text-sm">
                    Thank you for reaching out. I&apos;ll get back to you within 24
                    hours.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                  >
                    Send another →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about your project..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, message: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-300 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-orchid w-full py-3.5 rounded-xl font-semibold text-sm mt-1"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-emerald-100">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-gray-700" style={{ fontFamily: "var(--font-playfair), serif" }}>
              The <span className="text-gradient">Orchid</span> Protocol
            </span>
          </div>
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Muhammed Thaha. Built with precision &
            passion.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-gray-400 hover:text-emerald-600 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
}
