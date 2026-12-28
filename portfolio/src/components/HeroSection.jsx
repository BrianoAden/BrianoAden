import {ArrowDown, FileText, Github, Linkedin} from "lucide-react";

export const HeroSection = () => {
    return (
    <section 
        id = "hero" 
        className = "relative min-h-screen flex flex-col items-center justify-center px-4"
        >
        <div className="container max-w-4xl mx-auto text-center z-10">
            <div className="space-y-6">
            <div className="flex justify-center items-center">
                <img src = "images/headshot.jpeg" alt = "Headshot"  className="w-50 h-50 md:w-75 md:h-75 rounded-full opacity-0 animate-fade-in-delay-1"/> 
                </div>
                <h1 className = "text-4xl md:text-6xl font-bold tracking-tight">
                    <span className = "opacity-0 animate-fade-in"> Hi, I'm</span>
                    <span className = "text-primary opacity-0 animate-fade-in-delay-1"> 
                    {" "}
                    Aden
                    </span>
                    <span className = "text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
                    Briano
                    </span>
                </h1>
                <p className = "text-md md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-4">

                    Silicon Design Engineer at AMD · M.S. ECE student at Georgia Tech

                </p>
                <div className = "pt-4 flex flex-wrap items-center justify-center gap-4 opacity-0 animate-fade-in-delay-4">
                    <a href = "#projects" className = "button">
                        View My Work
                    </a>
                    <a href = "/assets/BrianoAden_Resume.pdf" target = "_blank" rel = "noopener noreferrer" className = "px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 flex items-center gap-2">
                        <FileText size={18}/> Resume
                    </a>
                </div>
                <div className = "flex justify-center gap-5 opacity-0 animate-fade-in-delay-4">
                    <a href = "https://github.com/BrianoAden" target = "_blank" rel = "noopener noreferrer" aria-label = "GitHub" className = "text-foreground/70 hover:text-primary transition-colors duration-300">
                        <Github size={24}/>
                    </a>
                    <a href = "https://www.linkedin.com/in/aden-briano/" target = "_blank" rel = "noopener noreferrer" aria-label = "LinkedIn" className = "text-foreground/70 hover:text-primary transition-colors duration-300">
                        <Linkedin size={24}/>
                    </a>
                </div>
            </div>
        </div>
        <div className = "absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
            <span className = "text-sm text-muted-foreground mb-2"> Scroll </span>
            <ArrowDown className = "h-5 w-5 text-primary" />
        </div>
    </section>
    );
};