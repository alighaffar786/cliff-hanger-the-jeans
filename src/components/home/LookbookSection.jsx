import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const lookbooks = [
    {
        title: "Weekend in Denim",
        category: "EXPLORER SERIES",
        image: "/Latest-1.webp",
        link: "/boys"
    },
    {
        title: "Playground Chic",
        category: "GIRLS STYLE STORY",
        image: "/Latest-2.webp",
        link: "/girls"
    },
    {
        title: "Little Occasion",
        category: "SPECIAL MOMENTS",
        image: "/Latest-3.webp",
        link: "/collection"
    }
];

const LookbookSection = () => {
    return (
        <section className="py-20 bg-brand-offwhite border-b border-slate-100">
            <div className="container mx-auto px-4 md:px-12">
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 block">Style Stories</span>
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-4">
                        The Latest Looks
                    </h2>
                    <p className="text-slate-600 text-sm md:text-base font-medium">Curated style inspiration for modern kids and effortless family dressing.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {lookbooks.map((look, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-sm bg-white"
                        >
                            <img 
                                src={look.image} 
                                alt={look.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                                <span className="text-brand-green font-black text-[9px] uppercase tracking-[0.3em] mb-1 block">
                                    {look.category}
                                </span>
                                <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
                                    {look.title}
                                </h3>
                                <Link 
                                    to={look.link} 
                                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-white/90 group-hover:text-brand-green transition-colors"
                                >
                                    Explore Story <ArrowUpRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LookbookSection;
