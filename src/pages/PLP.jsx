import React, { useState, useEffect } from 'react';
import ProductCard from '../components/common/ProductCard';
import { Filter, ChevronDown, LayoutGrid, List, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const PLP = ({ title = "New Arrivals", description = "Discover the latest in premium kids adventure-wear. Built tough for the explorers of tomorrow.", filterCategory }) => {
    const [filterOpen, setFilterOpen] = useState(false);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/products');
                const data = await res.json();
                if (data.success) {
                    setProducts(data.data);
                }
            } catch (err) {
                console.error("Failed to fetch products", err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const location = window.location;
    const searchParams = new URLSearchParams(window.location.search);
    const ageParam = searchParams.get('age'); // e.g. "2-4", "5-7", "8-10", "11-14"

    const isAgeMatch = (productAge, requestedAgeParam) => {
        if (!requestedAgeParam) return true;
        if (!productAge) return false;

        const pAgeStr = String(productAge).toLowerCase().trim();
        const paramStr = String(requestedAgeParam).toLowerCase().trim();

        // Direct substring check e.g. "2-4" in "2-4 Years" or "2-4" === "2-4"
        if (pAgeStr.includes(paramStr)) return true;

        // Parse target range from param like "2-4" -> min: 2, max: 4
        const paramRangeMatch = paramStr.match(/(\d+)\s*[-to]+\s*(\d+)/i);
        let minTarget = 0, maxTarget = 99;
        if (paramRangeMatch) {
            minTarget = parseInt(paramRangeMatch[1], 10);
            maxTarget = parseInt(paramRangeMatch[2], 10);
        } else {
            const singleVal = parseInt(paramStr, 10);
            if (!isNaN(singleVal)) {
                minTarget = singleVal;
                maxTarget = singleVal;
            }
        }

        // Parse numbers from product age
        // e.g. "3", "3 Years", "3-5", "2-4 Years"
        const rangeMatch = pAgeStr.match(/(\d+)\s*[-to]+\s*(\d+)/i);
        if (rangeMatch) {
            const prodMin = parseInt(rangeMatch[1], 10);
            const prodMax = parseInt(rangeMatch[2], 10);
            // Check overlap
            return (prodMin <= maxTarget && prodMax >= minTarget);
        }

        const singleMatch = pAgeStr.match(/(\d+)/);
        if (singleMatch) {
            const prodAge = parseInt(singleMatch[1], 10);
            return prodAge >= minTarget && prodAge <= maxTarget;
        }

        return false;
    };

    let filteredProducts = products;
    if (filterCategory) {
        filteredProducts = filteredProducts.filter(p => p.category === filterCategory);
    } else if (title === "Sale") {
        filteredProducts = filteredProducts.filter(p => p.discount || p.originalPrice);
    }

    if (ageParam) {
        filteredProducts = filteredProducts.filter(p => isAgeMatch(p.age || p.ageGroup, ageParam));
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="pt-32 md:pt-40 pb-24 min-h-screen bg-brand-offwhite">
            <div className="container mx-auto px-4 md:px-12">
                {/* Breadcrumbs */}
                <div className="flex items-center space-x-2 text-xs text-brand-slate mb-8 uppercase tracking-widest font-medium">
                    <a href="/" className="hover:text-brand-green">Home</a>
                    <span>/</span>
                    <span className="text-brand-black font-bold">{title}</span>
                </div>

                {/* Page Title */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <h1 className="text-5xl md:text-7xl font-black text-brand-black uppercase tracking-tighter mb-4">
                            {ageParam ? `Age: ${ageParam} Years` : title}
                        </h1>
                        <p className="text-brand-slate max-w-lg">
                            {ageParam ? `Curated fits and durable denim specially sized for ${ageParam} years.` : description}
                        </p>
                    </div>
                    <div className="flex items-center space-x-4 border-t border-brand-green/10 pt-6 md:pt-0 md:border-t-0">
                        <span className="text-xs font-black uppercase tracking-widest text-brand-slate">{filteredProducts.length} Products Found</span>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="flex items-center justify-between border-y border-brand-green/10 py-6 mb-12">
                    <button
                        onClick={() => setFilterOpen(!filterOpen)}
                        className="flex items-center space-x-2 text-xs font-black uppercase tracking-[0.2em] text-brand-black hover:text-brand-green transition-colors"
                    >
                        <Filter size={16} />
                        <span>Filters</span>
                    </button>

                    <div className="flex items-center space-x-8">
                        <div className="hidden md:flex items-center space-x-4">
                            <button className="text-brand-black"><LayoutGrid size={18} /></button>
                            <button className="text-brand-slate/40"><List size={18} /></button>
                        </div>
                        <button className="flex items-center space-x-2 text-xs font-black uppercase tracking-[0.2em] text-brand-black">
                            <span>Sort By</span>
                            <ChevronDown size={14} />
                        </button>
                    </div>
                </div>

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
                    >
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </motion.div>
                ) : (
                    <div className="py-20 text-center">
                        <p className="text-brand-slate font-bold uppercase tracking-widest">No products found in this territory.</p>
                    </div>
                )}

                {/* Pagination Placeholder */}
                {filteredProducts.length > 0 && (
                    <div className="mt-24 flex justify-center">
                        <button className="bg-brand-black text-white px-12 py-5 font-black uppercase tracking-[0.3em] text-[10px] hover:bg-brand-green transition-all shadow-xl">
                            Load More Adventure
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PLP;
