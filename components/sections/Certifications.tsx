"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, Trophy, Disc, Flame, Shield, HandMetal } from "lucide-react";

const certs = [
    {
        title: "OCI Generative AI Professional",
        issuer: "Oracle",
        date: "2025",
        desc: "Expertise in LLMs, prompt engineering, and OCI AI services.",
        color: "from-red-500 to-orange-500",
    },
    {
        title: "OCI Data Science Professional",
        issuer: "Oracle",
        date: "2025",
        desc: "End-to-end machine learning lifecycle management on OCI.",
        color: "from-red-600 to-red-800",
    },
    {
        title: "IBM AI Fundamentals",
        issuer: "IBM",
        date: "2025",
        desc: "Core concepts of Artificial Intelligence and its business applications.",
        color: "from-blue-600 to-indigo-600",
    },
    {
        title: "Cisco C++ Essentials",
        issuer: "Cisco Networking Academy",
        date: "2023",
        desc: "Advanced programming concepts and memory management in C++.",
        color: "from-cyan-500 to-blue-500",
    },
];

const achievements = [
    { label: "Total Problems Solved", value: "1800+", icon: Trophy, color: "text-yellow-400" },
    { label: "CodeChef Streak", value: "700+ Days", icon: Flame, color: "text-orange-500" },
    { label: "GeeksForGeeks Streak", value: "300+ Days", icon: Shield, color: "text-teal-500" },
    { label: "LeetCode Streak", value: "300+ Days", icon: HandMetal, color: "text-indigo-500" },
    { label: "CodeChef Badge", value: "Diamond", icon: Disc, color: "text-purple-400" },
    { label: "GFG Challenge", value: "100% Completed", icon: Award, color: "text-green-400" },
];



const CertCard = ({ cert, index }: { cert: any; index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateX: 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            whileHover={{
                scale: 1.05,
                rotateX: 5,
                boxShadow: "0 0 30px rgba(6,182,212,0.3)"
            }}
            transition={{ delay: index * 0.1 }}
            className="relative group w-full p-1 rounded-2xl bg-gradient-to-br from-white/10 to-white/0 backdrop-blur-xl border border-white/10 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />

            <div className="p-6 h-full flex flex-col justify-between bg-black/60 rounded-xl relative z-10">
                <div>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${cert.color} flex items-center justify-center mb-4 text-white shadow-lg`}>
                        <Award size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                        {cert.title}
                    </h3>
                    <p className="text-sm text-cyan-200/80 mb-4">{cert.issuer}</p>
                    <p className="text-gray-400 text-sm">{cert.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center text-xs text-gray-500 font-mono">
                    <span>{cert.date}</span>
                    <span className="flex items-center gap-1 group-hover:text-cyan-400 cursor-pointer">
                        Verify <ExternalLink size={10} />
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

const Certifications = () => {
    return (
        <section className="relative w-full py-24 bg-zinc-950 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-center text-white mb-16"
                >
                    Certifications <span className="text-gray-600">&</span> <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Achievements</span>
                </motion.h2>

                {/* Major Achievements Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
                    {achievements.map((ach, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-zinc-800/50 transition-colors"
                        >
                            <ach.icon className={`w-8 h-8 ${ach.color} mb-2`} />
                            <h3 className="text-2xl font-bold text-white">{ach.value}</h3>
                            <p className="text-xs text-gray-400 uppercase tracking-wider">{ach.label}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
                    {certs.map((c, i) => (
                        <CertCard key={c.title} cert={c} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
