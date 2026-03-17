import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import clsx from 'clsx';

const Navbar = ({ onQuoteClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => { setIsMobileMenuOpen(false); }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services', hasDropdown: true },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <header
            className={clsx(
                'fixed top-0 md:top-[40px] w-full z-40 transition-all duration-300',
                isScrolled
                    ? 'md:!top-0 bg-[#0C0C0C]/95 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/20 py-3'
                    : 'bg-transparent py-5'
            )}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
                <Link to="/" className="flex items-center group relative z-50">
                    <div className="h-12 md:h-14 w-28 md:w-32 overflow-hidden rounded">
                        <img src="/images/logo.jpg" alt="A&J Rent-All's" className="w-full h-[200%] object-cover object-top" />
                    </div>
                </Link>

                <nav className="hidden lg:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <div key={link.name} className="relative group">
                            <Link to={link.path} className="text-white/80 hover:text-white font-medium flex items-center transition-colors text-sm uppercase tracking-wider">
                                {link.name}
                                {link.hasDropdown && <ChevronDown size={14} className="ml-1 opacity-70 group-hover:opacity-100" />}
                            </Link>
                            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#DC2626] group-hover:w-full transition-all duration-300"></div>
                        </div>
                    ))}
                </nav>

                <div className="flex items-center space-x-4 z-50">
                    <button onClick={onQuoteClick} className="hidden md:flex btn-magnetic bg-[#DC2626] text-white px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:bg-[#B91C1C] transition-colors shadow-lg shadow-red-900/20">
                        GET A FREE QUOTE
                    </button>

                    <a href="tel:7344865987" className="md:hidden flex items-center justify-center bg-[#DC2626] text-white p-2.5 rounded-full shadow-lg shadow-red-900/30" aria-label="Call Now">
                        <Phone size={20} className="fill-current" />
                    </a>

                    <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-white p-2 focus:outline-none" aria-label="Toggle Menu">
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            <div className={clsx('fixed inset-0 bg-[#0C0C0C] z-40 lg:hidden flex flex-col justify-center px-8 transition-transform duration-300 ease-in-out', isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full')}>
                <div className="flex flex-col space-y-6 text-2xl font-heading font-bold">
                    {navLinks.map((link) => (
                        <Link key={link.name} to={link.path} className="text-white/90 hover:text-[#DC2626] transition-colors">{link.name}</Link>
                    ))}
                    <div className="pt-8 border-t border-white/10 flex flex-col space-y-4">
                        <a href="tel:7344865987" className="text-white text-xl flex items-center">
                            <Phone size={24} className="text-[#DC2626] mr-3" />(734) 486-5987
                        </a>
                        <button onClick={() => { setIsMobileMenuOpen(false); onQuoteClick(); }} className="w-full bg-[#DC2626] text-white text-center py-4 rounded-xl font-bold uppercase tracking-wide mt-4 hover:bg-[#B91C1C] transition-colors">
                            Get A Free Quote
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
