import { Code, Handshake, Cpu} from "lucide-react"
import { Link } from "react-router-dom"

export const AboutSection = () => {
    return (
    <section id="about" className = "py-24 px-4 relative">
        {" "}
        <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                About <span className="text-primary"> Me</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">All About Me!</h3>

                    <p className="text-muted-foreground">
                    I'm a Silicon Design Engineer at AMD in Austin, TX, and I'm pursuing my M.S. in Electrical and Computer Engineering at Georgia Tech.
                    I earned my B.S. in Electrical and Computer Engineering from Rice University in May 2026, where I was a teaching assistant for VLSI Systems Design and Digital Logic Design.
                    Before AMD, I was a Systems Engineering Intern at General Dynamics Mission Systems, testing and debugging flight hardware. Please feel free to scroll through my projects and skills, and visit my GitHub + LinkedIn!
                    </p>

                    <p className="text-muted-foreground">
                        Outside of school and work, I love to travel! I also have a beautiful dog named Brady (who is also my GitHub profile picture). One of my goals in life is to spend my retirement playing Chess in Central Park in New York City. I enjoy speedcubing, reading comic books/manga, watching tv shows, and hanging out with my family and friends!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                        <a href="#contact" className="button">
                            {" "}
                            Get In Touch
                        </a>

                        <Link to="./resume" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">
                            {" "}
                            Resume
                        </Link>
                    </div>
                </div>
                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> FPGA Programming</h4>
                                    <p className="text-muted-foreground">My Digital Logic class opened my eyes to the wonders of FPGA programming. Verilog is a language that I enjoy very much, and the versatility and use cases of FPGAs are enticing to me!</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Cpu className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> ASIC Design</h4>
                                    <p className="text-muted-foreground">Designing a Snake ASIC in my VLSI class taught me the full chip design flow, from RTL to layout. Now I do silicon design professionally at AMD, and I've helped 90+ students learn the same flow as a VLSI teaching assistant!</p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                        <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Handshake className="h-6 w-6 text-primary"/>
                                </div>
                                <div className="text-left">
                                    <h4 className="font-semibold text-lg"> Leadership</h4>
                                    <p className="text-muted-foreground">As Hardware Systems Architect for the Rice Robotics Rover, I guided the power distribution, controls, and RF systems on our journey to compete in the University Rover Challenge. As a teaching assistant, I mentored 190+ students across Digital Logic Design and VLSI Systems Design!</p>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
        </div>
    </section>
    );
};