import { Manrope, JetBrains_Mono, Space_Grotesk } from "next/font/google";

import "./globals.css";

import Background from "../components/background";
import Contato from "../components/contato";
import Formacao from "../components/formacao";
import { Navbar } from "../components/header";
import Hero from "../components/hero";
import About from "../components/sobre";
import Works from "../components/works";
import Footer from "../components/footer";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${jetBrainsMono.variable} ${spaceGrotesk.variable} antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Background>
          <Navbar active="sobre" />
          <Hero />
          <About />
          <Works />
          <Formacao />
          <Contato />
          <Footer />
          {children}
        </Background>
      </body>
    </html>
  );
}
