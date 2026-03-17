import React from 'react';
import { Phone, Mail, Facebook, Instagram } from 'lucide-react';

const TopUtilityBar = () => {
    return (
        <div className="bg-[#0C0C0C] text-white/80 text-sm h-10 px-4 md:px-8 z-50 relative hidden md:flex items-center w-full border-b border-white/5">
            <div className="max-w-7xl mx-auto flex items-center justify-between w-full">
                <div className="flex items-center space-x-6">
                    <a href="tel:7344865987" className="flex items-center space-x-2 font-bold hover:text-white transition-colors">
                        <Phone size={14} className="text-[#DC2626]" />
                        <span>(734) 486-5987</span>
                    </a>
                    <span className="text-white/20 hidden lg:inline">|</span>
                    <a href="/contact" className="hidden lg:flex items-center space-x-2 hover:text-white transition-colors">
                        <Mail size={14} className="text-[#DC2626]/70" />
                        <span>Contact Us Online</span>
                    </a>
                </div>
                <div className="hidden lg:block font-mono text-xs tracking-wider text-white/40 uppercase">
                    Trailers &bull; Equipment &bull; Tool Rentals
                </div>
                <div className="flex items-center space-x-4">
                    <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Facebook"><Facebook size={15} /></a>
                    <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Instagram"><Instagram size={15} /></a>
                </div>
            </div>
        </div>
    );
};

export default TopUtilityBar;
