import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const defaultAgeCategories = [
    {
        id: 1,
        title: "2-4 Years",
        subtitle: "Toddler Adventures",
        imageUrl: "/prodactbyage/pic 10.png",
        link: "/collection?age=2-4"
    },
    {
        id: 2,
        title: "5-7 Years",
        subtitle: "Little Explorers",
        imageUrl: "/prodactbyage/pic 11.png",
        link: "/collection?age=5-7"
    },
    {
        id: 3,
        title: "8-10 Years",
        subtitle: "Active Juniors",
        imageUrl: "/prodactbyage/pic 12.png",
        link: "/collection?age=8-10"
    },
    {
        id: 4,
        title: "11-14 Years",
        subtitle: "Teen Trends",
        imageUrl: "/prodactbyage/pic 13.png",
        link: "/collection?age=11-14"
    }
];

const ShopByAge = () => {
    const [data, setData] = useState({
        subtitle: "Categories",
        title: "Shop By Age",
        cards: defaultAgeCategories
    });

    useEffect(() => {
        // First check localStorage for immediate updates
        try {
            const savedLocal = localStorage.getItem('cliffhanger_home_sections');
            if (savedLocal) {
                const parsed = JSON.parse(savedLocal);
                if (parsed.shop_by_age) {
                    setData(prev => ({
                        ...prev,
                        ...parsed.shop_by_age,
                        cards: parsed.shop_by_age.cards || prev.cards
                    }));
                }
            }
        } catch (e) { }

        // Fetch from API
        const fetchRemote = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/home-sections/shop_by_age');
                const result = await res.json();
                if (result.success && result.data) {
                    setData({
                        subtitle: result.data.subtitle || "Categories",
                        title: result.data.title || "Shop By Age",
                        cards: result.data.cards && result.data.cards.length > 0 ? result.data.cards : defaultAgeCategories
                    });
                }
            } catch (err) {
                console.log("Loading ShopByAge with local cache");
            }
        };
        fetchRemote();
    }, []);

    const cards = data.cards && data.cards.length > 0 ? data.cards : defaultAgeCategories;

    return (
        <section className="py-12 md:py-20 bg-brand-offwhite">
            <div className="container mx-auto px-4 md:px-12">
                <div className="flex justify-between items-end mb-8 md:mb-12">
                    <div>
                        <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-2 block">{data.subtitle || "Categories"}</span>
                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-brand-black uppercase tracking-tight">
                            {data.title || "Shop By Age"}
                        </h2>
                    </div>
                </div>

                {/* 2 columns on mobile (grid-cols-2) and 4 on desktop (lg:grid-cols-4) */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
                    {cards.map((category, index) => (
                        <Link to={category.link || `/collection?age=${category.title?.replace(' Years', '')}`} key={index}>
                            <motion.div
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group relative rounded-xl sm:rounded-2xl overflow-hidden aspect-[4/5] bg-white cursor-pointer shadow-sm hover:shadow-lg transition-all"
                            >
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                                <img
                                    src={category.imageUrl || category.image || `/prodactbyage/pic ${10 + (index % 4)}.png`}
                                    alt={category.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />

                                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 z-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                                    <h3 className="text-sm sm:text-2xl font-bold text-white uppercase tracking-tight mb-0.5 sm:mb-1">
                                        {category.title}
                                    </h3>
                                    <p className="text-brand-green font-medium text-[10px] sm:text-xs tracking-wider uppercase">
                                        {category.subtitle}
                                    </p>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ShopByAge;
