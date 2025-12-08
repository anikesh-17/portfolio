"use client";
import React, { useState, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

const AudioIntro = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);

    const speakIntro = () => {
        if (!window.speechSynthesis) return;

        if (isPlaying) {
            window.speechSynthesis.cancel();
            setIsPlaying(false);
            return;
        }

        const greeting = getGreeting();
        const text = `${greeting}, I am Anikesh Sharma. A Full Stack Developer and AI enthusiast. Welcome to my digital universe.`;

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 0.8;

        // Try to select a robotic or futuristic voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(
            (voice) =>
                voice.name.includes("Google US English") ||
                voice.name.includes("Microsoft David") ||
                voice.name.includes("Samantha")
        );
        if (preferredVoice) utterance.voice = preferredVoice;

        utterance.onend = () => setIsPlaying(false);

        window.speechSynthesis.speak(utterance);
        setIsPlaying(true);
        setHasInteracted(true);
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return "Good Morning";
        if (hour < 18) return "Good Afternoon";
        return "Good Evening";
    };

    // Pre-load voices
    useEffect(() => {
        if (typeof window !== "undefined") {
            window.speechSynthesis.getVoices();
        }
    }, []);

    return (
        <button
            onClick={speakIntro}
            className="fixed bottom-8 right-8 z-50 p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-cyan-500/20 transition-all duration-300 group"
            aria-label="Toggle AI Voice Intro"
        >
            {isPlaying ? (
                <VolumeX className="w-6 h-6 text-cyan-400 animate-pulse" />
            ) : (
                <Volume2 className="w-6 h-6 text-white group-hover:text-cyan-400" />
            )}
            {!hasInteracted && (
                <span className="absolute -top-12 right-0 w-max px-3 py-1 text-xs text-white bg-cyan-900/80 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                    Initialize Audio
                </span>
            )}
        </button>
    );
};

export default AudioIntro;
