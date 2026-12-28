import { useEffect, useRef, useState } from "react";
import { Bot, Calculator, ChevronLeft, ChevronRight, Cpu, FlaskConical, GraduationCap, PenLine, Presentation, Satellite, School, Users } from "lucide-react";

const ICONS = { Bot, Calculator, Cpu, FlaskConical, GraduationCap, PenLine, Presentation, Satellite, School, Users }
import { education, experience } from "../../data/content";
import { SectionTitle } from "./SectionTitle";

const GAP = 40
const MIN_CARD = 280

// Horizontal timeline, oldest on the left. Cards are sized so a whole number fit the
// visible width, and it opens on the newest entries.
const HorizontalTimeline = ({ entries, renderBody }) => {
    const scroller = useRef(null)
    const [cardW, setCardW] = useState(MIN_CARD)
    const [perView, setPerView] = useState(1)

    useEffect(() => {
        const el = scroller.current
        if (!el) return
        const fit = () => {
            const w = el.clientWidth
            const n = Math.max(1, Math.min(entries.length, Math.floor((w + GAP) / (MIN_CARD + GAP))))
            setPerView(n)
            setCardW((w - (n - 1) * GAP) / n)
        }
        fit()
        const ro = new ResizeObserver(fit)
        ro.observe(el)
        return () => ro.disconnect()
    }, [entries.length])

    useEffect(() => {
        const el = scroller.current
        if (el) el.scrollLeft = el.scrollWidth
    }, [cardW])

    const scroll = (dir) => scroller.current?.scrollBy({ left: dir * (cardW + GAP), behavior: "smooth" })
    const arrow = "absolute z-10 p-1.5 rounded-full bg-white border border-black/20 text-black/60 hover:text-ink hover:border-black/50 transition-colors"
    const scrollable = entries.length > perView
    const hasPhotos = entries.some((e) => e.image)
    return (
        <div className="relative">
            {scrollable && <button onClick={() => scroll(-1)} aria-label="Earlier" className={`${arrow} -left-3 md:-left-10`} style={{ top: hasPhotos ? 220 : 8 }}><ChevronLeft size={18} /></button>}
            {scrollable && <button onClick={() => scroll(1)} aria-label="Later" className={`${arrow} -right-3 md:-right-10`} style={{ top: hasPhotos ? 220 : 8 }}><ChevronRight size={18} /></button>}
            <div ref={scroller} className="overflow-x-auto pb-4 [scrollbar-width:thin] snap-x snap-mandatory">
                <ol className="flex min-w-max" style={{ gap: GAP }}>
                    {entries.map((e, i) => {
                        const Icon = ICONS[e.icon] ?? GraduationCap
                        const last = i === entries.length - 1
                        return (
                            <li key={e.dates + e.title} className="shrink-0 snap-start" style={{ width: cardW }}>
                                {hasPhotos && (
                                    <div className="h-48 mb-5">
                                        {e.image && (
                                            <img src={e.image} alt={e.imageAlt ?? ""} loading="lazy"
                                                className="w-full h-full object-cover rounded-sm shadow-sm" style={{ objectPosition: e.imagePosition ?? "50% 50%" }} />
                                        )}
                                    </div>
                                )}
                                <div className="relative h-12 mb-4">
                                    <div className="absolute top-1/2 left-0 border-t border-black/40" style={{ width: last ? cardW : cardW + GAP }} />
                                    {e.logo ? (
                                        <span className={`absolute left-0 top-0 h-12 ${e.logoSquare ? "px-1.5" : "px-3"} rounded-md bg-white border border-black/15 shadow-sm flex items-center ring-4 ring-white`}>
                                            <img src={e.logo} alt={e.logoAlt ?? ""} className={`${e.logoSquare ? "h-10" : "h-7"} w-auto max-w-[150px] object-contain`} />
                                        </span>
                                    ) : (
                                        <span className="absolute left-0 top-1 w-10 h-10 rounded-full bg-ink text-white flex items-center justify-center ring-4 ring-white">
                                            <Icon size={18} strokeWidth={1.75} />
                                        </span>
                                    )}
                                </div>
                                <p className="text-[15px] text-black/60">{e.dates}</p>
                                <h3 className="mt-1 font-normal text-ink">{e.title}</h3>
                                <p className="italic text-black/55">{e.subtitle}</p>
                                <div className="mt-2 text-[15px] text-black/70">{renderBody(e)}</div>
                                {e.video && (
                                    <div className="mt-4">
                                        <div className="aspect-video w-full overflow-hidden rounded-sm shadow-sm bg-black">
                                            <iframe
                                                className="w-full h-full"
                                                src={`https://www.youtube-nocookie.com/embed/${e.video.id}`}
                                                title={e.video.title}
                                                loading="lazy"
                                                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>
                                        <a href={`https://www.youtube.com/watch?v=${e.video.id}`} target="_blank" rel="noopener noreferrer"
                                            className="mt-2 inline-block text-sm text-black/60 hover:text-ink underline underline-offset-2">
                                            {e.video.title}
                                        </a>
                                    </div>
                                )}
                            </li>
                        )
                    })}
                </ol>
            </div>
        </div>
    )
}

const Bullets = ({ items }) => items.length > 0 && (
    <ul className="list-disc pl-5 space-y-1">{items.map((b) => <li key={b}>{b}</li>)}</ul>
)

export const Timeline = () => (
    <section id="experience" className="max-w-6xl mx-auto px-8 md:px-14 pt-24 space-y-20">
        <div>
            <SectionTitle>Education</SectionTitle>
            <HorizontalTimeline
                entries={[...education].reverse().map((e) => ({ ...e, title: e.school, subtitle: e.degree }))}
                renderBody={(e) => e.details.map((d) => (
                    <div key={d.heading} className="mt-2">
                        <p className="text-ink/80">{d.heading}:</p>
                        <Bullets items={d.items} />
                    </div>
                ))}
            />
        </div>
        <div>
            <SectionTitle>Experience</SectionTitle>
            <HorizontalTimeline
                entries={[...experience].reverse().map((e) => ({ ...e, title: e.org, subtitle: e.role }))}
                renderBody={(e) => <Bullets items={e.bullets} />}
            />
        </div>
    </section>
)
