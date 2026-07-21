"use client";

import React, { useEffect, useRef, useState } from "react";

export default function About() {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  // Efeito de reveal controlado via Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(entry.target); // Executa a animação apenas uma vez
        }
      },
      {
        threshold: 0.15, // Ativa quando 15% da seção estiver visível
        rootMargin: "0px 0px -50px 0px",
      },
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre"
      ref={elementRef}
      data-screen-label="Sobre"
      className={`relative z-10 max-w-[1400px] mountaineer-mx-auto px-[9vw] py-[100px] flex gap-14 flex-wrap transition-all duration-1000 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${
        isRevealed ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Título de Seção Lateral */}
      <div className="flex-initial shrink-0 grow-0">
        <span className="font-mono text-[13px] text-[oklch(65%_0.14_250)]">
          01 · sobre
        </span>
        <h2 className="mt-2.5 mb-0 font-sans text-[clamp(30px,4vw,42px)] font-bold text-[oklch(96%_0.005_250)] tracking-tight">
          Sobre mim
        </h2>
      </div>

      {/* Bloco de Conteúdo */}
      <div className="flex-1 basis-[420px] min-w-[280px]">
        {/* Parágrafo 1 */}
        <p className="m-0 mb-5 text-[17px] leading-[1.8] text-[oklch(78%_0.01_250)]">
          Sou desenvolvedor full stack com foco em{" "}
          <strong className="font-semibold text-[oklch(90%_0.005_250)]">
            front-end
          </strong>
          , apaixonado por transformar interfaces complexas em experiências
          rápidas, acessíveis e elegantes. Transito com conforto por todo o
          stack — bancos de dados, APIs, infraestrutura — mas é na camada visual
          que gosto de investir mais: performance, animações, design systems e
          acessibilidade.
        </p>

        {/* Parágrafo 2 */}
        <p className="m-0 mb-8 text-[17px] leading-[1.8] text-[oklch(78%_0.01_250)]">
          Nos últimos anos venho construindo produtos com React, TypeScript,
          Next.js e Node.js, sempre buscando código limpo, testável e fácil de
          manter.
        </p>

        {/* Grid de Skills (Competências) */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-5">
          {/* Front-end */}
          <div>
            <div className="font-mono text-xs text-[oklch(65%_0.14_250)] mb-2.5 tracking-wider">
              FRONT-END
            </div>
            <div className="text-[14.5px] text-[oklch(85%_0.005_250)] leading-[1.9]">
              React · Next.js
              <br />
              React Native
              <br />
              TypeScript · Tailwind
            </div>
          </div>

          {/* Back-end */}
          <div>
            <div className="font-mono text-xs text-[oklch(65%_0.14_250)] mb-2.5 tracking-wider">
              BACK-END
            </div>
            <div className="text-[14.5px] text-[oklch(85%_0.005_250)] leading-[1.9]">
              Node.js · Express
              <br />
              PostgreSQL
              <br />
              Supabase
            </div>
          </div>

          {/* Ferramentas */}
          <div>
            <div className="font-mono text-xs text-[oklch(65%_0.14_250)] mb-2.5 tracking-wider">
              FERRAMENTAS
            </div>
            <div className="text-[14.5px] text-[oklch(85%_0.005_250)] leading-[1.9]">
              Git · Docker
              <br />
              Figma
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
