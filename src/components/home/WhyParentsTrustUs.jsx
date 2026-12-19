import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Activity, Layers, Banknote, RefreshCcw, Award } from 'lucide-react';

const trustFeatures = [
    {
        icon: <Feather size={20} className="text-brand-green" />,
        title: "Soft & Comfortable",
        description: "Gentle on young skin."
    },
    {
        icon: <Activity size={20} className="text-brand-green" />,
        title: "Stretch Fabric",
        description: "Built for active kids."
    },
    {
        icon: <Layers size={20} className="text-brand-green" />,
        title: "Durable Stitching",
        description: "Tough for adventures."
    },
    {
        icon: <Banknote size={20} className="text-brand-green" />,
        title: "Cash on Delivery",
        description: "Pay upon arrival."
    },
    {
        icon: <RefreshCcw size={20} className="text-brand-green" />,
        title: "Easy Exchange",
        description: "Hassle-free size swap."
    },
    {
        icon: <Award size={20} className="text-brand-green" />,
        title: "Premium Quality",
        description: "Top-tier Pakistani kidswear."
    }
];

const WhyParentsTrustUs = () => {
    return (
        <section className="py-10 md:py-14 bg-white relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-8 md:mb-10">
                    <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-1.5 block">Cliffhanger Promise</span>
                    <h2 className="text-2xl md:text-3xl font-black text-brand-black uppercase tracking-tight">
                        Why Parents Trust Us
                    </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-5">
                    {trustFeatures.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="bg-brand-offwhite p-4 md:p-5 rounded-2xl border border-gray-100/80 shadow-sm hover:shadow-md hover:border-brand-green/30 transition-all flex flex-col items-center text-center group"
                        >
                            <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center mb-3 shadow-xs group-hover:bg-brand-green group-hover:text-white group-hover:scale-110 transition-all duration-300">
                                {React.cloneElement(feature.icon, {
                                    className: "transition-colors duration-300 group-hover:text-white"
                                })}
                            </div>
                            <h3 className="text-xs font-bold text-brand-black mb-1 uppercase tracking-tight">
                                {feature.title}
                            </h3>
                            <p className="text-[11px] text-gray-500 leading-snug">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyParentsTrustUs;
