"use client";
import React from "react";
import SkillsCloud from "../canvas/SkillsCloud";
import { motion } from "framer-motion";

const About = () => {
    return (
        <section id="about" className="relative w-full min-h-screen z-10 bg-gradient-to-b from-black via-zinc-900 to-black py-20">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-white space-y-8"
                >
                    <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
                        About Me
                    </h2>
                    <div className="text-gray-300 text-lg md:text-xl leading-relaxed space-y-4">
                        <p>
                            I am <span className="text-cyan-400 font-bold">Anikesh Sharma</span>, a B.Tech CSE student passionate about building intelligent and scalable software solutions. My journey spans <span className="text-purple-400">Machine Learning</span>, <span className="text-orange-400">Salesforce Development</span>, <span className="text-green-400">MERN Stack</span>, <span className="text-teal-400">Siemens Teamcenter X (PLM)</span>, and <span className="text-blue-400">Competitive Programming</span>.
                        </p>
                        <p>
                            Whether it's developing AI-powered applications, building full-stack web platforms, creating scalable Salesforce solutions with Apex, Lightning Web Components (LWC), and Flows, or solving algorithmic challenges, I enjoy turning innovative ideas into impactful products.
                        </p>
                    </div>

                    <div className="border-l-4 border-cyan-500 pl-6 py-2 italic text-gray-400 text-xl">
                        "Engineer in progress — building, learning & evolving every day."
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors">
                            <h3 className="text-3xl font-bold text-cyan-400">1000+</h3>
                            <p className="text-sm text-gray-400">Coding Problems Solved</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
                            <h3 className="text-3xl font-bold text-purple-400">5+</h3>
                            <p className="text-sm text-gray-400">Projects Developed</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-green-500/50 transition-colors">
                            <h3 className="text-3xl font-bold text-green-400">15+</h3>
                            <p className="text-sm text-gray-400">Participated in Hackathons</p>
                        </div>
                    </div>
                </motion.div>

                {/* Right: 3D Skills Cloud */}
                <div className="w-full h-full min-h-[500px] flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-3xl rounded-full opacity-30" />
                    <SkillsCloud />
                </div>

            </div>
        </section>
    );
};

export default About;
