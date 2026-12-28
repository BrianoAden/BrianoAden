import { useState } from "react";
import { Menu, X } from "lucide-react";

const items = [
    { name: "Home", href: "/" },
    { name: "Engineering Projects", href: "/projects" },
    { name: "Education & Experience", href: "/#experience" },
    { name: "Technical Skills", href: "/#skills" },
    { name: "Awards & Interests", href: "/#interests" },
    { name: "Contact", href: "/#contact" },
]

export const SiteNav = () => {
    const [open, setOpen] = useState(false)
    return (
        <nav className="fixed top-0 inset-x-0 z-50 bg-nav text-white">
            <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between md:justify-center">
                <a href="/" className="md:hidden font-display text-lg">Aden Briano</a>
                <div className="hidden md:flex gap-8 text-[15px] font-normal">
                    {items.map((item) => (
                        <a key={item.name} href={item.href} className="hover:text-white/60 transition-colors">{item.name}</a>
                    ))}
                </div>
                <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"}>
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>
            {open && (
                <div className="md:hidden bg-nav border-t border-white/10 px-6 py-4 flex flex-col gap-4">
                    {items.map((item) => (
                        <a key={item.name} href={item.href} onClick={() => setOpen(false)}>{item.name}</a>
                    ))}
                </div>
            )}
        </nav>
    )
}
