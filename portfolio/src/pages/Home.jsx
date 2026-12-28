import { SiteNav } from "../components/v2/SiteNav";
import { Hero } from "../components/v2/Hero";
import { Background } from "../components/v2/Background";
import { Timeline } from "../components/v2/Timeline";
import { Skills } from "../components/v2/Skills";
import { AwardsInterests } from "../components/v2/AwardsInterests";
import { Contact } from "../components/v2/Contact";
import { SiteFooter } from "../components/v2/SiteFooter";

export const Home = () => (
    <div className="min-h-screen bg-white text-ink text-left">
        <SiteNav />
        <main>
            <Hero />
            <Background />
            <Timeline />
            <Skills />
            <AwardsInterests />
            <Contact />
        </main>
        <SiteFooter />
    </div>
)
