import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-brand-green text-white pt-20 pb-10 mt-20">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link to="/" className="inline-block">
                            <img 
                                src="/Cliffhanger_Vintage_Climbing_logo.png" 
                                alt="Cliffhanger The Jeans" 
                                className="h-16 md:h-20 object-contain brightness-0 invert"
                            />
                        </Link>
                        <p className="text-white/70 text-sm leading-relaxed max-w-xs">
                            Born for adventure, crafted for comfort. Cliffhanger Jeans brings premium, rugged denim to the next generation of explorers.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-green transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-green transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-brand-green transition-all">
                                <Twitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">Shop</h3>
                        <ul className="space-y-4 text-white/60 text-sm">
                            <li><Link to="/boys" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Boys Collection</Link></li>
                            <li><Link to="/girls" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Girls Collection</Link></li>
                            <li><Link to="/new-arrivals" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">New Arrivals</Link></li>
                            <li><Link to="/denim-guide" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Denim Guide</Link></li>
                            <li><Link to="/sale" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Sale</Link></li>
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">Information</h3>
                        <ul className="space-y-4 text-white/60 text-sm">
                            <li><Link to="/our-story" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Our Story</Link></li>
                            <li><Link to="/store-locator" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Store Locator</Link></li>
                            <li><Link to="/shipping-returns" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Shipping & Returns</Link></li>
                            <li><Link to="/track-order" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Track Your Order</Link></li>
                            <li><Link to="/contact-us" className="hover:text-white transition-colors uppercase font-bold tracking-widest text-[10px]">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div className="space-y-6">
                        <h3 className="text-lg font-bold uppercase tracking-wider">Newsletter</h3>
                        <p className="text-white/60 text-sm">Subscribe to get special offers and adventure updates.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="bg-white/10 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-white/30 w-full outline-none"
                            />
                            <button className="bg-white text-brand-green px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-brand-slate hover:text-white transition-all">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-white/40 text-xs gap-4">
                    <p>© 2026 CLIFFHANGER JEANS. ALL RIGHTS RESERVED.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
