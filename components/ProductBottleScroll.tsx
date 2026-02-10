'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface ProductBottleScrollProps {
    folderPath: string;
    themeColor: string;
    frameCount: number;
}

export default function ProductBottleScroll({ folderPath, themeColor, frameCount }: ProductBottleScrollProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const [loadingProgress, setLoadingProgress] = useState(0);

    // Track scroll progress of the container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Map scroll (0-1) to frame index
    const currentFrame = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    // Preload images when folderPath changes
    useEffect(() => {
        setIsLoaded(false);
        setLoadingProgress(0);
        const loadedImages: HTMLImageElement[] = [];
        let loadedCount = 0;
        const totalFrames = frameCount;

        // Load images in chunks to avoid blocking main thread
        const loadImagesChunk = (startIndex: number) => {
            const chunkSize = 5; // Process 5 images per tick
            const endIndex = Math.min(startIndex + chunkSize, totalFrames + 1);

            for (let i = startIndex; i < endIndex; i++) {
                const img = new Image();
                const pad = (n: number) => n.toString().padStart(3, '0');
                img.src = `${folderPath}/ezgif-frame-${pad(i)}.jpg`;

                img.onload = () => {
                    loadedCount++;
                    setLoadingProgress(Math.round((loadedCount / totalFrames) * 100));

                    // Maintain order is tricky with async, but for a 
                    // simple array push we might need to sort or pre-fill.
                    // Actually, simple push is fine if we just render mostly in order.
                    // BETTER: Pre-fill array with nulls or handle index.
                    loadedImages[i - 1] = img; // Store at correct index (0-based)

                    if (loadedCount === totalFrames) {
                        // Filter out empty slots if any (shouldn't be)
                        setImages(loadedImages);
                        setIsLoaded(true);
                    }
                };
            }

            if (endIndex <= totalFrames) {
                // Schedule next chunk
                requestAnimationFrame(() => loadImagesChunk(endIndex));
            }
        };

        // Start loading
        loadImagesChunk(1);

        return () => {
            // cleanup if needed
        };
    }, [folderPath, frameCount]);

    // Render loop
    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas dimensions to window size (for high DPI)
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const img = images[index] || images[0]; // Fallback

        // Draw image cover logic to hide watermark (Veo)
        // Switch to Math.max for cover effect and 1.1 scale to push edges out
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height) * 1.1;
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useMotionValueEvent(currentFrame, "change", (latest) => {
        if (isLoaded) {
            const frameIndex = Math.min(Math.max(Math.floor(latest), 0), frameCount - 1);
            requestAnimationFrame(() => render(frameIndex));
        }
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) render(0);
    }, [isLoaded]);

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden z-10 pointer-events-none">
                <canvas ref={canvasRef} className="w-full h-full object-contain" />
                {!isLoaded && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20 bg-black/50 backdrop-blur-sm">
                        <div className="text-4xl font-black italic mb-2">{loadingProgress}%</div>
                        <div className="text-white/50 animate-pulse font-bold tracking-widest text-sm">
                            LOADING HYDRATION...
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
