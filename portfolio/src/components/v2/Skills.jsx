import { skills } from "../../data/content";
import { SectionTitle } from "./SectionTitle";

export const Skills = () => (
    <section id="skills" className="max-w-7xl mx-auto px-6 pt-24">
        <SectionTitle>Skillset</SectionTitle>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {skills.map((group) => (
                <div key={group.group} className="border-t-2 border-ink pt-4">
                    <h3 className="uppercase tracking-wide text-[14px] text-ink font-normal min-h-[2.75rem]">{group.group}</h3>
                    <div className="flex justify-between text-[11px] uppercase tracking-wider text-black/45 border-b border-black/15 pb-1 mb-4">
                        <span>Intro</span><span>Proficient</span><span>Expert</span>
                    </div>
                    <ul className="space-y-4">
                        {group.items.map(([name, level]) => (
                            <li key={name}>
                                <p className="text-[14px] text-black/70 mb-1.5">{name}</p>
                                <div className="h-[3px] bg-black/10 rounded">
                                    <div className="h-full bg-black/55 rounded" style={{ width: `${level}%` }} />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </section>
)
