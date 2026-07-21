"use client";

export default function Contato() {
  return (
    <section
      id="contato"
      className="relative z-10 mx-auto max-w-[900px] px-[6vw] pb-[140px] pt-[40px] text-center"
    >
      <span className="font-mono text-[13px] text-[oklch(65%_0.14_250)]">
        04 · contato
      </span>
      <h2 className="mt-2.5 mb-5 font-sans text-[clamp(30px,4.5vw,46px)] font-bold text-[oklch(96%_0.005_250)] tracking-tight">
        Vamos construir algo?
      </h2>
      <p className="mx-auto mb-10 max-w-[520px] text-[16.5px] leading-[1.7] text-[oklch(72%_0.01_250)]">
        Estou disponível para novos projetos e oportunidades. Envie uma mensagem
        — respondo rápido.
      </p>

      <a
        href="mailto:marcus.mpg@hotmail.com"
        className="mb-11 inline-flex items-center gap-[10px] rounded-[10px] bg-[oklch(65%_0.14_250)] px-[32px] py-[16px] font-sans text-[17px] font-semibold text-[oklch(15%_0.02_250)] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_oklch(65%_0.14_250/0.55)]"
      >
        marcus.mpg@hotmail.com
      </a>

      <div className="flex justify-center gap-[18px]">
        <a
          href="https://github.com/MarcusMpg"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-[8px] rounded-[9px] border border-[oklch(32%_0.015_250)] px-[16px] py-[10px] font-mono text-[13.5px] text-[oklch(80%_0.005_250)] no-underline transition-all duration-200 hover:border-[oklch(65%_0.14_250)] hover:text-[oklch(65%_0.14_250)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.5 0 12.3c0 5.43 3.44 10.03 8.21 11.66.6.11.82-.27.82-.6 0-.29-.01-1.06-.02-2.08-3.34.75-4.04-1.66-4.04-1.66-.55-1.43-1.34-1.82-1.34-1.82-1.09-.77.08-.75.08-.75 1.2.09 1.84 1.26 1.84 1.26 1.07 1.87 2.81 1.33 3.49 1.02.11-.79.42-1.33.76-1.64-2.67-.31-5.47-1.38-5.47-6.13 0-1.35.47-2.46 1.24-3.33-.12-.31-.54-1.57.12-3.27 0 0 1.01-.33 3.3 1.27a11.2 11.2 0 0 1 6 0c2.29-1.6 3.3-1.27 3.3-1.27.66 1.7.24 2.96.12 3.27.77.87 1.24 1.98 1.24 3.33 0 4.76-2.81 5.82-5.48 6.12.43.38.81 1.13.81 2.28 0 1.65-.01 2.98-.01 3.38 0 .33.22.72.83.6C20.56 22.32 24 17.72 24 12.3 24 5.5 18.63 0 12 0Z" />
          </svg>
          GitHub
        </a>
        <a
          href="https://linkedin.com/in/marcusmatheuspereiragomes"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-[8px] rounded-[9px] border border-[oklch(32%_0.015_250)] px-[16px] py-[10px] font-mono text-[13.5px] text-[oklch(80%_0.005_250)] no-underline transition-all duration-200 hover:border-[oklch(65%_0.14_250)] hover:text-[oklch(65%_0.14_250)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
          </svg>
          LinkedIn
        </a>
        <a
          href="https://wa.me/5591983035427" // Substitua pelo seu número (com DDI e DDD)
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-[8px] rounded-[9px] border border-[oklch(32%_0.015_250)] px-[16px] py-[10px] font-mono text-[13.5px] text-[oklch(80%_0.005_250)] no-underline transition-all duration-200 hover:border-[oklch(65%_0.14_250)] hover:text-[oklch(65%_0.14_250)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.704 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          WhatsApp
        </a>
      </div>
    </section>
  );
}
