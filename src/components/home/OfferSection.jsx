import React from 'react';
import { motion } from 'framer-motion';
import { Tag, Truck, RotateCcw, ShieldCheck, ArrowRight } from 'lucide-react';

const OfferSection = () => {
    const offers = [
        {
            id: 1,
            title: "Launch Special",
            discount: "20% OFF",
            code: "EXPLORE20",
            desc: "On your first adventure kit purchase.",
            icon: <Tag className="w-10 h-10" />,
            color: "bg-brand-green",
            textColor: "text-white"
        },
        {
            id: 2,
            title: "Join the Club",
            discount: "FREE SHIPPING",
            code: "NO SHIP FEE",
            desc: "For all Adventure Club members worldwide.",
            icon: <Truck className="w-10 h-10" />,
            color: "bg-brand-black",
            textColor: "text-white"
        }
    ];

    return (
        <section className="py-20 bg-brand-offwhite overflow-hidden">
            <div className="container mx-auto px-4 md:px-12">
                <div className="flex flex-col md:flex-row gap-8">
                    {offers.map((offer, idx) => (
                        <motion.div
                            key={offer.id}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            className={`flex-1 relative group overflow-hidden rounded-[2rem] p-8 md:p-12 ${offer.color} ${offer.textColor} shadow-2xl`}
                        >
                            {/* Decorative background circle */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div>
                                    <div className="mb-6 opacity-80">{offer.icon}</div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] mb-2 block opacity-60">{offer.title}</span>
                                    <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
                                        {offer.discount}
                                    </h3>
                                    <p className="text-sm md:text-base font-medium opacity-80 max-w-xs mb-8">
                                        {offer.desc}
                                    </p>
                                </div>

                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
                                    <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-4 rounded-xl">
                                        <span className="text-[10px] uppercase font-black tracking-widest block mb-1 opacity-60">Use Code</span>
                                        <span className="text-lg font-black tracking-tighter">{offer.code}</span>
                                    </div>
                                    <button className="flex items-center space-x-2 font-black uppercase tracking-widest text-xs hover:translate-x-2 transition-transform">
                                        <span>Shop Now</span>
                                        <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-t border-brand-green/10">
                    <div className="flex flex-col items-center text-center">
                        <Truck size={24} className="text-brand-green mb-4" />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-black">Fast Delivery</h4>
                        <p className="text-[9px] font-bold text-brand-slate uppercase mt-1">2-4 Business Days</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <RotateCcw size={24} className="text-brand-green mb-4" />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-black">Easy Returns</h4>
                        <p className="text-[9px] font-bold text-brand-slate uppercase mt-1">30 Day Window</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <ShieldCheck size={24} className="text-brand-green mb-4" />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-black">Secure Pay</h4>
                        <p className="text-[9px] font-bold text-brand-slate uppercase mt-1">SSL Encrypted</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <Tag size={24} className="text-brand-green mb-4" />
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-black">Best Value</h4>
                        <p className="text-[9px] font-bold text-brand-slate uppercase mt-1">Premium Quality</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OfferSection;
