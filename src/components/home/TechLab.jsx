import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Shield, Droplets, Wind, Search, Cpu } from 'lucide-react';

const TechLab = () => {
    const [activeHotspot, setActiveHotspot] = useState(null);

    const specs = [
        {
            id: 'knees',
            title: "Double-Shield Knees",
            top: "65%",
            left: "40%",
            desc: "Triple-layered weave specifically engineered to withstand 5,000+ slides and scrambles.",
            icon: <Shield size={20} />
        },
        {
            id: 'waist',
            title: "Growth-Adaptive Waist",
            top: "20%",
            left: "50%",
            desc: "Internal elastic tracking system that expands as they grow, doubling the life of the garment.",
            icon: <Cpu size={20} />
        },
        {
            id: 'fabric',
            title: "Aero-Breathe Core",
            top: "45%",
            left: "60%",
            desc: "Nanofiber technology that wicks moisture 3x faster than traditional denim.",
            icon: <Wind size={20} />
        },
        {
            id: 'pockets',
            title: "Treasure-Safe Pockets",
            top: "35%",
            left: "35%",
            desc: "Reinforced deep pockets with secure flaps for rocks, shells, and secret maps.",
            icon: <Zap size={20} />
        }
    ];

    return (
        <section className="py-12 md:py-16 bg-white text-brand-black overflow-hidden relative border-t border-brand-green/5">
            {/* Subtle Tech Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #1B3022 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="container mx-auto px-4 md:px-12 relative z-10">
                <div className="text-center mb-10 md:mb-12">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-brand-green font-black text-[10px] uppercase tracking-[0.5em] mb-3 block"
                    >
                        Research & Development
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none text-brand-black"
                    >
                        EXPLORER <span className="text-brand-green">LAB</span>
                    </motion.h2>
                </div>

                <div className="relative max-w-4xl mx-auto h-[400px] md:h-[500px] flex items-center justify-center">
                    {/* Main Interactive Product Image */}
                    <div className="relative w-full h-full flex items-center justify-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="relative z-20 w-[240px] md:w-[340px] aspect-[4/6]"
                        >
                            <img
                                src="/prodact2.webp"
                                alt="Deconstructed Denim"
                                className="w-full h-full object-cover rounded-3xl shadow-2xl border border-brand-green/10"
                            />

                            {/* Hotspots */}
                            {specs.map((spec) => (
                                <div
                                    key={spec.id}
                                    className="absolute cursor-pointer z-35 group"
                                    style={{ top: spec.top, left: spec.left }}
                                    onMouseEnter={() => setActiveHotspot(spec)}
                                    onTouchStart={() => setActiveHotspot(spec)}
                                    onMouseLeave={() => setActiveHotspot(null)}
                                >
                                    <div className="relative">
                                        <motion.div
                                            animate={{ scale: [1, 1.4, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="w-5 h-5 bg-brand-green/20 rounded-full flex items-center justify-center backdrop-blur-md border border-brand-green/40"
                                        >
                                            <div className="w-1.5 h-1.5 bg-brand-green rounded-full shadow-[0_0_8px_rgba(27,48,34,0.5)]" />
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        {/* Tech Spec Card - Floating / Responsive */}
                        <AnimatePresence>
                            {activeHotspot && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute bottom-0 inset-x-0 md:bottom-auto md:inset-x-auto md:right-0 md:top-1/2 md:-translate-y-1/2 md:w-64 bg-white/95 backdrop-blur-xl border border-brand-green/10 p-5 rounded-2xl shadow-2xl z-50"
                                >
                                    <div className="flex items-center space-x-3 mb-3">
                                        <div className="p-2 bg-brand-green/10 text-brand-green rounded-lg">
                                            {React.cloneElement(activeHotspot.icon, { size: 14 })}
                                        </div>
                                        <h3 className="text-base font-black uppercase tracking-tighter leading-none text-brand-black">{activeHotspot.title}</h3>
                                    </div>
                                    <p className="text-brand-slate text-[11px] leading-relaxed font-semibold">
                                        {activeHotspot.desc}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Instruction for Desktop */}
                        {!activeHotspot && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.6 }}
                                className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block"
                            >
                                <div className="space-y-4 text-right">
                                    <div className="flex items-center justify-end space-x-2">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-brand-slate">Scan Tech</span>
                                        <Search size={14} className="text-brand-green" />
                                    </div>
                                    <div className="h-px w-12 bg-brand-green/20 ml-auto" />
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>

                {/* Bottom Technical Bar - Clean & Minimal */}
                <div className="mt-12 bg-brand-offwhite/50 border border-brand-green/5 rounded-2xl p-4 flex flex-wrap justify-center items-center gap-6 md:gap-12">
                    <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-brand-black">98.5%</span>
                        <span className="text-[9px] font-bold text-brand-slate uppercase tracking-widest leading-none">Scuff<br />Resistant</span>
                    </div>
                    <div className="hidden md:block w-px h-5 bg-brand-green/10" />
                    <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-brand-black">100%</span>
                        <span className="text-[9px] font-bold text-brand-slate uppercase tracking-widest leading-none">Organic<br />Treated</span>
                    </div>
                    <div className="hidden md:block w-px h-5 bg-brand-green/10" />
                    <div className="flex items-center space-x-2">
                        <span className="text-base font-black text-brand-black">4X</span>
                        <span className="text-[9px] font-bold text-brand-slate uppercase tracking-widest leading-none">Enhanced<br />Mobility</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechLab;
