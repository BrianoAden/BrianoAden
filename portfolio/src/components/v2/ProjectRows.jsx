import { ChevronRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/content";

const isExternal = (url) => /^https?:\/\//.test(url)

const DetailsButton = ({ url }) => {
    const cls = "inline-flex items-center gap-1 px-5 py-2 bg-black/70 text-white text-sm hover:bg-black transition-colors"
    return isExternal(url)
        ? <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>See Details <ChevronRight size={16} /></a>
        : <Link to={url} className={cls}>See Details <ChevronRight size={16} /></Link>
}

const Visual = ({ project }) => project.image
    ? <img src={project.image} alt={project.title} className="w-full aspect-[4/3] object-cover" loading="lazy" />
    : (
        <div className="w-full aspect-[4/3] bg-[#f3f1ee] flex flex-col items-center justify-center text-center">
            <span className="font-display text-6xl text-ink">{project.metric.value}</span>
            <span className="mt-2 uppercase tracking-[0.2em] text-sm text-black/55">{project.metric.label}</span>
        </div>
    )

export const ProjectRows = () => (
    <div className="max-w-5xl mx-auto px-6 space-y-24 pt-20">
        {projects.map((p, i) => (
            <article key={p.title} className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div className={i % 2 ? "md:order-2" : ""}><Visual project={p} /></div>
                <div>
                    <h2 className="text-3xl font-light text-black/70">{p.title}</h2>
                    <p className="text-2xl text-accent font-light mt-1">{p.subtitle}</p>
                    <p className="mt-5 text-[16px] leading-relaxed text-black/70">{p.text}</p>
                    <div className="mt-6 flex items-center gap-4">
                        {p.details && <DetailsButton url={p.details} />}
                        {p.github && (
                            <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-black/60 hover:text-ink">
                                <Github size={18} /> GitHub
                            </a>
                        )}
                    </div>
                </div>
            </article>
        ))}
    </div>
)
