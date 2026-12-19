import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const defaultCategories = [
    {
        title: "Boys Collection",
        subtitle: "RUGGED & ADVENTURE READY",
        imageUrl: "/prodact1.webp",
        link: "/boys"
    },
    {
        title: "Girls Collection",
        subtitle: "CHIC & ACTIVE FREEDOM",
        imageUrl: "/prodact3.webp",
        link: "/girls"
    },
    {
        title: "Baby Essentials",
        subtitle: "ULTRA SOFT & SAFE",
        imageUrl: "/prodact5.webp",
        link: "/collection"
    },
    {
        title: "Denim & Accessories",
        subtitle: "COMPLETE THE LOOK",
        imageUrl: "/prodact4.webp",
        link: "/collection"
    }
];

const ShopByCategory = () => {
    const [data, setData] = useState({
        subtitle: "Curated Styles",
        title: "Shop By Category",
        cards: defaultCategories
    });

    useEffect(() => {
        // First check localStorage for immediate updates
        try {
            const savedLocal = localStorage.getItem('cliffhanger_home_sections');
            if (savedLocal) {
                const parsed = JSON.parse(savedLocal);
                if (parsed.shop_by_category) {
                    setData(prev => ({
                        ...prev,
                        ...parsed.shop_by_category,
                        cards: parsed.shop_by_category.cards || prev.cards
                    }));
                }
            }
        } catch (e) {}

        // Fetch from API
        const fetchRemote = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/home-sections/shop_by_category');
                const result = await res.json();
                if (result.success && result.data) {
                    setData({
                        subtitle: result.data.subtitle || "Curated Styles",
                        title: result.data.title || "Shop By Category",
                        cards: result.data.cards && result.data.cards.length > 0 ? result.data.cards : defaultCategories
                    });
                }
            } catch (err) {
                console.log("Loading ShopByCategory with local cache");
            }
        };
        fetchRemote();
    }, []);

    const cards = data.cards && data.cards.length > 0 ? data.cards : defaultCategories;

    return (
        <section className="py-20 bg-brand-offwhite border-b border-slate-100">
            <div className="container mx-auto px-4 md:px-12">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 block">{data.subtitle || "Curated Styles"}</span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">{data.title || "Shop By Category"}</h2>
                    </div>
                    <Link to="/collection" className="hidden md:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-900 hover:text-brand-green transition-colors">
                        Explore All <ArrowUpRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {cards.map((cat, idx) => (
                        <Link to={cat.link || "/collection"} key={idx} className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm bg-white border border-slate-200/60 block">
                            <img 
                                src={cat.imageUrl || cat.image || "/prodact1.webp"} 
                                alt={cat.title} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
                            
                            <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 text-white flex flex-col justify-end">
                                <span className="inline-flex items-center text-[10px] md:text-xs font-bold uppercase tracking-widest text-white group-hover:text-brand-green transition-colors">
                                    Shop Now <ArrowUpRight size={14} className="ml-1" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopByCategory;
