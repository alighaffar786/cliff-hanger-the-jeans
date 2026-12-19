import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const EditorialBanner = () => {
    return (
        <section className="py-16 md:py-24 bg-brand-black text-white relative overflow-hidden">
            <div className="absolute inset-0 z-0">
                <img 
                    src="/hero-2.png" 
                    alt="The Denim Edit" 
                    className="w-full h-full object-cover object-center opacity-40 mix-blend-luminosity scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/70 to-transparent" />
            </div>

            <div className="container mx-auto px-4 md:px-12 relative z-10">
                <div className="max-w-xl space-y-6">
                    <motion.span 
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-brand-green/20 text-brand-green border border-brand-green/30 text-[10px] md:text-xs font-black uppercase tracking-[0.4em] px-4 py-1.5 rounded-full inline-block"
                    >
                        Fashion That Cares For Tomorrow
                    </motion.span>

                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none"
                    >
                        Purpose-Driven <span className="text-brand-green">Kids Denim</span>
                    </motion.h2>

                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-white/80 text-base md:text-lg font-medium leading-relaxed"
                    >
                        Denim with a purpose. Cliffhanger creates premium kids' denim that is soft on children's skin and kinder to the planet. Our boys' and girls' jeans are crafted using recycled and organic materials, combining sustainable fashion with everyday comfort and durability.
                    </motion.p>

                    <div className="flex flex-wrap gap-3 pt-2 text-[10px] font-black uppercase tracking-widest text-brand-green">
                        <span>• Organic Cotton</span>
                        <span>• Recycled Materials</span>
                        <span>• Premium Denim</span>
                        <span>• Kids First</span>
                        <span>• Skin Friendly</span>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="pt-2"
                    >
                        <Link 
                            to="/denim-guide" 
                            className="inline-flex items-center gap-3 bg-brand-green text-brand-black px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-lg shadow-brand-green/20 group"
                        >
                            Shop The Collection <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default EditorialBanner;
