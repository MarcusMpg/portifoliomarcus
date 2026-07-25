"use client";

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "chamados feirão",
    description:
      "Sistema de gerenciamento de chamados a empresa feirões da construção, com dashboard analítico e visualizações interativas.",
    tags: ["React", "TypeScript", "Tailwind", "Node.js", "supabase"],
    githubUrl: "https://github.com/MarcusMpg/feirao-chamados",
    liveUrl: "#",
  },
  {
    id: 2,
    title: "Feirão Institucional",
    description: "site institucional da empresa Feirão da construção.",
    tags: ["Next.js", "React", "Tailwind"],
    githubUrl: "https://github.com/MarcusMpg/feiraoinstitucional",
    liveUrl: "https://feiraohomecenter.vercel.app",
  },
  {
    id: 3,
    title: "Casamento jair e Marcia",
    description:
      "site de casamento com endereço, galeria de fotos e formulário de confirmação de presença.",
    tags: ["React", "TypeScript", "Node.js", "emailjs"],
    githubUrl: "https://github.com/MarcusMpg/casamento-jair-marcia",
    liveUrl: "https://casamento-jair-marcia.vercel.app",
  },
  {
    id: 4,
    title: "Casamento Larissa e Rodrigo",
    description:
      "Site de casamento com informações sobre o evento, galeria de fotos e formulário de confirmação de presença, lista de presentes.",
    tags: ["TypeScript", "Tailwind", "React", "Node.js", "emailjs"],
    githubUrl: "https://github.com/MarcusMpg/Casamento-larissa-rodrigo",
    liveUrl: "https://www.larissaerodrigo.com",
  },
  {
    id: 5,
    title: "Portfólio",
    description:
      "Meu portfólio pessoal, com informações sobre mim, meus projetos e minhas habilidades.",
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
    githubUrl: "https://github.com/MarcusMpg/portifoliomarcus",
    liveUrl: "",
  }
];

function WorkCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="group relative rounded-2xl border border-[oklch(32%_0.015_250)] bg-[oklch(20%_0.012_250)] p-6 transition-all duration-300 hover:border-[oklch(65%_0.14_250)] hover:shadow-xl"
      style={{
        boxShadow:
          "0 10px 40px -10px oklch(8% 0.01 250 / 0.4), inset 0 1px 1px oklch(40% 0.02 250 / 0.2)",
      }}
    >
      {/* Index Label */}
      <div
        className="absolute -top-3 -left-3 w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
        style={{
          background: "oklch(65% 0.14 250)",
          color: "oklch(15% 0.02 250)",
        }}
      >
        {String(index).padStart(2, "0")}
      </div>

      {/* Content */}
      <h3
        className="text-xl font-bold mb-3 mt-2"
        style={{ color: "oklch(96% 0.005 250)" }}
      >
        {project.title}
      </h3>

      <p
        className="text-sm leading-relaxed mb-4"
        style={{ color: "oklch(72% 0.01 250)" }}
      >
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-3 py-1 rounded-full border"
            style={{
              borderColor: "oklch(38% 0.02 250)",
              color: "oklch(65% 0.14 250)",
              backgroundColor: "oklch(20% 0.012 250 / 0.6)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border transition-all duration-300 hover:translate-y-[-2px]"
          style={{
            borderColor: "oklch(32% 0.015 250)",
            color: "oklch(80% 0.005 250)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "oklch(65% 0.14 250 / 0.6)";
            el.style.color = "oklch(65% 0.14 250)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.borderColor = "oklch(32% 0.015 250)";
            el.style.color = "oklch(80% 0.005 250)";
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.5 0 12.3c0 5.43 3.44 10.03 8.21 11.66.6.11.82-.27.82-.6 0-.29-.01-1.06-.02-2.08-3.34.75-4.04-1.66-4.04-1.66-.55-1.43-1.34-1.82-1.34-1.82-1.09-.77.08-.75.08-.75 1.2.09 1.84 1.26 1.84 1.26 1.07 1.87 2.81 1.33 3.49 1.02.11-.79.42-1.33.76-1.64-2.67-.31-5.47-1.38-5.47-6.13 0-1.35.47-2.46 1.24-3.33-.12-.31-.54-1.57.12-3.27 0 0 1.01-.33 3.3 1.27a11.2 11.2 0 0 1 6 0c2.29-1.6 3.3-1.27 3.3-1.27.66 1.7.24 2.96.12 3.27.77.87 1.24 1.98 1.24 3.33 0 4.76-2.81 5.82-5.48 6.12.43.38.81 1.13.81 2.28 0 1.65-.01 2.98-.01 3.38 0 .33.22.72.83.6C20.56 22.32 24 17.72 24 12.3 24 5.5 18.63 0 12 0Z" />
          </svg>
          Code
        </a>
        <a
          href={project.liveUrl}
          className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg transition-all duration-300 hover:translate-y-[-2px]"
          style={{
            background: "oklch(65% 0.14 250)",
            color: "oklch(15% 0.02 250)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.boxShadow = "0 12px 24px -8px oklch(65% 0.14 250 / 0.5)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.boxShadow = "";
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          Acesse 
        </a>
      </div>
    </div>
  );
}

export default function Works() {
  return (
    <section
      id="works"
      className="relative z-10 max-w-full mountaineer-mx-auto px-[6vw] py-[80px] sm:py-[100px]"
    >
      <div className="mx-auto flex w-full flex-col gap-12 md:flex-row md:items-start md:justify-between">
        <div className="mb-8 md:mb-0 md:max-w-[420px]">
          <span
            className="text-sm font-mono"
            style={{ color: "oklch(65% 0.14 250)" }}
          >
            02 · projetos
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold font-sans mt-3"
            style={{ color: "oklch(96% 0.005 250)" }}
          >
            Works
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <WorkCard key={project.id} project={project} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
