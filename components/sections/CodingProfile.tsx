"use client";
import React from "react";
import { motion } from "framer-motion";
import {
    Flame,
    Trophy,
    Code2,
    TrendingUp,
    ExternalLink,
    Braces,
    Target,
    Box,
    Globe,
    Github,
    Code
} from "lucide-react";

// Coding Platforms Data
const platforms = [
    {
        name: "CodeChef",
        icon: Trophy,
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
        border: "border-yellow-500/20",
        stats: "1000+ Problems",
        desc: "Competitive Programmer",
        url: "https://www.codechef.com/users/anikesh17"
    },
    {
        name: "LeetCode",
        icon: Code2,
        color: "text-orange-500",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20",
        stats: "300+ Problems",
        desc: "Learning day by day",
        url: "https://leetcode.com/u/anikesh17/"
    },
    {
        name: "GeeksforGeeks",
        icon: Braces,
        color: "text-green-500",
        bg: "bg-green-500/10",
        border: "border-green-500/20",
        stats: "300+ Problems",
        desc: "Institute Rank Under 25",
        url: "https://www.geeksforgeeks.org/user/anikesh17/"
    },
    {
        name: "Unstop",
        icon: Target,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
        stats: "Top 1000",
        desc: "Competitive Programmer",
        url: "https://unstop.com/u/anikesh17"
    },
    {
        name: "HackerRank",
        icon: Box,
        color: "text-green-400",
        bg: "bg-green-400/10",
        border: "border-green-400/20",
        stats: "5 Stars",
        desc: "Problem Solving",
        url: "https://www.hackerrank.com/profile/anikeshsharma17"
    },
    {
        name: "Coding Ninjas",
        icon: Globe,
        color: "text-cyan-500",
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/20",
        stats: "Champion",
        desc: "Competitive Programmer",
        url: "https://www.naukri.com/code360/profile/anikesh17"

    },
    {
        name: "Codolio",
        icon: TrendingUp,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        border: "border-purple-500/20",
        stats: "Profile",
        desc: "Portfolio Tracker",
        url: "https://codolio.com/profile/anikesh17"

    },
    {
        name: "GitHub",
        icon: Github,
        color: "text-white",
        bg: "bg-white/10",
        border: "border-white/20",
        stats: "100+ Commits",
        desc: "Open Source Contributor",
        url: "https://github.com/anikesh-17"
    }
];

const CodingProfile = () => {
    return (
        <section id="coding-profiles" className="relative w-full py-24 bg-zinc-950 border-t border-white/5 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-16 flex items-center justify-center gap-3"
                >
                    <Code className="text-cyan-500" /> Coding <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Profiles</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {platforms.map((platform, index) => (
                        <motion.a
                            key={platform.name}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className={`relative group p-6 rounded-2xl border ${platform.border} bg-zinc-900/50 backdrop-blur-xl overflow-hidden hover:bg-zinc-800/80 transition-all block`}
                        >
                            <div className={`absolute top-0 right-0 w-24 h-24 ${platform.bg} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`w-12 h-12 rounded-lg ${platform.bg} flex items-center justify-center ${platform.color}`}>
                                        <platform.icon size={24} />
                                    </div>
                                    <ExternalLink className="text-gray-500 group-hover:text-white transition-colors" size={16} />
                                </div>

                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                                    {platform.name}
                                </h3>
                                <p className={`text-sm font-semibold mb-2 ${platform.color}`}>
                                    {platform.stats}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {platform.desc}
                                </p>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CodingProfile;
