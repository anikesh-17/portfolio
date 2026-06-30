"use client";
import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy, Disc, Flame, Shield, HandMetal, Sparkles, Compass } from "lucide-react";

const achievements = [
    { 
        label: "Trailhead", 
        value: "Expeditioner", 
        icon: Compass, 
        color: "text-sky-400", 
        bg: "bg-sky-500/10",
        border: "border-sky-500/20",
        description: "Achieved the Expeditioner rank on Trailhead by earning badges and completing Salesforce learning modules."
    },
    { 
        label: "Total Problems Solved", 
        value: "1000+", 
        icon: Trophy, 
        color: "text-yellow-400", 
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20",
        description: "Across platforms like LeetCode, CodeChef, and GeeksforGeeks."
    },
    { 
        label: "CodeChef Streak", 
        value: "900+ Days", 
        icon: Flame, 
        color: "text-orange-500", 
        bg: "bg-orange-500/10",
        border: "border-orange-500/20",
        description: "Consistent daily coding commitment on competitive programming."
    },
    { 
        label: "GeeksForGeeks Streak", 
        value: "500+ Days", 
        icon: Shield, 
        color: "text-teal-500", 
        bg: "bg-teal-500/10",
        border: "border-teal-500/20",
        description: "Daily streak maintaining active platform participation."
    },
    { 
        label: "LeetCode Streak", 
        value: "500+ Days", 
        icon: HandMetal, 
        color: "text-indigo-500", 
        bg: "bg-indigo-500/10",
        border: "border-indigo-500/20",
        description: "Continuous problem-solving consistency on algorithmic challenges."
    },
    { 
        label: "CodeChef Badge", 
        value: "Diamond", 
        icon: Disc, 
        color: "text-purple-400", 
        bg: "bg-purple-500/10",
        border: "border-purple-500/20",
        description: "Earned diamond badge representing high-tier contest standing."
    },
    { 
        label: "GFG 160 Days Challenge", 
        value: "100% Completed", 
        icon: Award, 
        color: "text-green-400", 
        bg: "bg-green-500/10",
        border: "border-green-500/20",
        description: "Perfect completion record on platform challenge events."
    },
    
];

const Achievements = () => {
    return (
        <section id="achievements" className="relative w-full py-24 bg-black overflow-hidden border-t border-white/5">
            {/* Background Grid Accent */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
            
            {/* Radial Glows */}
            <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-yellow-500/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />
            <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                        <Sparkles className="text-yellow-500 animate-pulse" /> Achievements <span className="text-gray-600">&</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Milestones</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Milestones achieved through consistent problem-solving, coding streaks, and contest participation.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {achievements.map((ach, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            whileHover={{ y: -8 }}
                            className={`p-6 rounded-2xl border ${ach.border} bg-zinc-900/40 backdrop-blur-md hover:bg-zinc-800/40 hover:border-cyan-500/30 transition-all duration-300 group shadow-lg hover:shadow-cyan-500/5`}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`w-12 h-12 rounded-xl ${ach.bg} flex items-center justify-center ${ach.color} transition-transform duration-500 group-hover:scale-110`}>
                                    <ach.icon size={24} className="group-hover:rotate-12 transition-transform" />
                                </div>
                                <div>
                                    <h4 className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
                                        {ach.label}
                                    </h4>
                                    <h3 className="text-2xl font-black text-white group-hover:text-cyan-400 transition-colors">
                                        {ach.value}
                                    </h3>
                                </div>
                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {ach.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
