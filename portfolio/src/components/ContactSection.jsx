import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";

import {cn} from "@/lib/utils";

const CONTACT_EMAIL = "brianoeaden@gmail.com";

export const ContactSection = () => {
    const handleSubmit = (e) => {
        e.preventDefault()
        const form = new FormData(e.currentTarget)
        const name = form.get("name")
        const email = form.get("email")
        const message = form.get("message")
        const subject = `Portfolio message from ${name}`
        const body = `${message}\n\n${name}\n${email}`
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    }
    return (
        <section id="contact" className="py-0 px-4 relative bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center"> Get in<span className="text-primary"> Touch</span></h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
                If you're looking to discuss my projects, work on something together, or chat about anything you'd like, feel free to reach out!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <h3 className="text-2xl font-semibold mb-6">
                        Contact Information
                    </h3>
                    <div className="space-y-4 item-center justify-center">
                    <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <Mail className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex flex-start justify-center items-center">
                                <h4 className="font-medium"> Email:
                                <a href={`mailto:${CONTACT_EMAIL}`} className="text-muted-foreground hover:text-primary transition-colors">
                                    {" "}{CONTACT_EMAIL}
                                </a>
                                </h4>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="p-3 rounded-full bg-primary/10">
                                <MapPin className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <h4 className="font-medium"> Location:
                                <span className="text-muted-foreground">
                                    {" "} Austin, TX
                                </span>
                                </h4>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4> Connect With Me</h4>
                        <div className="flex space-x-4 justify-center">
                            <a href = "https://www.linkedin.com/in/aden-briano/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors">
                                <Linkedin /> 
                            </a>
                            <a href = "https://github.com/BrianoAden" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-primary transition-colors">
                                <Github /> 
                            </a>
                        </div>
                    </div>
                </div>

                <div className="bg-card p-8 rounded-lg shadow-xs">
                    <h3 className="text-2xl font-semibold mb-6"> Send a Message</h3>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2"> Your Name</label>
                            <input type = "text" id= "name" name="name" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                            placeholder="Jane Doe"/>
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2"> Your Email</label>
                            <input type = "email" id= "email" name="email" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                            placeholder="you@example.com"/>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-2"> Your Message</label>
                            <textarea id = "message" name="message" required className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none" rows={5}
                            placeholder="Hello, I'd like to talk about..."/>
                        </div>
                        <button type="submit" className={cn("button w-full flex items-center justify-center gap-2",
                                                            )}>
                        Send Message <Send size ={16}/>
                        </button>
                    </form>
                </div>
            </div>
            </div>
        </section>
    );
};