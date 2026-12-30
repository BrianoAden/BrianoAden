import { BookOpen, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { links } from "../../data/content";
import { SectionTitle } from "./SectionTitle";

export const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = new FormData(e.currentTarget)
        const name = form.get("name")
        const subject = `Portfolio message from ${name}`
        const body = `${form.get("message")}\n\n${name}\n${form.get("email")}`
        window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }
    const field = "w-full border-b border-black/30 bg-transparent py-2 focus:outline-none focus:border-ink"
    return (
        <section id="contact" className="max-w-5xl mx-auto px-6 pt-24">
            <SectionTitle>Get in Touch</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12">
                <div className="space-y-4 text-black/70">
                    <a href={`mailto:${links.email}`} className="flex items-center gap-3 hover:text-ink"><Mail size={18} /> {links.email}</a>
                    <p className="flex items-center gap-3"><MapPin size={18} /> Austin, TX</p>
                    <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-ink"><Linkedin size={18} /> LinkedIn</a>
                    <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-ink"><Github size={18} /> GitHub</a>
                    <a href={links.notes} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-ink"><BookOpen size={18} /> Engineering Notes</a>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <input name="name" required placeholder="Name" className={field} />
                        <input name="email" type="email" required placeholder="Email" className={field} />
                    </div>
                    <textarea name="message" required rows={4} placeholder="Message" className={`${field} resize-none`} />
                    <button type="submit" className="px-8 py-2.5 bg-ink text-white text-sm hover:bg-black transition-colors">Send Message</button>
                </form>
            </div>
        </section>
    )
}
