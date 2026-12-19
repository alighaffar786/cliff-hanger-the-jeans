import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Wind, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const defaultExperienceCategories = [
    {
        title: "Tough Souls",
        subtitle: "BOYS ADVENTURE",
        imageUrl: "/prodact1.webp",
        color: "bg-brand-green",
        link: "/boys"
    },
    {
        title: "Wild Hearts",
        subtitle: "GIRLS EXPLORER",
        imageUrl: "/prodact3.webp",
        color: "bg-brand-slate",
        link: "/girls"
    },
    {
        title: "Tiny Pioneers",
        subtitle: "BABY DENIM",
        imageUrl: "/prodact5.webp",
        color: "bg-brand-black",
        link: "/babies"
    }
];

const ExperienceHub = () => {
    const [data, setData] = useState({
        subtitle: "The Experience",
        title: "ENGINEERED FOR ELITE EXPLORERS",
        description: "We don't just make clothes; we build gear. High-class denim crafted for the world's youngest mountain climbers.",
        cards: defaultExperienceCategories
    });

    useEffect(() => {
        // First check localStorage for immediate updates
        try {
            const savedLocal = localStorage.getItem('cliffhanger_home_sections');
            if (savedLocal) {
                const parsed = JSON.parse(savedLocal);
                if (parsed.the_experience) {
                    setData(prev => ({
                        ...prev,
                        ...parsed.the_experience,
                        cards: parsed.the_experience.cards || prev.cards
                    }));
                }
            }
        } catch (e) {}

        // Fetch from API
        const fetchRemote = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/home-sections/the_experience');
                const result = await res.json();
                if (result.success && result.data) {
                    setData({
                        subtitle: result.data.subtitle || "The Experience",
                        title: result.data.title || "ENGINEERED FOR ELITE EXPLORERS",
                        description: result.data.description || "We don't just make clothes; we build gear. High-class denim crafted for the world's youngest mountain climbers.",
                        cards: result.data.cards && result.data.cards.length > 0 ? result.data.cards : defaultExperienceCategories
                    });
                }
            } catch (err) {
                console.log("Loading ExperienceHub with local cache");
            }
        };
        fetchRemote();
    }, []);

    const cards = data.cards && data.cards.length > 0 ? data.cards : defaultExperienceCategories;

    return (
        <section className="py-8 md:py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 md:mb-10 gap-3 md:gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-1 md:mb-2 block">{data.subtitle || "The Experience"}</span>
                        <h2 className="text-xl sm:text-2xl md:text-5xl font-black text-brand-black uppercase tracking-tight leading-tight">
                            {data.title?.includes('ELITE EXPLORERS') ? (
                                <>
                                    {data.title.replace('ELITE EXPLORERS', '')} <br className="hidden sm:inline" />
                                    <span className="text-brand-green">ELITE EXPLORERS</span>
                                </>
                            ) : (
                                data.title
                            )}
                        </h2>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-slate-600 text-xs sm:text-sm md:text-base max-w-sm font-normal leading-relaxed border-l-2 sm:border-l-4 border-brand-green pl-3 sm:pl-4 mt-1 md:mt-0"
                    >
                        {data.description}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {cards.map((cat, idx) => (
                        <motion.div
                            key={cat.title || idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.15 }}
                            className="group relative h-[360px] md:h-[400px] overflow-hidden rounded-2xl cursor-pointer shadow-sm hover:shadow-xl transition-all"
                        >
                            {/* Background Image */}
                            <img
                                src={cat.imageUrl || cat.image || "/prodact1.webp"}
                                alt={cat.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 group-hover:opacity-85" />

                            {/* Content */}
                            <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 flex flex-col justify-end h-full">
                                <Link
                                    to={cat.link || "/boys"}
                                    className="flex items-center text-white font-bold text-xs uppercase tracking-[0.2em] group/btn"
                                >
                                    Shop Now
                                    <div className="ml-2.5 w-7 h-7 md:w-8 md:h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover/btn:bg-brand-green group-hover/btn:border-brand-green transition-all duration-300">
                                        <ChevronRight size={15} className="text-white" />
                                    </div>
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Performance Stats */}
                <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-brand-green/10 pt-10">
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-brand-green/5 rounded-2xl text-brand-green border border-brand-green/10 shrink-0">
                            <Wind size={20} />
                        </div>
                        <div>
                            <h4 className="font-black text-brand-black uppercase text-xs tracking-wider mb-1">Aero-Breathe Fabric</h4>
                            <p className="text-brand-slate text-[11px] leading-relaxed">Proprietary organic cotton-blend that stays cool under the most intense pursuits.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-brand-green/5 rounded-2xl text-brand-green border border-brand-green/10 shrink-0">
                            <Shield size={20} />
                        </div>
                        <div>
                            <h4 className="font-black text-brand-black uppercase text-xs tracking-wider mb-1">Double-Shield Seams</h4>
                            <p className="text-brand-slate text-[11px] leading-relaxed">Reinforced with mountaineering-grade threading. Built to survive jumps and wild runs.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-brand-green/5 rounded-2xl text-brand-green border border-brand-green/10 shrink-0">
                            <Zap size={20} />
                        </div>
                        <div>
                            <h4 className="font-black text-brand-black uppercase text-xs tracking-wider mb-1">Flex-Action Tech</h4>
                            <p className="text-brand-slate text-[11px] leading-relaxed">Advanced 4-way stretch mapping that moves with the child, never against them.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExperienceHub;
