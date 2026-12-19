import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingBag, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const featuredClothes = [
    {
        id: 101,
        name: "Urban Explorer Cargo",
        category: "Boys",
        tag: "New",
        image: "/prodact1.webp",
        price: 3250,
        originalPrice: 3850,
        link: "/boys",
        size: '4-5Y'
    },
    {
        id: 102,
        name: "Daisy Dream Skinny",
        category: "Girls",
        tag: "Sale",
        image: "/prodact3.webp",
        price: 2150,
        originalPrice: 2850,
        link: "/girls",
        size: '4-5Y'
    },
    {
        id: 103,
        name: "Summit Peak Straight",
        category: "Boys",
        tag: "New",
        image: "/prodact2.webp",
        price: 2950,
        link: "/boys",
        size: '4-5Y'
    },
    {
        id: 104,
        name: "Rose Garden Jeggings",
        category: "Girls",
        tag: "New",
        image: "/prodact5.webp",
        price: 2450,
        link: "/girls",
        size: '4-5Y'
    },
    {
        id: 105,
        name: "Wild Frontier Denim",
        category: "Boys",
        tag: "Sale",
        image: "/prodact4.webp",
        price: 1950,
        originalPrice: 2450,
        link: "/collection",
        size: '4-5Y'
    }
];

const CollectionCarousel = () => {
    const { addToCart } = useCart();
    const [width, setWidth] = useState(0);
    const carousel = useRef();

    useEffect(() => {
        if (carousel.current) {
            setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
        }
    }, []);

    const scroll = (direction) => {
        const { current } = carousel;
        const scrollAmount = current.offsetWidth * 0.8;
        if (direction === 'left') {
            current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        } else {
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-12 mb-10 flex justify-between items-end">
                <div>
                    <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-4 block">Shop by category</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-brand-black uppercase tracking-tighter">
                        New Arrivals & <span className="text-brand-green underline decoration-wavy underline-offset-8">Sales</span>
                    </h2>
                </div>
                <div className="hidden md:flex space-x-4">
                    <button
                        onClick={() => scroll('left')}
                        className="w-12 h-12 rounded-full border border-brand-green/20 flex items-center justify-center text-brand-black hover:bg-brand-green hover:text-white transition-all shadow-sm"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-12 h-12 rounded-full border border-brand-green/20 flex items-center justify-center text-brand-black hover:bg-brand-green hover:text-white transition-all shadow-sm"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="relative group">
                <motion.div
                    ref={carousel}
                    className="flex overflow-x-hidden scroll-smooth transition-all pb-8"
                    whileTap={{ cursor: "grabbing" }}
                >
                    <motion.div
                        drag="x"
                        dragConstraints={{ right: 0, left: -width }}
                        className="flex px-4 md:px-12 space-x-6 cursor-grab"
                    >
                        {featuredClothes.map((item) => (
                            <motion.div
                                key={item.id}
                                className="min-w-[280px] md:min-w-[400px] group/card"
                            >
                                <div className="block relative overflow-hidden rounded-2xl aspect-[16/10] bg-brand-offwhite shadow-sm border border-brand-green/5">
                                    <Link to={item.link}>
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                                        />
                                    </Link>

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent opacity-90 pointer-events-none" />

                                    {/* Content */}
                                    <div className="absolute bottom-0 left-0 p-6 w-full text-white pointer-events-none">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">{item.category}</span>
                                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest ${item.tag === 'Sale' ? 'bg-red-500' : 'bg-brand-green'}`}>
                                                {item.tag}
                                            </span>
                                        </div>
                                        <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-1">{item.name}</h3>
                                        <div className="flex items-center space-x-3">
                                            <p className="text-sm font-bold">Rs. {item.price.toLocaleString()}</p>
                                            {item.originalPrice && (
                                                <p className="internal text-[10px] line-through text-white/50">Rs. {item.originalPrice.toLocaleString()}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <div className="absolute top-6 right-6 opacity-0 group-hover/card:opacity-100 transition-all transform translate-y-2 group-hover/card:translate-y-0 z-10">
                                        <button
                                            onClick={() => addToCart(item, item.size)}
                                            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-black shadow-xl hover:bg-brand-green hover:text-white transition-colors"
                                        >
                                            <Plus size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Mobile Progress Bar (Visual only) */}
            <div className="md:hidden container mx-auto px-4 mt-2">
                <div className="h-1 bg-brand-green/10 rounded-full w-full">
                    <div className="h-full bg-brand-green rounded-full w-1/3" />
                </div>
            </div>
        </section>
    );
};

export default CollectionCarousel;
