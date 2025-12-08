"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface TypewriterProps {
    text: string;
    className?: string;
    delay?: number;
}

const TypewriterText: React.FC<TypewriterProps> = ({
    text,
    className = "",
    delay = 0,
}) => {
    const [displayedText, setDisplayedText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, 100); // Typing speed

            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text]);

    return (
        <motion.span
            className={className}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay, duration: 0.5 }}
        >
            {displayedText}
            <span className="animate-pulse">|</span>
        </motion.span>
    );
};

export default TypewriterText;
