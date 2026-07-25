"use client";

import React, { useState } from "react";

interface NavbarProps {
  active: "sobre" | "works" | "formacao" | "contato" | string;
}

export const Navbar: React.FC<NavbarProps> = ({ active }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#sobre", id: "sobre", label: "sobre" },
    { href: "#works", id: "works", label: "projetos" },
    { href: "#formacao", id: "formacao", label: "formação" },
    { href: "#contato", id: "contato", label: "contato" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-[oklch(30%_0.015_250_/_0.6)] bg-[oklch(15%_0.012_250_/_0.72)] px-[6vw] py-[18px] backdrop-blur-[14px] relative">
      <a
        href="#hero"
        className="flex items-center gap-[6px] font-mono text-[15px] font-semibold text-[oklch(95%_0.005_250)] no-underline"
      >
        <span className="text-[oklch(65%_0.14_250)]">~/</span>marcus
      </a>

      <div className="hidden min-[1050px]:flex items-center gap-8">
        {navLinks.map((link) => {
          const isActive = active === link.id;

          return (
            <a
              key={link.id}
              href={link.href}
              className={`font-mono text-[13px] no-underline transition-colors duration-250 ease-in-out hover:text-[oklch(95%_0.005_250)] ${
                isActive
                  ? "text-[oklch(95%_0.005_250)]"
                  : "text-[oklch(60%_0.01_250)]"
              }`}
            >
              {link.label}
            </a>
          );
        })}

        <a
          href="https://github.com/MarcusMpg"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center rounded-lg border border-[oklch(32%_0.015_250)] p-[7px] text-[oklch(85%_0.005_250)] transition-colors duration-200 hover:border-[oklch(65%_0.14_250_/_0.6)] hover:text-[oklch(65%_0.14_250)]"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.5 0 12.3c0 5.43 3.44 10.03 8.21 11.66.6.11.82-.27.82-.6 0-.29-.01-1.06-.02-2.08-3.34.75-4.04-1.66-4.04-1.66-.55-1.43-1.34-1.82-1.34-1.82-1.09-.77.08-.75.08-.75 1.2.09 1.84 1.26 1.84 1.26 1.07 1.87 2.81 1.33 3.49 1.02.11-.79.42-1.33.76-1.64-2.67-.31-5.47-1.38-5.47-6.13 0-1.35.47-2.46 1.24-3.33-.12-.31-.54-1.57.12-3.27 0 0 1.01-.33 3.3 1.27a11.2 11.2 0 0 1 6 0c2.29-1.6 3.3-1.27 3.3-1.27.66 1.7.24 2.96.12 3.27.77.87 1.24 1.98 1.24 3.33 0 4.76-2.81 5.82-5.48 6.12.43.38.81 1.13.81 2.28 0 1.65-.01 2.98-.01 3.38 0 .33.22.72.83.6C20.56 22.32 24 17.72 24 12.3 24 5.5 18.63 0 12 0Z" />
          </svg>
        </a>
      </div>

      <div className="ml-auto flex items-center gap-2 min-[1050px]:hidden">
        

        <button
          type="button"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex items-center justify-center rounded-lg border border-[oklch(32%_0.015_250)] p-[7px] text-[oklch(85%_0.005_250)] transition-colors duration-200 hover:border-[oklch(65%_0.14_250_/_0.6)] hover:text-[oklch(65%_0.14_250)]"
        >
          <div className="flex flex-col gap-[4px]">
            <span
              className={`block h-[2px] w-[18px] rounded-full bg-current transition-all duration-200 ${
                isMenuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-[18px] rounded-full bg-current transition-all duration-200 ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[2px] w-[18px] rounded-full bg-current transition-all duration-200 ${
                isMenuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
        <a
          href="https://github.com/MarcusMpg"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center rounded-lg border border-[oklch(32%_0.015_250)] p-[7px] text-[oklch(85%_0.005_250)] transition-colors duration-200 hover:border-[oklch(65%_0.14_250_/_0.6)] hover:text-[oklch(65%_0.14_250)]"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.5 0 12.3c0 5.43 3.44 10.03 8.21 11.66.6.11.82-.27.82-.6 0-.29-.01-1.06-.02-2.08-3.34.75-4.04-1.66-4.04-1.66-.55-1.43-1.34-1.82-1.34-1.82-1.09-.77.08-.75.08-.75 1.2.09 1.84 1.26 1.84 1.26 1.07 1.87 2.81 1.33 3.49 1.02.11-.79.42-1.33.76-1.64-2.67-.31-5.47-1.38-5.47-6.13 0-1.35.47-2.46 1.24-3.33-.12-.31-.54-1.57.12-3.27 0 0 1.01-.33 3.3 1.27a11.2 11.2 0 0 1 6 0c2.29-1.6 3.3-1.27 3.3-1.27.66 1.7.24 2.96.12 3.27.77.87 1.24 1.98 1.24 3.33 0 4.76-2.81 5.82-5.48 6.12.43.38.81 1.13.81 2.28 0 1.65-.01 2.98-.01 3.38 0 .33.22.72.83.6C20.56 22.32 24 17.72 24 12.3 24 5.5 18.63 0 12 0Z" />
          </svg>
        </a>
      </div>

      <div
        className={`min-[1050px]:hidden absolute left-0 right-0 top-full mt-2 px-[6vw] py-4 transition-all duration-300 ${
          isMenuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col items-end gap-4 rounded-2xl border border-[oklch(30%_0.015_250_/_0.6)] bg-[oklch(15%_0.012_250_/_0.9)] px-5 py-5 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-[16px]">
          {navLinks.map((link) => {
            const isActive = active === link.id;

            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`font-mono text-[14px] text-right no-underline transition-colors duration-200 ${
                  isActive
                    ? "text-[oklch(95%_0.005_250)]"
                    : "text-[oklch(70%_0.01_250)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
