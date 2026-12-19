import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const AIStylist = () => {
    const [query, setQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch('https://reviews.cliffhangerthejeans.com/api/chat/recommend', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userText: query })
            });
            const data = await response.json();
            if (response.ok && data.advice) {
                setResult(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4 md:px-12">
                <div className="max-w-4xl mx-auto bg-gradient-to-br from-brand-offwhite to-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
                    {/* Background decorations */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

                    <div className="relative z-10 text-center mb-8">
                        <div className="inline-flex items-center gap-2 bg-brand-green/10 text-brand-green px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-6">
                            <Sparkles size={16} />
                            AI Stylist
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-brand-black uppercase tracking-tighter mb-4">
                            Find Your Perfect Fit
                        </h2>
                        <p className="text-gray-500 max-w-xl mx-auto text-lg">
                            Tell us what you're preparing for, and our AI will recommend the perfect denim gear for your adventure.
                        </p>
                    </div>

                    <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto mb-8">
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="e.g., I need durable jeans for my 8-year-old's camping trip..."
                            className="w-full pl-6 pr-16 py-4 md:py-5 rounded-full bg-white border border-gray-200 shadow-sm text-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                        />
                        <button 
                            type="submit"
                            disabled={loading || !query.trim()}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-brand-green text-white rounded-full flex items-center justify-center hover:bg-brand-green/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
                        </button>
                    </form>

                    <AnimatePresence>
                        {result && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="max-w-2xl mx-auto bg-white rounded-2xl p-6 border border-brand-green/20 shadow-md text-left flex flex-col md:flex-row gap-6 items-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0">
                                    <Sparkles className="text-brand-green" size={32} />
                                </div>
                                <div className="flex-grow text-center md:text-left">
                                    <h4 className="font-bold text-xl mb-2 text-brand-black">{result.categoryName}</h4>
                                    <p className="text-gray-600 mb-4">{result.advice}</p>
                                </div>
                                <Link 
                                    to={result.categoryUrl || '#'}
                                    className="flex-shrink-0 bg-brand-black text-white px-6 py-3 rounded-full font-bold uppercase tracking-wider text-sm flex items-center gap-2 hover:bg-brand-green transition-colors"
                                >
                                    Shop Now <ArrowRight size={16} />
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

export default AIStylist;
