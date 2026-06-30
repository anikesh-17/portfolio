"use client";
import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";

const socialLinks = [
    {
        name: "GitHub",
        icon: Github,
        link: "https://github.com/anikesh-17", // Placeholder
        color: "hover:bg-zinc-800",
        textColor: "group-hover:text-white",
    },
    {
        name: "LinkedIn",
        icon: Linkedin,
        link: "https://www.linkedin.com/in/anikesh17/", // Placeholder
        color: "hover:bg-blue-700",
        textColor: "group-hover:text-white",
    },
    {
        name: "Email",
        icon: Mail,
        link: "mailto:anikeshsharma17@gmail.com", // Placeholder
        color: "hover:bg-red-600",
        textColor: "group-hover:text-white",
    },
];

const Contact = () => {
    return (
        <section id="contact" className="relative w-full py-24 bg-black border-t border-white/5">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-white mb-8"
                >
                    Let's <span className="text-cyan-400">Connect</span>
                </motion.h2>
                <p className="text-gray-400 mb-12 text-lg">
                    Open to new opportunities and collaborations. Feel free to reach out!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {socialLinks.map((social, idx) => (
                        <motion.a
                            key={social.name}
                            href={social.link}
                            target={social.link.startsWith("mailto") ? undefined : "_blank"}
                            rel={social.link.startsWith("mailto") ? undefined : "noopener noreferrer"}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`group bg-zinc-900/50 p-8 rounded-2xl border border-white/10 flex flex-col items-center gap-4 transition-all duration-300 ${social.color}`}
                        >
                            <social.icon className={`w-10 h-10 text-gray-400 transition-colors ${social.textColor}`} />
                            <span className={`text-gray-300 font-bold transition-colors ${social.textColor}`}>
                                {social.name}
                            </span>
                        </motion.a>
                    ))}
                </div>

                <div className="mt-16">
                    <p className="text-zinc-600 text-sm">
                        {/* Built with &#x2661; by Anikesh Sharma. */}
                        Fueled by vibe coding &#x2661;<br />
                        Designed, developed & deployed by Anikesh Sharma
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
