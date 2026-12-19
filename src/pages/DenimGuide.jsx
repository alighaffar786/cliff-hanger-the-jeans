import React from 'react';
import { motion } from 'framer-motion';
import { Info, Leaf, Droplets, Scissors } from 'lucide-react';

const DenimGuide = () => {
    const fits = [
        { name: 'Straight Fit', desc: 'The timeless classic. Roomy through the thigh with a parallel cut from knee to ankle.', bestFor: 'All-day comfort and rugged durability.' },
        { name: 'Slim Fit', desc: 'Precision tailored. Closely follows the leg without being restrictive.', bestFor: 'A modern, polished adventure look.' },
        { name: 'Skinny Fit', desc: 'Maximum flexibility. Contoured to the body with high-stretch performance denim.', bestFor: 'High-activity exploration and bold style.' },
        { name: 'Cargo Denim', desc: 'Function meets form. Featuring extra utility pockets for your essentials.', bestFor: 'Serious explorers needing extra gear storage.' },
    ];

    return (
        <div className="pt-32 md:pt-40 pb-20 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <header className="mb-20 text-center">
                    <span className="text-brand-green font-black tracking-[0.3em] uppercase text-xs mb-4 block">Denim Mastery</span>
                    <h1 className="text-5xl font-black text-brand-black uppercase tracking-tighter mb-8 leading-none">
                        Find Your <span className="text-brand-green text-italic">Perfect Fit</span>
                    </h1>
                    <p className="text-brand-slate font-medium text-lg max-w-2xl mx-auto">
                        Choosing the right denim is the first step of any journey. Use our guide to discover the cut that matches your adventure.
                    </p>
                </header>

                {/* Fits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
                    {fits.map((fit, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-[2rem] p-8 border border-brand-green/5 shadow-sm hover:shadow-xl transition-all group"
                        >
                            <div className="aspect-[3/4] bg-brand-offwhite rounded-2xl mb-8 flex items-center justify-center text-brand-green/10 group-hover:text-brand-green/20 transition-colors">
                                <Scissors size={80} strokeWidth={0.5} />
                            </div>
                            <h3 className="text-xl font-black text-brand-black uppercase tracking-tight mb-3">{fit.name}</h3>
                            <p className="text-brand-slate text-sm mb-6 leading-relaxed">{fit.desc}</p>
                            <div className="pt-4 border-t border-brand-offwhite">
                                <span className="text-[10px] font-black uppercase tracking-widest text-brand-green mb-1 block">Best For</span>
                                <p className="text-xs font-bold text-brand-black">{fit.bestFor}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Care Guide */}
                <div className="bg-brand-black rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-20 opacity-5 pointer-events-none">
                        <Droplets size={200} />
                    </div>

                    <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
                        <h2 className="text-3xl font-black uppercase tracking-tight mb-6">Built to Last: Care Guide</h2>
                        <p className="text-white/50 text-base mb-16 max-w-2xl">
                            Our denim is crafted to evolve with you. Proper care ensures your jeans stay rugged and ready for years of adventure.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="space-y-4">
                                <Droplets className="mx-auto text-brand-green" size={32} />
                                <h4 className="font-bold text-lg uppercase tracking-wider">Wash Less</h4>
                                <p className="text-white/40 text-sm">Denim is naturally durable. Wash only when necessary to preserve color and fit.</p>
                            </div>
                            <div className="space-y-4">
                                <Info className="mx-auto text-brand-green" size={32} />
                                <h4 className="font-bold text-lg uppercase tracking-wider">Inside Out</h4>
                                <p className="text-white/40 text-sm">Always wash inside out in cold water to minimize fading and scale rubbing.</p>
                            </div>
                            <div className="space-y-4">
                                <Leaf className="mx-auto text-brand-green" size={32} />
                                <h4 className="font-bold text-lg uppercase tracking-wider">Air Dry</h4>
                                <p className="text-white/40 text-sm">Skip the dryer. Hang your jeans to dry naturally to maintain shape and fiber integrity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DenimGuide;
