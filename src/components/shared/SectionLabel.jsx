import React from 'react';

const SectionLabel = ({ text, variant = 'light' }) => {
    const isLight = variant === 'light';
    return (
        <div className={`inline-flex items-center px-4 py-1.5 rounded-full font-mono text-xs font-bold tracking-widest uppercase mb-4 ${isLight
                ? 'bg-[#DC2626]/8 text-[#DC2626] border border-[#DC2626]/15'
                : 'bg-white/5 text-white/80 border border-white/10'
            }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] mr-2"></span>
            {text}
        </div>
    );
};

export default SectionLabel;
