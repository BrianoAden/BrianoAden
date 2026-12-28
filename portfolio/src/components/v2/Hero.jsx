import { Github, Linkedin } from "lucide-react";
import { affiliations, links } from "../../data/content";

export const Hero = () => (
    <section id="top" className="pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_1fr]">
            <div className="relative min-h-[460px] lg:min-h-[560px] overflow-hidden bg-black">
                <img src="/projects/integrated_core.png" alt="Layout of my Snake Game ASIC" className="absolute inset-0 w-full h-full object-cover scale-[1.12] saturate-150 contrast-125 brightness-110" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.45)_45%,rgba(0,0,0,0.05)_100%)]" />
                <div className="relative h-full flex flex-col items-center justify-center text-center px-6 py-24 text-white">
                    <h1 className="font-display font-bold text-6xl md:text-8xl tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">Aden Briano</h1>
                    <p className="mt-4 text-lg md:text-xl font-light text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">Welcome to my Website!</p>
                    <p className="mt-2 text-sm md:text-base font-light text-white/80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                        Silicon Design Engineer | ASIC & Computer Architecture | Georgia Tech M.S. ECE
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <a href="/projects" className="px-6 py-2.5 bg-white text-ink text-sm font-normal hover:bg-white/85 transition-colors">Engineering Projects</a>
                        <a href={links.resume} target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 border border-white/70 text-sm font-normal hover:bg-white/10 transition-colors">View My Resume</a>
                    </div>
                </div>
            </div>
            <div className="relative overflow-hidden bg-black text-white flex flex-col items-center justify-center gap-5 py-12 px-6">
                <img aria-hidden src="/projects/integrated_core.png" alt="" className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-125 blur-xl saturate-150 opacity-70" />
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-black/45" />
                <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/40 to-transparent" />
                <img src="/images/profile.jpg" alt="Aden Briano" className="relative w-56 h-56 lg:w-64 lg:h-64 rounded-full object-cover border-4 border-white/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)]" />
                <div className="relative flex gap-8 mt-2 text-white/90">
                    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-xl hover:text-white transition-colors"><Linkedin size={26} /> LinkedIn</a>
                    <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-xl hover:text-white transition-colors"><Github size={26} /> GitHub</a>
                </div>
            </div>
        </div>
        <div className="border-b border-black/10">
            <div className="max-w-6xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-x-16 gap-y-5">
                {affiliations.map((a) => <img key={a.name} src={a.logo} alt={a.name} title={a.name} className={`${a.height} w-auto object-contain`} />)}
            </div>
        </div>
    </section>
)
