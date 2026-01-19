"use client";
import React, { useState, useEffect } from "react";
import GalaxyCanvas from "../canvas/Galaxy";
import TypewriterText from "../ui/TypewriterText";
import AudioIntro from "../ui/AudioIntro";

const Hero = () => {
    const [greeting, setGreeting] = useState("Hello");

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting("Good Morning");
        else if (hour < 18) setGreeting("Good Afternoon");
        else setGreeting("Good Evening");
    }, []);

    return (
        <section className="relative w-full h-screen mx-auto overflow-hidden bg-black">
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
                <div className="text-xl md:text-2xl text-gray-300 mt-2 h-8 flex items-center justify-center">
                    <TypewriterText text="B.Tech CSE | ML ▪ MERN ▪ AI ▪ CP" delay={3.5} className="text-white/80" />
                </div>
                <div className="mt-12 flex gap-6 pointer-events-auto">
                    <a
                        href="RESUME_DRIVE_LINK"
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
