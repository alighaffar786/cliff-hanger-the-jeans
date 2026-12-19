import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, ShoppingBag } from 'lucide-react';

const PromotionPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState('');

    useEffect(() => {
        // Show popup on page refresh/load
        const timer = setTimeout(() => {
            setIsOpen(true);
        }, 1000); // Small delay for better UX

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Subscribed with:', email);
        // Add subscription logic here
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-2xl overflow-hidden bg-white rounded-2xl shadow-2xl flex flex-col md:flex-row"
                    >
                        {/* Left Side: Image/Branding */}
                        <div className="relative w-full md:w-1/2 h-48 md:h-auto bg-indigo-900">
                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/50 to-purple-900/80" />
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 text-center">
                                <ShoppingBag size={48} className="mb-4 opacity-80" />
                                <h3 className="text-2xl font-bold mb-2">Exclusive Deals</h3>
                                <p className="text-indigo-100 text-sm">Join our club and get 20% off your first order!</p>
                            </div>
                            {/* Fallback pattern overlay */}
                            <div className="absolute inset-0 opacity-10 pointer-events-none"
                                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}>
                            </div>
                        </div>

                        {/* Right Side: Content */}
                        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center bg-white">
                            <button
                                onClick={handleClose}
                                className="absolute top-4 right-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
                            >
                                <X size={20} className="text-gray-500" />
                            </button>

                            <div className="mb-6">
                                <h2 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tight">
                                    Subscribe Now
                                </h2>
                                <p className="text-gray-600">
                                    Stay updated with our latest collections and special offers delivered right to your inbox.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5 active:scale-[0.98] flex items-center justify-center gap-2"
                                >
                                    Order Now
                                </button>
                            </form>

                            <p className="mt-4 text-xs text-gray-400 text-center">
                                By subscribing, you agree to our Terms & Privacy Policy.
                            </p>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default PromotionPopup;
