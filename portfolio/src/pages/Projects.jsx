import { SiteNav } from "../components/v2/SiteNav";
import { ProjectRows } from "../components/v2/ProjectRows";
import { SiteFooter } from "../components/v2/SiteFooter";

export const Projects = () => (
    <div id="top" className="min-h-screen bg-white text-ink text-left">
        <SiteNav />
        <header className="relative pt-14">
            <div className="h-72 md:h-80 overflow-hidden bg-black">
                <img src="/projects/Kogge_Stone.png" alt="" className="w-full h-full object-cover grayscale opacity-60" />
            </div>
            <div className="relative -mt-40 max-w-2xl mx-auto bg-white px-8 md:px-16 py-10 text-center shadow-sm">
                <h1 className="font-display font-bold text-4xl md:text-5xl">Engineering Projects</h1>
                <p className="mt-5 text-black/65 leading-relaxed">
                    Here are the hardware and software projects I've completed or am working on, from ASIC and analog circuit design to
                    computer architecture, FPGA acceleration, and embedded systems.
                </p>
            </div>
        </header>
        <main><ProjectRows /></main>
        <SiteFooter />
    </div>
)
