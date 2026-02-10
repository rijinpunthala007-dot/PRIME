'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/data/products';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import ProductTextOverlays from '@/components/ProductTextOverlays';
import ParallaxFloatingElements from '@/components/ParallaxFloatingElements';

export default function Home() {
  const [flavorIndex, setFlavorIndex] = useState(0);
  const currentProduct = products[flavorIndex];

  const toggleFlavor = () => {
    setFlavorIndex((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <main
      className="min-h-screen transition-all duration-1000 ease-in-out"
      style={{
        background: currentProduct.gradient
      }}
    >
      <Navbar />

      {/* 3D Scroll Section */}
      <section className="relative">
        <ParallaxFloatingElements themeColor={currentProduct.themeColor} />
        {/* Key ensures component remaps on flavor change */}
        <ProductBottleScroll
          key={currentProduct.id + '-scroll'}
          folderPath={currentProduct.folderPath}
          themeColor={currentProduct.themeColor}
          frameCount={currentProduct.frameCount}
        />
        <ProductTextOverlays
          key={currentProduct.id + '-overlays'}
          product={currentProduct}
        />
      </section>

      {/* Details Section */}
      <section className="bg-prime-black text-white py-32 px-8 relative z-30">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h3
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              className="text-6xl font-black italic mb-8"
              style={{ color: currentProduct.themeColor }}
            >
              {currentProduct.detailsSection.title}
            </motion.h3>
            <div className="space-y-6 text-lg text-white/70 leading-relaxed">
              <p>{currentProduct.detailsSection.description}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-8 mt-12 border-t border-white/10 pt-12">
              {currentProduct.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-black italic text-white">{stat.val}</div>
                  <div className="text-xs uppercase tracking-widest text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Features List */}
          <div className="bg-white/5 p-12 rounded-3xl border border-white/10 backdrop-blur-lg">
            <h4 className="text-2xl font-bold uppercase mb-8 border-b border-white/10 pb-4">Ingredients</h4>
            <ul className="space-y-4">
              {currentProduct.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-4 text-xl font-medium">
                  <span className="w-2 h-2 rounded-full" style={{ background: currentProduct.themeColor }} />
                  {feature}
                </li>
              ))}
              {currentProduct.buyNowSection.processingParams.map((param, i) => (
                <li key={'param-' + i} className="flex items-center gap-4 text-xl font-medium text-white/50">
                  <span className="w-2 h-2 rounded-full" style={{ background: '#333' }} />
                  {param}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Buy Now & Flavor Switcher */}
      <section className="min-h-[60vh] flex flex-col items-center justify-center relative py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20"
          style={{ background: currentProduct.gradient }} />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h2 className="text-[10vw] font-black italic leading-none mb-4">
            GET {currentProduct.name}
          </h2>
          <p className="text-3xl font-bold mb-12">{currentProduct.subName}</p>

          <button className="bg-white text-black text-2xl font-black italic px-16 py-6 hover:scale-105 transition-transform uppercase tracking-tighter">
            Add to Cart - {currentProduct.price}
          </button>

          <p className="mt-8 text-sm opacity-60 max-w-lg mx-auto">
            {currentProduct.buyNowSection.deliveryPromise} | {currentProduct.buyNowSection.returnPolicy}
          </p>
        </div>

        {/* Flavor Switcher */}
        <div className="mt-32 w-full border-t border-white/10 pt-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] mb-6 animate-pulse">Next Flavor</p>
          <button
            onClick={toggleFlavor}
            className="group relative inline-flex items-center justify-center px-12 py-4 overflow-hidden text-lg font-bold text-white transition-all duration-300 bg-transparent border-2 border-white rounded-full hover:bg-white hover:text-black focus:outline-none"
          >
            <span className="w-full">
              SWITCH TO {flavorIndex === 0 ? "BLUE RASPBERRY" : "ORANGE"}
            </span>
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
