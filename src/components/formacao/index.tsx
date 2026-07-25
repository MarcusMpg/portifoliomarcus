"use client";

const education = [
  {
    period: "2019 — 2023",
    title: "Bacharelado em Engenharia da Computação",
    place: "centro universitário do estado do Pará (CESUPA)",
  },
];

export default function Formacao() {
  return (
    <section
      id="formacao"
      className="relative z-10 max-w-[1100px] mountaineer-mx-auto px-[6vw] py-[80px] sm:py-[100px]"
    >
      <div className="mx-auto flex w-full flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="md:max-w-[420px]">
          <span className="font-mono text-[13px] text-[oklch(65%_0.14_250)]">
            03 · formação
          </span>
          <h2 className="mt-2.5 mb-8 font-sans text-[clamp(30px,4vw,42px)] font-bold text-[oklch(96%_0.005_250)] tracking-tight">
            Formação
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {education.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 border-b border-[oklch(28%_0.012_250)] py-[22px] sm:flex-row sm:items-start sm:gap-[22px]"
            >
              <div className="min-w-[120px] flex-shrink-0 font-mono text-[13px] text-[oklch(65%_0.14_250)] pt-[2px]">
                {item.period}
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-[7px] h-[8px] w-[8px] flex-shrink-0 rounded-full bg-[oklch(65%_0.14_250)]" />
                <div>
                  <div className="font-sans text-[17px] font-semibold text-[oklch(95%_0.005_250)]">
                    {item.title}
                  </div>
                  <div className="mt-1 text-[14.5px] text-[oklch(70%_0.01_250)]">
                    {item.place}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
