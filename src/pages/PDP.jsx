import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ShieldCheck, Truck, RefreshCw, ShoppingBag, Ruler, ChevronDown, Zap, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useParams, useNavigate } from 'react-router-dom';
import SizeFinder from '../components/common/SizeFinder';
import ProductCard from '../components/common/ProductCard';

const completeTheLookProducts = [
    { _id: '1', name: 'Adventure Graphic Tee', price: 1500, originalPrice: 2000, category: 'Boys', images: ['/prodact1.webp', '/prodact2.webp'], features: [] },
    { _id: '2', name: 'Explorer Denim Jacket', price: 4500, originalPrice: 5500, category: 'Boys', images: ['/prodact3.webp', '/prodact4.webp'], features: [] },
    { _id: '3', name: 'Canvas Sneakers', price: 2500, originalPrice: 3000, category: 'Boys', images: ['/prodact5.webp', '/prodact1.webp'], features: [] }
];

const PDP = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedSize, setSelectedSize] = useState('4-5Y');
    const [activeImage, setActiveImage] = useState(0);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    React.useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://reviews.cliffhangerthejeans.com/api/products/${id}`);
                const data = await res.json();
                if (data.success) {
                    setProduct(data.data);
                    if(data.data.sizes && data.data.sizes.length > 0) {
                        setSelectedSize(data.data.sizes[0]);
                    }
                }
            } catch (err) {
                console.error("Failed to fetch product", err);
            }
            setLoading(false);
        };
        fetchProduct();
    }, [id]);

    const handleBuyNow = () => {
        if (product) {
            addToCart(product, selectedSize);
            navigate('/checkout');
        }
    };

    if (loading) {
        return (
            <div className="pt-40 pb-24 text-center">
                <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-xs font-black uppercase tracking-widest text-slate-500">Loading Product Details...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="pt-40 pb-24 text-center">
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4">Product Not Found</h2>
                <button onClick={() => navigate('/boys')} className="bg-brand-black text-white px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest">
                    Continue Shopping
                </button>
            </div>
        );
    }

    const images = product.images && product.images.length > 0 
        ? product.images 
        : product.imageUrl 
        ? [product.imageUrl] 
        : ['/prodact1.webp', '/prodact2.webp'];

    const seed = (product._id || id || '1').toString().split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rating = product.rating || (4.7 + ((seed % 3) * 0.1)).toFixed(1);
    const reviewCount = product.reviewsCount || (18 + (seed % 65));

    return (
        <div className="pt-32 pb-24 bg-white">
            <div className="container mx-auto px-4 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Image Gallery */}
                    <div className="lg:col-span-7 space-y-4">
                        <div className="grid grid-cols-12 gap-4">
                            {/* Thumbnails (Desktop side bar) */}
                            <div className="col-span-2 hidden md:flex flex-col space-y-3">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${activeImage === i ? 'border-brand-green ring-2 ring-brand-green/20' : 'border-slate-100 hover:border-slate-300'}`}
                                    >
                                        <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                            {/* Main Display Image */}
                            <div className="col-span-12 md:col-span-10">
                                <div className="aspect-[3/4] rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 shadow-xl relative group">
                                    <motion.img
                                        key={activeImage}
                                        initial={{ opacity: 0, scale: 1.05 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.4 }}
                                        src={images[activeImage]}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <button className="absolute top-5 right-5 w-11 h-11 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-900 hover:bg-brand-green hover:text-white transition-all shadow-md">
                                        <Heart size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="space-y-3">
                            <div className="flex items-center gap-2">
                                <span className="bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-brand-green/20">
                                    {product.category || 'Kids'}
                                </span>
                                {(product.age || product.ageGroup) && (
                                    <span className="bg-slate-100 text-slate-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-slate-200">
                                        Age: {product.age || product.ageGroup}
                                    </span>
                                )}
                                <div className="flex items-center gap-1 text-xs font-bold text-slate-700 ml-2">
                                    <div className="flex text-amber-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>
                                    <span className="font-black ml-1">{rating}</span>
                                    <span className="text-slate-400 font-medium">({reviewCount} reviews)</span>
                                </div>
                            </div>

                            <h1 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none pt-1">
                                {product.name}
                            </h1>

                            <div className="flex items-center gap-4 pt-2">
                                <span className="text-3xl font-black text-brand-green">
                                    Rs. {product.price ? product.price.toLocaleString() : '10,000'}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-xl text-slate-400 line-through font-semibold">
                                        Rs. {product.originalPrice.toLocaleString()}
                                    </span>
                                )}
                                <span className="bg-red-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                                    Special Offer
                                </span>
                            </div>
                        </div>

                        <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium border-l-2 border-brand-green pl-4">
                            {product.description || 'Premium organic cotton-blend denim designed for durability, comfort, and everyday adventures.'}
                        </p>

                        {/* Size Selection */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-900">Select Fit Size</label>
                                <button className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 hover:text-brand-green transition-colors uppercase tracking-widest">
                                    <Ruler size={14} />
                                    <span>Size Guide</span>
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2.5">
                                {(product.sizes && product.sizes.length > 0 ? product.sizes : ['2-3Y', '3-4Y', '4-5Y', '5-6Y', '7-8Y', '9-10Y']).map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`py-3 px-5 border-2 font-black text-xs uppercase transition-all rounded-xl cursor-pointer ${selectedSize === size
                                            ? 'border-brand-green bg-brand-green text-white shadow-md'
                                            : 'border-slate-200 text-slate-700 hover:border-brand-green/60'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Size Finder AI */}
                        <SizeFinder />

                        {/* Add to Cart & Buy Now Action Buttons */}
                        <div className="space-y-3 pt-2">
                            <button
                                onClick={handleBuyNow}
                                className="w-full bg-brand-green hover:bg-emerald-700 text-white py-4 rounded-2xl font-black uppercase tracking-[0.25em] text-xs transition-all shadow-xl shadow-brand-green/20 flex items-center justify-center gap-2 group cursor-pointer"
                            >
                                <Zap size={18} className="fill-white" />
                                Buy Now (Direct Checkout)
                            </button>

                            <button
                                onClick={() => addToCart(product, selectedSize)}
                                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-black uppercase tracking-[0.25em] text-xs transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                            >
                                <ShoppingBag size={18} />
                                Add To Bag
                            </button>

                            <div className="flex items-center justify-center space-x-6 pt-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                <div className="flex items-center"><ShieldCheck size={16} className="mr-2 text-brand-green" /> 100% Quality Guaranteed</div>
                                <div className="flex items-center"><Truck size={16} className="mr-2 text-brand-green" /> Fast COD Shipping</div>
                            </div>
                            {/* Features Accordion */}
                            <div className="pt-8 border-t border-slate-100 space-y-4">
                                <div>
                                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-3 flex justify-between items-center">
                                        Product Specifications
                                        <ChevronDown size={16} />
                                    </h3>
                                    <ul className="grid grid-cols-2 gap-3">
                                        {(product.features && product.features.length > 0 ? product.features : ['Organic Cotton', 'Reinforced Knee Support', 'Flex-Action Waistband', 'Pre-washed Softness']).map(f => (
                                            <li key={f} className="flex items-center text-xs text-slate-600 font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-brand-green mr-2" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="pt-4 border-t border-slate-100">
                                    <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 flex justify-between items-center cursor-pointer hover:text-brand-green transition-colors">
                                        Shipping, Exchange & Returns
                                        <ChevronRight size={16} />
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Complete The Look Section */}
            <div className="container mx-auto px-4 md:px-12 mt-20">
                <div className="text-center mb-10">
                    <span className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-2 block">Curated Outfits</span>
                    <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">Complete The Look</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 max-w-5xl mx-auto">
                    {completeTheLookProducts.map((p, i) => (
                        <ProductCard key={p._id} product={p} index={i} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PDP;
