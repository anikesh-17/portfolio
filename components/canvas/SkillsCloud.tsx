"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, TrackballControls, Float } from "@react-three/drei";
import * as THREE from "three";

const words = [
    "React", "Next.js", "Three.js", "Tailwind",
    "Node.js", "Python", "B.Tech", "MERN",
    "AI", "ML", "NLP", "Android",
    "Flask", "Streamlit", "Data", "Keycloak",
    "Java", "C++", "DSA", "Firebase"
];

const Word = ({ children, ...props }: any) => {
    const color = new THREE.Color();
    const fontProps = {
        fontSize: 2.5,
        letterSpacing: -0.05,
        lineHeight: 1,
        "material-toneMapped": false,
    };
    const ref = useRef<any>();
    const [hovered, setHovered] = useState(false);

    // Random color for variety
    const baseColor = Math.random() > 0.5 ? "#06b6d4" : "#cbd5e1"; // Cyan or Slate

    useFrame(({ camera }) => {
        // Make text face camera
        if (ref.current) {
            ref.current.quaternion.copy(camera.quaternion);
            ref.current.material.color.lerp(
                color.set(hovered ? "#fa2720" : baseColor), // Red on hover
                0.1
            );
        }
    });

    return (
        <Text
            ref={ref}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            {...props}
            {...fontProps}
        >
            {children}
        </Text>
    );
};

// Cloud component to distribute words
const Cloud = ({ count = 4, radius = 20 }) => {
    // Create a spherical distribution
    const wordsWithPos = useMemo(() => {
        const temp = [];
        const phiSpan = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < words.length; i++) {
            // Fibonnacci Sphere distribution
            const y = 1 - (i / (words.length - 1)) * 2;
            const radiusAtY = Math.sqrt(1 - y * y);
            const theta = phiSpan * i;
            const x = Math.cos(theta) * radiusAtY;
            const z = Math.sin(theta) * radiusAtY;
            temp.push([new THREE.Vector3(x * radius, y * radius, z * radius), words[i]]);
        }
        return temp;
    }, [radius]);

    return (
        <>
            {wordsWithPos.map(([pos, word], index) => (
                // @ts-ignore
                <Word key={index} position={pos}>{word}</Word>
            ))}
        </>
    );
};

const SkillsCloud = () => {
    return (
        <div className="w-full h-[400px] md:h-[600px] cursor-grab active:cursor-grabbing">
            <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 35], fov: 90 }}>
                <fog attach="fog" args={['#000000', 0, 80]} />
                <Float speed={2} rotationIntensity={1} floatIntensity={0.5}>
                    <Cloud radius={20} />
                </Float>
                <TrackballControls noZoom />
            </Canvas>
        </div>
    )
}

export default SkillsCloud;
