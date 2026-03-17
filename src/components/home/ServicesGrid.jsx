import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Home, Building2, Trash2, Leaf, Clock, Hammer, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import SectionLabel from '../shared/SectionLabel';

const servicesList = [
    {
        icon: Home,
        title: "Dumpster Rentals",
        desc: "We offer 10, 15, 20, 30, and 40 Yard roll-off dumpsters perfect for home cleanouts, roofing, or major renovations.",
        slug: "dumpster-rentals"
    },
    {
        icon: Building2,
        title: "Commercial Dumpsters",
        desc: "Reliable dumpster services for commercial construction companies and large scale cleanups. Delivered on time.",
        slug: "commercial-dumpsters"
    },
    {
        icon: ArrowRight,
        title: "Utility Trailer Rentals",
        desc: "Clean, reliable utility trailers for homeowners and contractors. Ideal for hauling materials or moving supplies.",
        slug: "utility-trailers"
    },
    {
        icon: Hammer,
        title: "Equipment Trailer Rentals",
        desc: "Heavy-duty flatbed and equipment trailers designed to safely transport machinery to and from your job site.",
        slug: "equipment-trailers"
    },
    {
        icon: Clock,
        title: "Heavy Equipment Rentals",
        desc: "Rent excavators, loaders, forklifts, and more. Top-quality machinery to help you tackle demanding projects.",
        slug: "heavy-equipment"
    },
    {
        icon: Hammer,
        title: "Tool Rentals",
        desc: "From DIY home maintenance to professional construction tools, we have the specialized equipment you need.",
        slug: "tool-rentals"
    }
];

const ServicesGrid = () => {
    const gridRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.service-card',
                { y: 40, opacity: 0 },
                {
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 80%',
                    },
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'power3.out'
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="py-24 bg-[#F8F9FA] relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <SectionLabel text="OUR EQUIPMENT" />
                    <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-[#0F0F0F] mt-2 mb-6">
                        Everything You Need. <br />
                        <span className="text-[#DC2626]">Ready to Work.</span>
                    </h2>
                    <p className="text-slate-600 font-sans text-lg">
                        From DIY projects to massive commercial construction, we provide the trailers, dumpsters, machinery, and tools to get the job done right.
                    </p>
                </div>

                {/* Grid */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {servicesList.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <div
                                key={idx}
                                className="service-card group bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-slate-100 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1 relative overflow-hidden"
                            >
                                {/* Top Border Accent */}
                                <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-[#DC2626] transition-colors"></div>

                                <div className="w-14 h-14 rounded-full bg-[#DC2626]/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#DC2626] transition-all duration-300">
                                    <Icon size={24} className="text-[#DC2626] group-hover:text-[#0F0F0F] transition-colors" />
                                </div>

                                <h3 className="text-xl font-heading font-bold text-[#0F0F0F] mb-3 group-hover:text-[#DC2626] transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                                    {service.desc}
                                </p>

                                <Link
                                    to={`/services/${service.slug}`}
                                    className="inline-flex items-center text-[#DC2626] font-bold text-sm tracking-wide group/link uppercase mt-auto w-fit"
                                >
                                    <span className="border-b-2 border-transparent group-hover/link:border-[#DC2626] pb-0.5 transition-all">Learn More</span>
                                    <ArrowRight size={16} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <Link
                        to="/services"
                        className="inline-flex items-center justify-center bg-white border-2 border-slate-200 text-[#0F0F0F] px-8 py-4 rounded-full font-bold tracking-wide hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white transition-all btn-magnetic shadow-sm"
                    >
                        View All Equipment
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default ServicesGrid;
