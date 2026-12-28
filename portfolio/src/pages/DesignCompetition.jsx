import { SiteNav } from "../components/v2/SiteNav";
import { SiteFooter } from "../components/v2/SiteFooter";
import { DesignAdderSection } from "../components/DesignAdderSection";


export const DesignCompetition = () => {

    return (
      <div className="min-h-screen bg-white text-ink overflow-x-hidden pt-14">
        {/* Navbar */}
        <SiteNav />
        {/* Main Content */}
        <main>
            <DesignAdderSection />
        </main>
        {/* Footer */}
        <SiteFooter />
    </div>
    );
};