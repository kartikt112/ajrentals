import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, ShieldCheck } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0C0C0C] text-white/80 pt-20 rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] mt-auto w-full relative z-10">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="flex flex-col space-y-6">
                        <Link to="/" className="inline-block">
                            <div className="h-16 w-36 overflow-hidden rounded">
                                <img src="/images/logo.jpg" alt="A&J Rent-All's" className="w-full h-[200%] object-cover object-top" />
                            </div>
                        </Link>
                        <p className="text-sm leading-relaxed text-white/70">
                            Your local trailer, equipment, and tool rental company serving Belleville, MI and surrounding areas. Trailers, equipment, and tools — ready when you are.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#DC2626] hover:text-white transition-all">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-heading font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            {['Home', 'About Us', 'Services', 'Our Work', 'Contact', 'Blog'].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-[#DC2626] transition-colors flex items-center group">
                                        <span className="w-0 h-0.5 bg-[#DC2626] mr-0 group-hover:w-3 group-hover:mr-2 transition-all"></span>
                                        {item === 'Home' ? 'Home' : item.replace('home', '')}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-heading font-bold text-lg mb-6">Our Equipment</h3>
                        <ul className="space-y-3 text-sm">
                            {[
                                'Dumpster Rentals',
                                'Trailer Rentals',
                                'Heavy Equipment Rentals',
                                'Tool Rentals',
                            ].map((service) => (
                                <li key={service}>
                                    <Link to="/services" className="hover:text-[#DC2626] transition-colors flex items-center group">
                                        <span className="w-0 h-0.5 bg-[#DC2626] mr-0 group-hover:w-3 group-hover:mr-2 transition-all"></span>
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-heading font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start">
                                <Phone size={18} className="text-[#DC2626] mt-0.5 mr-3 flex-shrink-0" />
                                <a href="tel:7344865987" className="hover:text-white transition-colors">
                                    (734) 486-5987<br />
                                </a>
                            </li>
                            <li className="flex items-center">
                                <Mail size={18} className="text-[#DC2626] mr-3 flex-shrink-0" />
                                <Link to="/contact" className="hover:text-white transition-colors">
                                    Contact Form
                                </Link>
                            </li>
                            <li className="flex items-start">
                                <MapPin size={18} className="text-[#DC2626] mt-0.5 mr-3 flex-shrink-0" />
                                <span className="leading-snug">
                                    11150 Borgman Ave<br />
                                    Belleville, MI 48111<br />
                                </span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Credentials Row */}
                <div className="border-t border-white/10 py-8 flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="flex items-center space-x-2 font-mono text-xs uppercase tracking-widest">
                        <ShieldCheck size={16} /> Fully Licensed & Insured
                    </div>
                    <div className="flex items-center space-x-2 font-mono text-xs uppercase tracking-widest">
                        <ShieldCheck size={16} /> Well-Maintained Fleet
                    </div>
                    <div className="flex items-center space-x-2 font-mono text-xs uppercase tracking-widest">
                        <ShieldCheck size={16} /> Transparent Pricing
                    </div>
                </div>
            </div>

            {/* Deep Footer Strip */}
            <div className="bg-[#050505] py-4 px-6 relative">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-white/40 space-y-4 md:space-y-0">

                    <div className="flex items-center space-x-2">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#DC2626] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#DC2626]"></span>
                        </span>
                        <span className="font-mono tracking-wider uppercase text-[#DC2626]/80">Accepting New Reservations</span>
                    </div>

                    <div className="text-center">
                        &copy; {currentYear} A&J Rent-All's. All Rights Reserved.
                    </div>

                    <div className="flex space-x-4">
                        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>

                    <div className="font-mono pt-2 md:pt-0">
                        Made with <span className="text-red-500">♥️</span> by <a href="https://slabflow.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline decoration-white/20 underline-offset-4">Slabflow</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
