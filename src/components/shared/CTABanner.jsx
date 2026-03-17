import React, { useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTABanner = ({ onQuoteClick }) => {
    const bannerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.cta-content',
                { y: 40, opacity: 0 },
                { scrollTrigger: { trigger: bannerRef.current, start: 'top 80%' }, y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.1 }
            );
        }, bannerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={bannerRef} className="py-24 relative overflow-hidden bg-[#0C0C0C]">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#DC2626 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#DC2626]/5 rounded-full blur-[120px]"></div>

            <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                <h2 className="cta-content text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-6 leading-tight">
                    Ready to Start <br /><span className="text-[#DC2626]">Your Project?</span>
                </h2>
                <p className="cta-content text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
                    Contact us today to reserve your trailer, equipment, or dumpster. Fast response times and reliable machinery guaranteed.
                </p>
                <div className="cta-content flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={onQuoteClick} className="w-full sm:w-auto btn-magnetic bg-[#DC2626] text-white px-8 py-4 rounded-full font-bold text-lg tracking-wide hover:bg-[#B91C1C] transition-all shadow-xl shadow-red-900/30 flex justify-center items-center">
                        Reserve Now
                    </button>
                    <a href="tel:7344865987" className="w-full sm:w-auto btn-magnetic border-2 border-white/15 text-white px-8 py-4 rounded-full font-bold text-lg hover:border-white/30 hover:bg-white/5 transition-all flex justify-center items-center group">
                        <Phone size={20} className="mr-2 group-hover:text-[#DC2626] transition-colors" />(734) 486-5987
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTABanner;
