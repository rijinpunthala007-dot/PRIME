'use client';

import { motion } from 'framer-motion';
import { Product } from '@/data/products';

interface ProductTextOverlaysProps {
    product: Product;
}

export default function ProductTextOverlays({ product }: ProductTextOverlaysProps) {
    // We can't easily sync exact pixels with the canvas without passing scroll progress, 
    // but we can use absolute positioning within the same 500vh container logic 
    // OR just place standard HTML sections that scroll naturally over/under the fixed canvas.

    // Strategy: The canvas is in a sticky container. These text sections will be normal 
    // DOM elements spaced out with margins to correspond to "scroll time".

    const Section = ({ children, className }: { children: React.ReactNode, className?: string }) => (
        <div className={`h-screen flex flex-col justify-center items-center relative z-20 pointer-events-none ${className}`}>
            {children}
        </div>
    );

    return (
        <div className="absolute top-0 left-0 w-full">
            {/* Section 1: Intro */}
            <Section className="items-start pl-[10vw]">
                <motion.h1
                    initial={{ x: -200, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                    className="text-[12vw] leading-none font-black italic text-white"
                    style={{
                        WebkitTextStroke: "4px " + product.themeColor,
                        paintOrder: "stroke fill"
                    }}
                >
                    {product.section1.title}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-bold uppercase tracking-[0.2em] ml-4 text-white"
                >
                    {product.section1.subtitle}
                </motion.p>
            </Section>

            {/* Spacer for scroll */}
            <div className="h-[20vh]" />

            {/* Section 2: Features */}
            <Section className="items-end pr-[10vw]">
                <motion.h2
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    className="text-[10vw] font-black italic text-right text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                >
                    {product.section2.title}
                </motion.h2>
                <motion.p
                    initial={{ x: 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    className="text-xl max-w-md text-right font-medium text-white/80"
                >
                    {product.section2.subtitle}
                </motion.p>
            </Section>

            {/* Section 3: Recovery */}
            <Section>
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    className="text-center bg-black/30 backdrop-blur-sm p-12 border border-white/10 rounded-2xl"
                >
                    <h3 className="text-[8vw] font-black italic" style={{ color: product.themeColor }}>{product.section3.title}</h3>
                    <p className="text-2xl font-bold uppercase" style={{ color: 'white' }}>{product.section3.subtitle}</p>
                </motion.div>
            </Section>

            {/* Section 4: Call to Action */}
            <Section>
                <motion.h2
                    initial={{ letterSpacing: "0em" }}
                    whileInView={{ letterSpacing: "0.2em" }}
                    className="text-[15vw] font-black italic text-center w-full text-white"
                    style={{
                        WebkitTextStroke: "4px " + product.themeColor,
                        paintOrder: "stroke fill"
                    }}
                >
                    {product.section4.title}
                </motion.h2>
            </Section>
        </div>
    );
}
