"use client";

import React, { useState, useEffect } from "react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [scrollY, setScrollY] = useState(0);
  // Efeito de digitação (Typewriter)
  useEffect(() => {
    const fullText =
      "Transformando café em interfaces eficientes e escaláveis.";
    let index = 0;

    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Efeito de Parallax suave no card de código
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const codeParallax = scrollY * 0.12; // Ajuste o fator para mais ou menos intensidade

  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex items-center px-[6vw] pt-[120px] pb-[60px] gap-12 lg:gap-[60px] flex-wrap"
    >
      {/* Lado Esquerdo: Textos e CTAs */}
      <div className="flex-1 basis-[480px] max-w-[640px]">
        {/* Status Tag */}
        <div className="font-mono text-sm text-[oklch(65%_0.14_250)] mb-[18px] flex items-center gap-2.5 selection:bg-cyan-500/30">
          <span className="w-2 height-2 rounded-full bg-[oklch(70%_0.16_150)] shadow-[0_0_12px_oklch(70%_0.16_150_/_0.8)] animate-pulse" />
          disponível para novos projetos
        </div>

        {/* Nome Principal */}
        <h1 className="m-0 mb-[18px] font-sans text-[clamp(40px,6vw,68px)] leading-[1.05] font-bold text-[oklch(97%_0.004_250)] tracking-tight">
          Marcus Matheus
        </h1>

        {/* Cargo */}
        <p className="m-0 mb-6 font-sans text-[clamp(20px,2.4vw,26px)] font-medium text-[oklch(75%_0.13_250)]">
          Desenvolvedor Full Stack focado em Front-end
        </p>

        {/* Efeito de Digitação */}
        <div className="font-mono text-base text-[oklch(72%_0.01_250)] min-h-[28px] mb-[38px] flex items-center">
          <span>{typedText}</span>
          <span className="inline-block w-[9px] h-[19px] bg-[oklch(65%_0.14_250)] ml-0.5 animate-[blink_1s_step-end_infinite] align-[-3px]" />
        </div>

        {/* Botões de Ação */}
        <div className="flex gap-4 flex-wrap">
          <a
            href="#works"
            className="font-sans font-semibold text-[15px] px-[26px] py-3.5 rounded-xl bg-[oklch(65%_0.14_250)] text-[oklch(15%_0.02_250)] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_oklch(65%_0.14_250_/_0.55)]"
          >
            Ver projetos
          </a>
          <a
            href="#contato"
            className="font-sans font-semibold text-[15px] px-[26px] py-3.5 rounded-xl bg-transparent border border-[oklch(38%_0.02_250)] text-[oklch(92%_0.005_250)] no-underline transition-all duration-200 hover:border-[oklch(65%_0.14_250)] hover:-translate-y-0.5"
          >
            Contato
          </a>
        </div>
      </div>

      {/* Lado Direito: Card de Código com Parallax */}
      <div
        className="flex-1 basis-[380px] max-w-[480px] transition-transform duration-75 ease-out"
        style={{ transform: `translateY(${codeParallax}px)` }}
      >
        <div className="rounded-2xl bg-[oklch(20%_0.012_250)] border border-[oklch(32%_0.015_250)] shadow-[0_30px_60px_-20px_oklch(8%_0.01_250_/_0.6)] overflow-hidden">
          {/* Header da Janela */}
          <div className="flex items-center gap-2 px-4 py-3.5 border-b border-[oklch(30%_0.012_250)] bg-[oklch(23%_0.012_250)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[oklch(65%_0.16_25)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[oklch(75%_0.14_90)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[oklch(70%_0.15_150)]" />
            <span className="ml-2.5 font-mono text-xs text-[oklch(60%_0.01_250)]">
              dev.ts
            </span>
          </div>

          {/* Código */}
          <pre className="m-0 p-[22px_20px] font-mono text-[13.5px] tyranny-leading-[1.75] text-[oklch(80%_0.01_250)] overflow-x-auto tab-size-2 select-all">
            <span className="text-[oklch(72%_0.14_300)]">const</span>{" "}
            <span className="text-[oklch(78%_0.1_200)]">dev</span> = &#123;
            {"\n"}
            {"  "}
            <span className="text-[oklch(78%_0.1_200)]">name</span>:{" "}
            <span className="text-[oklch(75%_0.14_140)]">'Marcus Matheus'</span>
            ,{"\n"}
            {"  "}
            <span className="text-[oklch(78%_0.1_200)]">focus</span>:{" "}
            <span className="text-[oklch(75%_0.14_140)]">'Front-end'</span>,
            {"\n"}
            {"  "}
            <span className="text-[oklch(78%_0.1_200)]">stack</span>: [
            <span className="text-[oklch(75%_0.14_140)]">'React'</span>,{" "}
            <span className="text-[oklch(75%_0.14_140)]">'TypeScript'</span>,
            {"\n"}
            {"    "}
            <span className="text-[oklch(75%_0.14_140)]">'Next.js'</span>,{" "}
            <span className="text-[oklch(75%_0.14_140)]">'Node.js'</span>],
            {"\n"}
            {"  "}
            <span className="text-[oklch(78%_0.1_200)]">loves</span>:{" "}
            <span className="text-[oklch(75%_0.14_140)]">
              'UI que reage bem'
            </span>
            ,{"\n"}
            &#125;;
          </pre>
        </div>
      </div>

      {/* Indicador de Scroll */}
      <a
        href="#sobre"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-[oklch(55%_0.01_250)] no-underline font-mono text-xs animate-[bounce_2s_infinite]"
      >
        scroll
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 4v16M5 13l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
