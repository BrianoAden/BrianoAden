import { SiteNav } from "../components/v2/SiteNav";
import { SiteFooter } from "../components/v2/SiteFooter";
import { ResumeSection } from "../components/ResumeSection";


export const Resume = () => {

    return (
      <div className="min-h-screen bg-white text-ink overflow-x-hidden pt-14">
        {/* Navbar */}
        <SiteNav />
        {/* Main Content */}
        <main>
            <ResumeSection />
        </main>
        {/* Footer */}
        <SiteFooter />
    </div>
    );
};