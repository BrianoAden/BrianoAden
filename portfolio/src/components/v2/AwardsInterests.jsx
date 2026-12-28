import { awards, interests } from "../../data/content";
import { SectionTitle } from "./SectionTitle";

export const AwardsInterests = () => (
    <section id="interests" className="max-w-5xl mx-auto px-6 pt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
            <div>
                <SectionTitle>Awards</SectionTitle>
                <div className="space-y-6">
                    {awards.map((a) => (
                        <div key={a.title}>
                            <h3 className="font-normal text-ink">{a.title}</h3>
                            <ul className="list-disc pl-5 text-black/70 mt-1">
                                {a.lines.map((l) => <li key={l}>{l}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <SectionTitle>Interests</SectionTitle>
                <ul className="grid grid-cols-2 gap-y-2 gap-x-8 text-black/70">
                    {interests.map((i) => <li key={i}>{i}</li>)}
                </ul>
            </div>
        </div>
    </section>
)
