import { Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-prime-black text-white/50 py-12 px-8 border-t border-white/10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col gap-2 items-center md:items-start">
                    <h2 className="text-2xl font-black italic text-white">PRIME</h2>
                    <p className="text-xs uppercase tracking-widest">Hydration Evolved.</p>
                </div>

                <div className="flex gap-6">
                    <Twitter className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                    <Instagram className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                    <Facebook className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
                </div>

                <div className="text-xs text-center md:text-right">
                    <p>&copy; 2024 Prime Hydration, LLC.</p>
                    <div className="flex gap-4 mt-2 justify-center md:justify-end">
                        <span className="hover:text-white cursor-pointer">Privacy</span>
                        <span className="hover:text-white cursor-pointer">Terms</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
