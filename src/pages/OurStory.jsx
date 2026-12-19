import React from 'react';
import { motion } from 'framer-motion';
import { Compass, ShieldCheck, Heart, Flag } from 'lucide-react';

const OurStory = () => {
    return (
        <div className="pt-32 md:pt-40 pb-20 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-5xl">
                {/* Hero section for story */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <span className="text-brand-green font-black tracking-[0.3em] uppercase text-xs mb-4 block">Our Origin</span>
                    <h1 className="text-5xl md:text-7xl font-black text-brand-black tracking-tighter uppercase mb-8">
                        The Adventure <br /><span className="text-brand-green">Starts Here</span>
                    </h1>
                    <p className="text-brand-slate text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
                        Born from a passion for exploration and a commitment to quality, Cliffhanger Jeans was founded for the next generation of pioneers.
                    </p>
                </motion.div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] bg-brand-slate/10 rounded-3xl overflow-hidden shadow-2xl">
                            <div className="absolute inset-0 flex items-center justify-center text-brand-slate/20">
                                <Compass size={120} />
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 bg-brand-green p-8 rounded-2xl shadow-xl text-white">
                            <p className="text-4xl font-black italic">Est. 2026</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h2 className="text-3xl font-black text-brand-black uppercase tracking-tight">Built for the Wild</h2>
                        <p className="text-brand-slate leading-relaxed">
                            We believe that every stitch should tell a story of endurance. Our denim is not just fabric; it's a shield for explorers, a canvas for memories, and a testament to the rugged spirit of youth.
                        </p>
                        <p className="text-brand-slate leading-relaxed">
                            From the highest peaks to the hidden valley trails, Cliffhanger Jeans are designed to withstand the elements while providing unparalleled comfort for every journey.
                        </p>
                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div>
                                <h4 className="font-black text-brand-green text-3xl mb-1">100%</h4>
                                <p className="text-xs font-bold text-brand-slate uppercase tracking-widest">Organic Cotton</p>
                            </div>
                            <div>
                                <h4 className="font-black text-brand-green text-3xl mb-1">15+</h4>
                                <p className="text-xs font-bold text-brand-slate uppercase tracking-widest">Countries Reached</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Values Section */}
                <div className="bg-brand-black rounded-[2rem] p-12 md:p-20 text-white flex flex-col items-center">
                    <h2 className="text-3xl font-black uppercase tracking-tight mb-16">Our Core Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-brand-green/20 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                                <ShieldCheck size={32} />
                            </div>
                            <h3 className="text-lg font-bold uppercase mb-4 tracking-wider">Durability</h3>
                            <p className="text-white/50 text-sm">Clothes that keep up with your wildest adventures without giving in.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-brand-green/20 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                                <Heart size={32} />
                            </div>
                            <h3 className="text-lg font-bold uppercase mb-4 tracking-wider">Compassion</h3>
                            <p className="text-white/50 text-sm">Ethical manufacturing that respects the people and the planet.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="w-16 h-16 bg-brand-green/20 rounded-2xl flex items-center justify-center text-brand-green mb-6">
                                <Flag size={32} />
                            </div>
                            <h3 className="text-lg font-bold uppercase mb-4 tracking-wider">Discovery</h3>
                            <p className="text-white/50 text-sm">Encouraging curiosity and the pursuit of new experiences.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OurStory;
