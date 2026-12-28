import { SiteNav } from "../components/v2/SiteNav";
import { SiteFooter } from "../components/v2/SiteFooter";
import { SnakeSection } from "../components/SnakeSection";


export const SnakeASIC = () => {

    return (
      <div className="min-h-screen bg-white text-ink overflow-x-hidden pt-14">
        {/* Navbar */}
        <SiteNav />
        {/* Main Content */}
        <main>
            <SnakeSection />
        </main>
        {/* Footer */}
        <SiteFooter />
    </div>
    );
};