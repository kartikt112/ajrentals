import React, { useEffect, useRef } from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import gsap from 'gsap';
import { useOutletContext } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import clsx from 'clsx';

const Hero = () => {
    const { openPopup } = useOutletContext();
    const heroRef = useRef(null);

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.hero-text-elem',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.2 }
            );
            gsap.fromTo('.hero-form-card',
                { x: 30, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.6 }
            );
        }, heroRef);
        return () => ctx.revert();
    }, []);

    const onSubmit = async (data) => {
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log("Hero Form Submitted:", data);
        alert("Thanks! Your information was submitted successfully. We will contact you shortly.");
    };

    const inputClass = (hasError) => clsx(
        "w-full px-4 py-3 bg-slate-50 border rounded-xl text-sm focus:ring-2 focus:ring-[#DC2626]/30 focus:border-[#DC2626] outline-none transition-all",
        hasError ? "border-red-400" : "border-slate-200"
    );

    return (
        <section ref={heroRef} className="relative min-h-[100dvh] flex items-center pt-24 pb-16 noise-overlay">
            {/* Background */}
            <div className="absolute inset-0 z-0 bg-[#0C0C0C]">
                <img src="/images/hero-bg.jpg" alt="A&J Rent-All's Equipment Rental" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C] via-[#0C0C0C]/90 to-[#0C0C0C]/50"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-transparent to-transparent opacity-60"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

                    {/* Left Column */}
                    <div className="lg:col-span-7 pt-12 lg:pt-0">
                        <div className="hero-text-elem inline-flex items-center px-4 py-1.5 rounded-full bg-[#DC2626]/10 border border-[#DC2626]/25 text-[#DC2626] text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                            #1 Trusted Trailer & Equipment Rental in Belleville, MI
                        </div>

                        <h1 className="hero-text-elem text-white font-heading font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-6 hidden md:block">
                            Trailers. Equipment.<br />
                            <span className="text-[#DC2626]">Tools. Ready to Go.</span>
                        </h1>
                        <h1 className="hero-text-elem text-white font-heading font-extrabold text-4xl leading-[1.1] tracking-tight mb-6 md:hidden">
                            Trailers. Equipment.<br /><span className="text-[#DC2626]">Ready to Go.</span>
                        </h1>

                        <p className="hero-text-elem text-white/70 text-lg md:text-xl font-sans max-w-xl mb-10 leading-relaxed">
                            Serving Belleville and surrounding areas with clean, dependable trailers, heavy equipment, and tools. Flexible terms, fair pricing, fast delivery.
                        </p>

                        <div className="hero-text-elem flex flex-col sm:flex-row gap-4 mb-12">
                            <button onClick={openPopup} className="btn-magnetic w-full sm:w-auto bg-[#DC2626] text-white px-8 py-4 rounded-full font-bold text-lg tracking-wide shadow-xl shadow-red-900/30 hover:bg-[#B91C1C] transition-all flex justify-center">
                                Reserve Your Rental
                            </button>
                            <a href="tel:7344865987" className="btn-magnetic w-full sm:w-auto text-white border-2 border-white/15 px-8 py-4 rounded-full font-bold text-lg tracking-wide hover:bg-white/5 hover:border-white/25 transition-all flex justify-center items-center backdrop-blur-sm">
                                Call: (734) 486-5987
                            </a>
                        </div>

                        <div className="hero-text-elem flex flex-wrap gap-3 mb-12">
                            {["Licensed & Insured", "Well-Maintained Fleet", "Same-Day Available"].map((badge, i) => (
                                <div key={i} className="flex items-center bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 space-x-2 text-white/80">
                                    <ShieldCheck size={14} className="text-[#DC2626]" />
                                    <span className="text-xs font-bold">{badge}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column (Form) */}
                    <div className="lg:col-span-5 relative z-20">
                        <div className="hero-form-card bg-white rounded-3xl p-6 md:p-8 shadow-2xl shadow-black/20 border border-slate-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-1 h-10 bg-[#DC2626] rounded-full"></div>
                                <div>
                                    <h3 className="text-2xl font-heading font-bold text-[#0F0F0F]">Reserve Equipment</h3>
                                    <p className="text-slate-500 text-sm font-sans">Quick booking &bull; No obligation</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input {...register("firstName", { required: true })} placeholder="First Name*" className={inputClass(errors.firstName)} />
                                    <input {...register("lastName", { required: true })} placeholder="Last Name*" className={inputClass(errors.lastName)} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="tel" {...register("phone", { required: true })} placeholder="Phone*" className={inputClass(errors.phone)} />
                                    <input type="text" {...register("zip", { required: true })} placeholder="Zip Code*" className={inputClass(errors.zip)} />
                                </div>
                                <div className="relative">
                                    <select {...register("service", { required: true })} defaultValue="" className={inputClass(errors.service) + " appearance-none"}>
                                        <option value="" disabled>What Do You Need?</option>
                                        <option value="dumpster">Dumpster Rental (10-40 yd)</option>
                                        <option value="trailer">Trailer Rental (Utility, Flatbed)</option>
                                        <option value="heavy">Heavy Equipment (Excavator, etc.)</option>
                                        <option value="tools">Tool Rentals (Construction, DIY)</option>
                                        <option value="other">Other</option>
                                    </select>
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                                        <svg className="fill-current h-4 w-4" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
                                    </div>
                                </div>

                                <button type="submit" disabled={isSubmitting} className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all flex justify-center items-center btn-magnetic group disabled:opacity-70 disabled:pointer-events-none shadow-lg shadow-red-900/20">
                                    {isSubmitting ? "PROCESSING..." : "REQUEST RESERVATION"}
                                    {!isSubmitting && <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
                                </button>

                                <div className="flex justify-center flex-wrap gap-x-4 gap-y-2 mt-3 text-slate-400 text-xs">
                                    {["100% Free", "No obligation", "Fast response"].map((t, i) => (
                                        <span key={i} className="flex items-center">
                                            <svg className="w-3.5 h-3.5 mr-1 text-[#DC2626]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
