import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/sections/About";
import { ContactSection } from "@/components/sections/Contact";
import { HeroSection } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/Projects";
import { SkillsSection } from "@/components/sections/Skills";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <div id="top" className="relative overflow-hidden pb-24">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-[#6d7cff]/20 blur-[160px]" />
        <div className="absolute left-16 top-1/3 h-72 w-72 rounded-full bg-[#63f2ff]/16 blur-[120px]" />
        <div className="absolute bottom-10 right-16 h-80 w-80 rounded-full bg-[#1f2b3d]/24 blur-[140px]" />
      </div>

      <header className="sticky top-4 z-20 mx-auto flex w-full max-w-6xl items-center justify-between rounded-full border border-white/10 bg-white/10 px-6 py-4 backdrop-blur-md">
        <a href="#top" className="text-sm font-semibold tracking-[0.18em] text-white/80">
          VEERU
        </a>
        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="https://calendly.com/veeru/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="glow-ring hidden items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-white/90 sm:flex"
        >
          Let’s talk
        </a>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-24 sm:px-10 lg:px-12">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <div className="mx-auto mt-10 w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        <Footer />
      </div>
    </div>
  );
}
