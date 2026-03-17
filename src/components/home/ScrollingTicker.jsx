import React from 'react';

const ScrollingTicker = ({ darkTheme = false }) => {
    const content = [
        "Trailers • Equipment • Tools",
        "Transparent Pricing",
        "Rapid Response Team",
        "Locally Owned & Operated",
        "Well-Maintained Fleet",
        "Flexible Rental Durations"
    ];

    const fullContent = [...content, ...content, ...content, ...content];

    return (
        <div className={`overflow-hidden py-3 relative flex items-center ${darkTheme ? 'bg-[#0C0C0C] text-white/30 border-y border-white/5' : 'bg-[#DC2626] text-white'}`}>
            <div className="flex whitespace-nowrap animate-marquee">
                {fullContent.map((item, i) => (
                    <div key={i} className="flex items-center group cursor-default">
                        <span className="font-heading font-extrabold text-sm md:text-base tracking-widest uppercase mx-6">
                            {item}
                        </span>
                        <span className={darkTheme ? "text-[#DC2626]/30" : "text-white/30"}>&#9670;</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ScrollingTicker;
