'use client';

import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-md bg-white/5 border-b border-white/10">
            <Link href="/" className="text-3xl font-black italic tracking-tighter text-white">
                PRIME
            </Link>
            <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-white/80">
                <Link href="#" className="hover:text-prime-orange transition-colors">Hydration</Link>
                <Link href="#" className="hover:text-prime-blue transition-colors">Energy</Link>
                <Link href="#" className="hover:text-white transition-colors">Shop</Link>
            </div>
            <button className="bg-white text-black px-6 py-2 font-bold uppercase text-sm hover:bg-gray-200 transition-colors">
                Cart (0)
            </button>
        </nav>
    );
}
