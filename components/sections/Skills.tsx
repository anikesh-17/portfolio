"use client";
import React from "react";
import { motion } from "framer-motion";
import {
    Code2,
    Database,
    Layout,
    Cpu,
    Wrench,
    Terminal,
    Palette,
    Cloud
} from "lucide-react";

const skillCategories = [
    {
        title: "Languages",
        icon: Code2,
        skills: ["C++", "Python", "JAVA (Basics)", "JavaScript"],
        color: "text-blue-400",
        border: "border-blue-500/20",
        bg: "bg-blue-500/10"
    },
    {
        title: "Salesforce CRM",
        icon: Cloud,
        skills: [
            "Salesforce CRM",
            "Apex",
            "Lightning Web Components (LWC)",
            "SOQL",
            "Apex Triggers",
            "Salesforce Flow",
            "Lightning App Builder",
            "Salesforce CLI (SFDX)",
            "Batch Apex",
            "Queueable Apex",
            "Scheduled Apex",
            "Einstein Bots"
        ],
        color: "text-sky-400",
        border: "border-sky-500/20",
        bg: "bg-sky-500/10"
    },
    {
        title: "Siemens Teamcenter X",
        icon: Database,
        skills: [
            "Teamcenter X",
            "Product Lifecycle Management (PLM)",
            "Siemens Teamcenter"
        ],
        color: "text-teal-400",
        border: "border-teal-500/20",
        bg: "bg-teal-500/10"
    },
    {
        title: "Web Development",
        icon: Layout,
        skills: ["HTML", "CSS", "React.js", "Node.js", "Express.js", "Flask", "Bootstrap"],
        color: "text-cyan-400",
        border: "border-cyan-500/20",
        bg: "bg-cyan-500/10"
    },
    {
        title: "Database",
        icon: Database,
        skills: ["MySQL", "MongoDB"],
        color: "text-green-400",
        border: "border-green-500/20",
        bg: "bg-green-500/10"
    },
    {
        title: "Frameworks & Libraries",
        icon: Cpu,
        skills: ["Sklearn", "Numpy", "Pandas", "Pickle", "Matplotlib", "Seaborn"],
        color: "text-purple-400",
        border: "border-purple-500/20",
        bg: "bg-purple-500/10"
    },
    {
        title: "Developer & Design Tools",
        icon: Wrench,
        skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Collab", "Pycharm", "Tableau", "Photoshop", "Canva"],
        color: "text-orange-400",
        border: "border-orange-500/20",
        bg: "bg-orange-500/10"
    }
];

const Skills = () => {
    return (
        <section id="skills" className="relative w-full py-24 bg-zinc-950 border-t border-white/5 overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 flex items-center justify-center gap-3">
                        <Terminal className="text-cyan-500" /> Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Skills</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A comprehensive toolkit that empowers me to build scalable, efficient, and innovative solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className={`p-6 rounded-2xl border ${category.border} bg-zinc-900/50 backdrop-blur-sm hover:bg-zinc-800/50 transition-all duration-300 group`}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className={`w-12 h-12 rounded-lg ${category.bg} flex items-center justify-center ${category.color}`}>
                                    <category.icon size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                    {category.title}
                                </h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1.5 text-sm text-gray-300 bg-white/5 rounded-lg border border-white/5 hover:border-white/20 hover:text-white transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
