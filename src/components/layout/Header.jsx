import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, User, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeMegaMenu, setActiveMegaMenu] = useState(null);
    const { setIsCartOpen, cartCount } = useCart();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', href: '/' },
        {
            name: 'Boys',
            href: '/boys',
            mega: [
                { title: 'Explorer Collection', items: [
                    { name: 'Summit Rider (Ice Vintage Blue)', href: '/boys' },
                    { name: 'Canyon Trek (Deep Indigo)', href: '/boys' },
                    { name: 'Ridge Runner (Mountain Blue)', href: '/boys' }
                ]},
                { title: 'Sizes Available', items: [
                    { name: 'Sizes 22 - 34', href: '/boys' },
                    { name: 'Age 3-5Y • 6-9Y • 10-14Y', href: '/boys' }
                ]},
                { title: 'Denim Fit', items: [
                    { name: 'Straight Fit Denim', href: '/boys' },
                    { name: 'Premium Stretch Fabric', href: '/boys' }
                ]}
            ]
        },
        {
            name: 'Girls',
            href: '/girls',
            mega: [
                { title: 'Blossom Collection', items: [
                    { name: 'Meadow Bloom (Embroidered Wide Leg)', href: '/girls' },
                    { name: 'Sky Haven (Light Sky Blue Wide Leg)', href: '/girls' }
                ]},
                { title: 'Sizes Available', items: [
                    { name: 'Sizes 22 - 34', href: '/girls' },
                    { name: 'Age 3-5Y • 6-9Y • 10-14Y', href: '/girls' }
                ]},
                { title: 'Denim Fit', items: [
                    { name: 'Wide Leg Fit', href: '/girls' },
                    { name: 'Floral Pocket Detail', href: '/girls' }
                ]}
            ]
        },
        { name: 'Collection', href: '/collection' },
        { name: 'Our Story', href: '/our-story' },
    ];

    return (
        <header
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-500",
                isScrolled
                    ? "bg-white/80 backdrop-blur-lg shadow-sm border-b border-brand-green/10"
                    : "bg-transparent"
            )}
        >
            <div className={cn(
                "container mx-auto px-4 md:px-8 flex items-center justify-between transition-all duration-500",
                isScrolled ? "py-2" : "py-4"
            )}>

                {/* Mobile Menu Button */}
                <div className="flex-1 md:hidden">
                    <button
                        className="text-brand-black p-2"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                </div>

                {/* Logo */}
                <div className="flex md:flex-none justify-center md:justify-start">
                    <Link to="/" className="flex items-center">
                        <img 
                            src="/Cliffhanger_Vintage_Climbing_logo.png" 
                            alt="Cliffhanger The Jeans" 
                            className={cn(
                                "object-contain transition-all duration-300",
                                isScrolled ? "h-11 md:h-14" : "h-14 md:h-20"
                            )}
                        />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8 flex-1 justify-center px-8">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group"
                            onMouseEnter={() => setActiveMegaMenu(link.mega ? link.name : null)}
                            onMouseLeave={() => setActiveMegaMenu(null)}
                        >
                            <Link
                                to={link.href}
                                className={cn(
                                    "text-[11px] font-semibold tracking-[0.2em] uppercase flex items-center transition-colors",
                                    isScrolled ? "text-brand-black hover:text-brand-green" : "text-brand-black hover:text-brand-green"
                                )}
                            >
                                {link.name}
                                {link.mega && <ChevronDown size={12} className="ml-1 opacity-50" />}
                            </Link>

                            {/* Indicator */}
                            <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-brand-green scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                        </div>
                    ))}
                </nav>

                {/* Icons */}
                <div className="flex-1 md:flex-none flex items-center justify-end space-x-5 text-brand-black">
                    <button className="hover:text-brand-green transition-colors hidden sm:block">
                        <Search size={20} />
                    </button>
                    <Link to="/dashboard" className="hover:text-brand-green transition-colors hidden sm:block">
                        <User size={20} />
                    </Link>
                    <button
                        onClick={() => setIsCartOpen(true)}
                        className="relative group hover:text-brand-green transition-colors"
                    >
                        <ShoppingBag size={22} />
                        <span className="absolute -top-2 -right-2 bg-brand-green text-white text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                            {cartCount}
                        </span>
                    </button>
                </div>
            </div>

            {/* Mega Menu Overlay */}
            <AnimatePresence>
                {activeMegaMenu && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        onMouseEnter={() => setActiveMegaMenu(activeMegaMenu)}
                        onMouseLeave={() => setActiveMegaMenu(null)}
                        className="absolute top-full left-0 w-full bg-white border-b border-brand-green/10 shadow-xl overflow-hidden hidden md:block"
                    >
                        <div className="container mx-auto px-12 py-10 grid grid-cols-4 gap-8">
                            {navLinks.find(l => l.name === activeMegaMenu)?.mega?.map((section) => (
                                <div key={section.title}>
                                    <h3 className="text-brand-green font-bold text-[10px] uppercase mb-4 tracking-[0.3em]">{section.title}</h3>
                                    <ul className="space-y-3">
                                        {section.items.map(item => (
                                            <li key={typeof item === 'string' ? item : item.name}>
                                                <Link to={typeof item === 'string' ? '/boys' : item.href} className="text-brand-slate hover:text-brand-green text-xs font-semibold transition-colors uppercase tracking-wider">
                                                    {typeof item === 'string' ? item : item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                            <div className="bg-brand-green/5 rounded-xl p-8 flex flex-col justify-between border border-brand-green/5">
                                <div>
                                    <h3 className="text-brand-green font-bold text-xl mb-2 tracking-tighter">Featured Collection</h3>
                                    <p className="text-brand-slate text-xs mb-6 font-medium leading-relaxed">Explore our latest adventure-ready denim for the little explorers.</p>
                                </div>
                                <Link to="/collection" className="bg-brand-green text-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-black transition-colors self-start text-center">
                                    Shop Now
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[60] bg-white text-brand-black md:hidden"
                    >
                        <div className="p-6 flex flex-col h-full overflow-y-auto">
                            <div className="flex justify-between items-center mb-10">
                                <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>
                                    <img 
                                        src="/Cliffhanger_Vintage_Climbing_logo.png" 
                                        alt="Cliffhanger The Jeans" 
                                        className="h-14 object-contain"
                                    />
                                </Link>
                                <button onClick={() => setIsMobileMenuOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="flex flex-col space-y-6">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.href}
                                        className="text-3xl font-bold uppercase tracking-tighter hover:text-brand-green transition-colors"
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </nav>
                            <div className="mt-auto space-y-4 pt-8 border-t border-brand-green/10">
                                <Link
                                    to="/dashboard"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="flex items-center space-x-3 text-brand-slate font-semibold uppercase tracking-widest text-xs"
                                >
                                    <User size={20} />
                                    <span>My Account</span>
                                </Link>
                                <button
                                    onClick={() => {
                                        setIsMobileMenuOpen(false);
                                        setIsCartOpen(true);
                                    }}
                                    className="flex items-center space-x-3 text-brand-slate font-semibold uppercase tracking-widest text-xs"
                                >
                                    <ShoppingBag size={20} />
                                    <span>Cart ({cartCount})</span>
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
