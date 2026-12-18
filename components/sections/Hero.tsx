"use client";
import React, { useState, useEffect } from "react";
import GalaxyCanvas from "../canvas/Galaxy";
import TypewriterText from "../ui/TypewriterText";
import AudioIntro from "../ui/AudioIntro";
import { motion, AnimatePresence } from "framer-motion";

const specializations = [
    { text: "Salesforce CRM", color: "from-sky-400 to-blue-500" },
    { text: "Teamcenter X", color: "from-teal-400 to-emerald-600" },
    { text: "Machine Learning", color: "from-purple-400 to-pink-500" },
    { text: "MERN Stack", color: "from-green-400 to-emerald-500" },
    { text: "AI Solutions", color: "from-cyan-400 to-blue-500" },
    { text: "Competitive Programming", color: "from-yellow-400 to-orange-500" }
];

const Hero = () => {
    const [greeting, setGreeting] = useState("Hello");
    const [specIndex, setSpecIndex] = useState(0);

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setSpecIndex((prev) => (prev + 1) % specializations.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="hero" className="relative w-full h-screen mx-auto overflow-hidden bg-black">
            <AudioIntro />
            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <GalaxyCanvas />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 pointer-events-none">
                <div className="mb-4 text-cyan-400/80 font-mono text-sm md:text-base tracking-widest uppercase">
                    <TypewriterText text={`${greeting}, I'm`} delay={0.2} />
                </div>
                <h1 className="text-5xl md:text-8xl font-bold mb-6 glitch-text mix-blend-screen" data-text="Anikesh Sharma">
                    <TypewriterText text="Anikesh Sharma" delay={1.5} />
                </h1>
                <div className="text-xl md:text-2xl text-gray-300 mt-2 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 h-16 sm:h-8">
                    <span>B.Tech CSE Student</span>
                    <span className="hidden sm:inline text-gray-600">|</span>
                    <div className="flex items-center gap-2">
                        <span className="text-gray-400">Specializing in</span>
                        <div className="relative inline-block h-8 min-w-[220px] sm:min-w-[270px] text-center sm:text-left">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={specIndex}
                                    initial={{ y: 15, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -15, opacity: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className={`absolute left-0 right-0 sm:right-auto font-bold bg-clip-text text-transparent bg-gradient-to-r ${specializations[specIndex].color}`}
                                >
                                    {specializations[specIndex].text}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
                <div className="mt-12 flex gap-6 pointer-events-auto">
                    <a
                        href="https://drive.google.com/file/d/1hpKjnNRLJrnFuaPPopNilgH4bvGaNFcH/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 rounded-md bg-cyan-600/20 border border-cyan-500/50 hover:bg-cyan-500/40 transition-all text-cyan-100 font-mono text-sm tracking-wider backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                        DOWNLOAD RESUME
                    </a>
                    <button
                        onClick={() => {
                            document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-8 py-3 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white font-mono text-sm tracking-wider backdrop-blur-sm">
                        VIEW PROJECTS
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
