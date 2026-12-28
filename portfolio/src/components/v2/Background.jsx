import { SectionTitle } from "./SectionTitle";

export const Background = () => (
    <section id="about" className="max-w-4xl mx-auto px-6 pt-20">
        <SectionTitle>My Background</SectionTitle>
        <div className="space-y-5 text-[17px] leading-relaxed text-black/75">
            <p>
                I'm a <strong className="font-medium text-ink">Silicon Design Engineer at AMD</strong> in Austin, TX, returning full time in January 2027 after
                a co-op, and I'm pursuing my
                {" "}<strong className="font-medium text-ink">M.S. in Electrical and Computer Engineering at Georgia Tech</strong>. I earned my
                {" "}<strong className="font-medium text-ink">B.S. in Electrical and Computer Engineering from Rice University</strong> in May 2026.
            </p>
            <div className="w-10 border-t border-black/40 mx-auto" />
            <p>
                At Rice, I took chips from RTL all the way to layout, starting with a Snake game ASIC in VLSI Systems Design, and went on to work on
                processor microarchitecture, FPGA acceleration, and analog circuit design. I was a
                {" "}<strong className="font-medium text-ink">teaching assistant for VLSI Systems Design and Digital Logic Design</strong>, mentoring
                190+ students, and the <strong className="font-medium text-ink">Hardware Systems Architect for the Rice Robotics Rover</strong>.
            </p>
            <p>
                Before joining AMD, I was a <strong className="font-medium text-ink">Systems Engineering Intern at General Dynamics Mission Systems</strong>,
                testing and debugging flight hardware.
            </p>
            <p>
                Outside of school and work, I love to travel! I also have a beautiful dog named Brady (who is also my GitHub profile picture). One of my
                goals in life is to spend my retirement playing chess in Central Park in New York City.
            </p>
        </div>
    </section>
)
