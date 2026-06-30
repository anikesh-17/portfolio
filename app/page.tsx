import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Achievements from "@/components/sections/Achievements";
import CodingProfile from "@/components/sections/CodingProfile";
import Contact from "@/components/sections/Contact";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col bg-black overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
            <Navbar />
            <Hero />
            <About />
            <Projects />
            <Certifications />
            <Skills />
            <Achievements />
            <CodingProfile />
            <Contact />
        </main>
    );
}
