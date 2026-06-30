"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", href: "#hero", id: "hero" },
    { name: "About", href: "#about", id: "about" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Certifications", href: "#certifications", id: "certifications" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Achievements", href: "#achievements", id: "achievements" },
    { name: "Profiles", href: "#coding-profiles", id: "coding-profiles" },
    { name: "Contact", href: "#contact", id: "contact" },
];

const Navbar = () => {
    const [activeSection, setActiveSection] = useState("hero");
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // Track scroll to change background opacity
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Observer for active link scroll-tracking
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: "-40% 0px -50% 0px", // Adjust margins to capture the active section cleanly
            threshold: 0.1,
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        navLinks.forEach((link) => {
            const section = document.getElementById(link.id);
            if (section) observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 z-[100] shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                style={{ scaleX, transformOrigin: "left" }}
            />

            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                    scrolled
                        ? "bg-black/60 backdrop-blur-md border-b border-white/10 py-4"
                        : "bg-transparent py-6"
                }`}
            >
                <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                    {/* Logo/Name */}
                    <a
                        href="#hero"
                        onClick={(e) => scrollToSection(e, "#hero")}
                        className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-80 transition-opacity font-sans tracking-wide"
                    >
                        Anikesh Sharma
                    </a>

                    {/* Desktop Navigation Links */}
                    <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-1.5 backdrop-blur-sm">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className={`relative px-4 py-2 text-sm font-semibold transition-colors rounded-full ${
                                    activeSection === link.id
                                        ? "text-cyan-400 font-bold"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                {activeSection === link.id && (
                                    <motion.span
                                        layoutId="active-pill"
                                        className="absolute inset-0 bg-white/5 rounded-full border border-white/10"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                                <span className="relative z-10">{link.name}</span>
                            </a>
                        ))}
                    </nav>

                    {/* Mobile Navigation Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden text-white hover:text-cyan-400 p-2 transition-colors rounded-lg bg-white/5 border border-white/10"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-x-0 top-[72px] z-40 bg-zinc-950/95 backdrop-blur-lg border-b border-white/10 lg:hidden"
                    >
                        <nav className="flex flex-col p-6 space-y-4 max-w-7xl mx-auto">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className={`py-3 px-4 rounded-xl text-lg font-semibold transition-all border ${
                                        activeSection === link.id
                                            ? "text-cyan-400 border-cyan-500/20 bg-cyan-500/5 font-bold shadow-[0_0_15px_rgba(6,182,212,0.05)]"
                                            : "text-gray-400 hover:text-white border-transparent hover:bg-white/5"
                                    }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
