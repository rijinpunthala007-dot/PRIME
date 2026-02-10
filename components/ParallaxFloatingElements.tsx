'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

export default function ParallaxFloatingElements({ themeColor }: { themeColor: string }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Create different movement speeds for parallax depth
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -1000]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -500]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, -2000]);
    const y4 = useTransform(scrollYProgress, [0, 1], [0, 800]); // Moves down

    const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
    const smoothY1 = useSpring(y1, springConfig);
    const smoothY2 = useSpring(y2, springConfig);
    const smoothY3 = useSpring(y3, springConfig);
    const smoothY4 = useSpring(y4, springConfig);

    return (
        <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-0">
            {/* Element 1: Large Blur Blob */}
            <motion.div
                style={{ y: smoothY1, background: themeColor }}
                className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] rounded-full opacity-20 blur-[100px]"
            />

            {/* Element 2: Small Sharp Circle */}
            <motion.div
                style={{ y: smoothY2, borderColor: themeColor }}
                className="absolute top-[20%] right-[15%] w-[5vw] h-[5vw] rounded-full border-4 opacity-40"
            />

            {/* Element 3: Medium Floating Square (Rotated) */}
            <motion.div
                style={{ y: smoothY3, background: themeColor, rotate: 45 }}
                className="absolute top-[60%] left-[20%] w-[8vw] h-[8vw] rounded-3xl opacity-10 backdrop-blur-md"
            />

            {/* Element 4: Deep Background Orb */}
            <motion.div
                style={{ y: smoothY4, background: themeColor }}
                className="absolute top-[40%] right-[30%] w-[40vw] h-[40vw] rounded-full opacity-10 blur-[120px] mix-blend-overlay"
            />

            {/* Element 5: Tiny Particles (Group) */}
            <motion.div style={{ y: smoothY2 }} className="absolute top-[80%] left-[50%]">
                <div className="w-4 h-4 rounded-full opacity-60 mb-12" style={{ background: themeColor }} />
                <div className="w-2 h-2 rounded-full opacity-40 ml-8" style={{ background: themeColor }} />
            </motion.div>
        </div>
    );
}
