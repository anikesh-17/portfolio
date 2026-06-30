"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";
import { Github, ExternalLink } from "lucide-react";

const ProjectModal = ({ project, onClose }: { project: any; onClose: () => void }) => {
    if (!project) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-zinc-900 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl shadow-cyan-500/10"
            >
                <div className="relative h-64 w-full">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors backdrop-blur-md"
                    >
                        <ExternalLink size={20} className="rotate-45" />
                    </button>
                </div>

                <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 text-xs font-bold text-black bg-cyan-400 rounded-full">
                            {project.category}
                        </span>
                    </div>

                    <h3 className="text-3xl font-bold text-white mb-4">
                        {project.title}
                    </h3>

                    <div
                        className="text-gray-300 leading-relaxed mb-8 whitespace-pre-line"
                        dangerouslySetInnerHTML={{ __html: project.description }}
                    />

                    <div className="mb-8">
                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((t: string) => (
                                <span
                                    key={t}
                                    className="px-3 py-1 text-sm text-cyan-300 bg-cyan-900/20 rounded-lg border border-cyan-500/20"
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-4 pt-6 border-t border-white/10">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                        >
                            <Github size={20} /> View Source
                        </a>
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-cyan-500 text-black font-bold py-3 rounded-lg hover:bg-cyan-400 transition-colors flex items-center justify-center gap-2"
                        >
                            Live Demo <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

const ProjectCard = ({ project, index, onDetails }: { project: any; index: number; onDetails: (p: any) => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="group relative bg-zinc-900/50 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden hover:border-cyan-500/50 transition-all duration-300 shadow-lg hover:shadow-cyan-500/20 flex flex-col h-full"
        >
            <div className="relative h-48 overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                    <span className="px-3 py-1 text-xs font-bold text-black bg-cyan-400 rounded-full">
                        {project.category}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.title}
                </h3>
                <div
                    className="text-gray-400 text-sm mb-4 line-clamp-2 flex-grow"
                    dangerouslySetInnerHTML={{ __html: project.description }}
                />

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t: string) => (
                        <span
                            key={t}
                            className="px-2 py-1 text-xs text-gray-300 bg-white/5 rounded border border-white/10"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4 mt-auto">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                    >
                        <Github size={16} /> Code
                    </a>
                    <button
                        onClick={() => onDetails(project)}
                        className="flex items-center gap-2 text-sm text-white hover:text-gray-300"
                    >
                        Details <ExternalLink size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    const [filter, setFilter] = useState("All");
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const categories = ["All", "MERN", "Salesforce", "AI", "ML", "App", "NLP"];

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(p => 
            p.category.toLowerCase().includes(filter.toLowerCase()) || 
            p.tech.some(t => t.toLowerCase().includes(filter.toLowerCase()))
        );

    return (
        <section id="projects" className="relative w-full py-24 bg-black">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        <span className="text-cyan-400">Featured</span> Projects
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A showcase of my technical journey through code, data, and design.
                    </p>

                    {/* Filters */}
                    <div className="flex flex-wrap justify-center gap-4 mt-8">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                                    ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/50"
                                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <ProjectCard
                                key={project.title}
                                project={project}
                                index={index}
                                onDetails={setSelectedProject}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
