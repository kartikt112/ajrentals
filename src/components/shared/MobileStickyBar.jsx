import React from 'react';
import { Phone, FileText } from 'lucide-react';

const MobileStickyBar = ({ onQuoteClick }) => {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
            <div className="h-4 bg-gradient-to-t from-[#0C0C0C] to-transparent pointer-events-none"></div>
            <div className="bg-[#0C0C0C] border-t border-white/5 px-4 py-3 flex items-center gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
                <button onClick={onQuoteClick} className="flex-1 bg-[#DC2626] text-white py-3.5 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-lg shadow-red-900/30">
                    <FileText size={18} className="flex-shrink-0" />Get a Quote
                </button>
                <a href="tel:7344865987" className="flex-1 bg-white text-[#0F0F0F] py-3.5 rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 active:scale-95 transition-transform">
                    <Phone size={18} className="fill-current flex-shrink-0" />Call Now
                </a>
            </div>
        </div>
    );
};

export default MobileStickyBar;
