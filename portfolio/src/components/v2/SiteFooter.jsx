import { ArrowUp } from "lucide-react";

export const SiteFooter = () => (
    <footer className="border-t border-black/10 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between text-sm text-black/50">
            <p>&copy; {new Date().getFullYear()} Aden Briano</p>
            <a href="#top" aria-label="Back to top" className="p-2 rounded-full border border-black/20 hover:border-black/50 transition-colors">
                <ArrowUp size={16} />
            </a>
        </div>
    </footer>
)
