import { SiteNav } from "../components/v2/SiteNav";
import { SiteFooter } from "../components/v2/SiteFooter";
import { OTASection } from "../components/OTASection";


export const OTADesign = () => {

    return (
      <div className="min-h-screen bg-white text-ink overflow-x-hidden pt-14">
        {/* Navbar */}
        <SiteNav />
        {/* Main Content */}
        <main>
            <OTASection />
        </main>
        {/* Footer */}
        <SiteFooter />
    </div>
    );
};
