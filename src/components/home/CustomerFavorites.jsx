import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../common/ProductCard';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const CustomerFavorites = () => {
    const [bestsellers, setBestsellers] = useState([]);

    useEffect(() => {
        const fetchBestsellers = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/products');
                const data = await res.json();
                if (data.success) {
                    // Pick 4 products for customer favorites
                    setBestsellers(data.data.slice(0, 4));
                }
            } catch (err) {
                console.error("Failed to fetch bestsellers", err);
            }
        };
        fetchBestsellers();
    }, []);

    return (
        <section className="py-20 bg-white border-b border-slate-100">
            <div className="container mx-auto px-4 md:px-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                    <div>
                        <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 flex items-center gap-2">
                            <Sparkles size={14} /> Most Loved Pieces
                        </span>
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">
                            Customer Favorites
                        </h2>
                    </div>
                    <Link to="/collection" className="text-xs font-black uppercase tracking-widest text-brand-black hover:text-brand-green transition-colors border-b-2 border-brand-black hover:border-brand-green pb-1">
                        View All Favorites
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                    {bestsellers.map((product, idx) => (
                        <ProductCard key={product._id || product.id || idx} product={product} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CustomerFavorites;
