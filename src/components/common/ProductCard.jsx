import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Eye, Heart, Plus, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [selectedSize, setSelectedSize] = useState('4-5Y');
    const { addToCart } = useCart();

    const sizes = ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '7-8Y'];
    const defaultImages = ['/prodact1.webp', '/prodact2.webp', '/prodact3.webp', '/prodact4.webp'];
    
    // Primary and Secondary image for hover effect
    const primaryImage = product.images?.[0] || product.imageUrl || product.image || (index !== undefined ? defaultImages[index % defaultImages.length] : '/prodact5.webp');
    const secondaryImage = product.images?.[1] || null;

    // Generate unique, realistic star rating & reviews per product (e.g., 4.7 to 5.0 rating & 12 to 88 reviews)
    const seed = (product._id || product.id || index || '1').toString().split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rating = product.rating || (4.6 + ((seed % 4) * 0.1)).toFixed(1);
    const reviewCount = product.reviewsCount || (12 + (seed % 76));

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group"
        >
            <div className="relative aspect-[3/4] bg-white rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <Link to={`/product/${product._id || product.id}`} className="block w-full h-full relative">
                    {/* Badges */}
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                        {(product.isNew || product.isNewProduct || product.isNewArrival) && (
                            <span className="bg-brand-green text-white text-[9px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">New</span>
                        )}
                        {product.discount && (
                            <span className="bg-red-500 text-white text-[9px] font-bold px-3 py-1 uppercase tracking-widest rounded-full">-{product.discount}%</span>
                        )}
                    </div>

                    {/* Favorite Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                        className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-brand-black hover:bg-brand-green hover:text-white transition-all opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0"
                    >
                        <Heart size={16} />
                    </button>

                    {/* Primary Image */}
                    <img
                        src={primaryImage}
                        alt={product.name}
                        className={`w-full h-full object-cover transition-all duration-700 ${
                            secondaryImage ? 'group-hover:opacity-0 group-hover:scale-105' : 'group-hover:scale-110'
                        }`}
                    />

                    {/* Secondary Image (Hover Effect) */}
                    {secondaryImage && (
                        <img
                            src={secondaryImage}
                            alt={`${product.name} - Hover`}
                            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-all duration-700 scale-105 group-hover:scale-100"
                        />
                    )}
                </Link>

                {/* Quick Actions Overlay (Desktop) */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-black/90 via-brand-black/50 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 hidden md:block z-20">
                    <div className="space-y-2">
                        <div className="flex flex-wrap gap-1.5 justify-center mb-1">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setSelectedSize(size);
                                    }}
                                    className={`text-[9px] font-bold px-2 py-1 rounded transition-all ${selectedSize === size
                                        ? 'bg-brand-green text-white'
                                        : 'bg-white/20 text-white hover:bg-white hover:text-brand-black'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        
                        <div className="grid grid-cols-2 gap-2 pt-1">
                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    addToCart(product, selectedSize);
                                }}
                                className="w-full bg-white text-brand-black py-2.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider flex items-center justify-center hover:bg-brand-green hover:text-white transition-colors"
                            >
                                <Plus size={12} className="mr-1" />
                                Add Bag
                            </button>
                            <Link
                                to={`/product/${product._id || product.id}`}
                                className="w-full bg-brand-green text-white py-2.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider flex items-center justify-center hover:bg-white hover:text-brand-black transition-colors"
                            >
                                <Eye size={12} className="mr-1" />
                                Details
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Mobile Quick Add */}
                <div className="md:hidden absolute bottom-4 right-4 z-10">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(product, selectedSize);
                        }}
                        className="w-10 h-10 rounded-full bg-brand-green text-white flex items-center justify-center shadow-lg"
                    >
                        <Plus size={20} />
                    </button>
                </div>
            </div>

            {/* Product Info (Clean Structured 2-Column Row Layout) */}
            <div className="pt-2">
                <Link to={`/product/${product._id || product.id}`} className="block space-y-1.5">
                    {/* Top Row: Title (Left) + Stars Rating (Right) */}
                    <div className="flex items-center justify-between gap-2">
                        <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-tight group-hover:text-brand-green transition-colors leading-tight truncate flex-1">
                            {product.name}
                        </h3>
                        <div className="flex items-center gap-1 shrink-0 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                            <Star size={10} className="fill-amber-400 text-amber-400" />
                            <span className="text-[11px] font-black text-slate-800">{rating}</span>
                            <span className="text-[9px] font-bold text-slate-400">({reviewCount})</span>
                        </div>
                    </div>

                    {/* Bottom Row: Category (Left) + Price (Right) */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">
                            {product.category || 'Kids'} • {product.color || 'Denim'}
                        </p>
                        <div className="flex items-center gap-1.5 shrink-0">
                            <span className="font-black text-brand-green text-sm md:text-base">
                                Rs. {product.price ? product.price.toLocaleString() : '10,000'}
                            </span>
                            {product.originalPrice && (
                                <span className="text-slate-400 line-through text-[10px] font-semibold">
                                    Rs. {product.originalPrice.toLocaleString()}
                                </span>
                            )}
                        </div>
                    </div>
                </Link>
            </div>
        </motion.div>
    );
};

export default ProductCard;
