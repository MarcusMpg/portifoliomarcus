"use client";
import React, { useEffect, useRef, useState } from "react";

export default function Background({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden text-[oklch(90%_0.006_250)] bg-[oklch(15%_0.012_250)] font-sans"
    >
      <style>{`
        @keyframes floatOrb {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, -24px);
          }
        }
      `}</style>

      {/* Grid Pattern com máscara radial */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(28% 0.015 250 / 0.35) 1px, transparent 1px), linear-gradient(90deg, oklch(28% 0.015 250 / 0.35) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black, transparent 75%)",
        }}
      />

      {/* Orb Top - Flutuante */}
      <div
        className="fixed z-0 pointer-events-none"
        style={{
          top: `${80 - scrollY * 0.05}px`,
          left: "-120px",
          width: "520px",
          height: "520px",
          borderRadius: "50%",
          background: "oklch(55% 0.16 250 / 0.22)",
          filter: "blur(90px)",
          animation: "floatOrb 12s ease-in-out infinite",
        }}
      />

      {/* Orb Bottom - Flutuante */}
      <div
        className="fixed z-0 pointer-events-none"
        style={{
          top: `${600 - scrollY * 0.08}px`,
          right: "-160px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "oklch(60% 0.14 230 / 0.16)",
          filter: "blur(110px)",
          animation: "floatOrb 16s ease-in-out infinite reverse",
        }}
      />

      {/* Conteúdo */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
