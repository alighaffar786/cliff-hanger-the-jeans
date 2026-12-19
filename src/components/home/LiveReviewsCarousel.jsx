import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

const LiveReviewsCarousel = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const carouselRef = useRef(null);

    useEffect(() => {
        const fetchReviews = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/reviews/public');
                const data = await res.json();
                if (data.success && data.data) {
                    setReviews(data.data.filter(review => review.rating >= 4)); // Only show good reviews
                }
            } catch (error) {
                console.error("Error fetching live reviews:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, []);

    // Auto-scroll functionality
    useEffect(() => {
        if (!reviews || reviews.length <= 1) return; // Only auto-scroll if there are multiple reviews

        const interval = setInterval(() => {
            if (carouselRef.current) {
                const { current } = carouselRef;
                // If we've reached near the end, smooth scroll back to start
                if (current.scrollLeft + current.clientWidth >= current.scrollWidth - 20) {
                    current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    // Otherwise scroll by approximately one card width
                    current.scrollBy({ left: 350, behavior: 'smooth' });
                }
            }
        }, 3000); // Scroll every 3 seconds

        return () => clearInterval(interval);
    }, [reviews]);

    const scroll = (direction) => {
        if (carouselRef.current) {
            const { current } = carouselRef;
            const scrollAmount = current.offsetWidth * 0.8;
            if (direction === 'left') {
                current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        }
    };

    if (loading) {
        return (
            <section className="py-12 bg-brand-offwhite border-y border-brand-green/10 flex justify-center items-center">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full border-4 border-brand-green/30 border-t-brand-green animate-spin mb-4" />
                    <p className="text-brand-slate text-xs font-bold uppercase tracking-widest">Loading Live Reviews...</p>
                </div>
            </section>
        );
    }

    if (!reviews || reviews.length === 0) return null;

    return (
        <section className="py-12 bg-white overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />
            
            <div className="container mx-auto px-4 md:px-12 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <h2 className="text-4xl md:text-5xl font-black text-brand-black uppercase tracking-tighter">
                        What Parents Are <span className="text-brand-green underline decoration-wavy underline-offset-8">Saying</span>
                    </h2>
                </div>
                
                <div className="hidden md:flex space-x-4">
                    <button
                        onClick={() => scroll('left')}
                        className="w-14 h-14 rounded-full border-2 border-brand-green/20 flex items-center justify-center text-brand-black hover:bg-brand-green hover:text-white transition-all hover:scale-110 active:scale-95"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => scroll('right')}
                        className="w-14 h-14 rounded-full border-2 border-brand-green/20 flex items-center justify-center text-brand-black hover:bg-brand-green hover:text-white transition-all hover:scale-110 active:scale-95"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            <div className="relative">
                <div 
                    ref={carouselRef}
                    className="flex overflow-x-auto scroll-smooth hide-scrollbar px-4 md:px-12 pb-8 md:pb-12 snap-x snap-mandatory gap-3 sm:gap-6"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review._id || index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="min-w-[240px] sm:min-w-[320px] md:min-w-[380px] w-[240px] sm:w-[320px] md:w-[380px] snap-center shrink-0"
                        >
                            <div className="relative p-[1.5px] rounded-2xl md:rounded-3xl group overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all">
                                {/* Inner Card Content */}
                                <div className="relative bg-white p-4 sm:p-6 rounded-[calc(1rem-1px)] flex flex-col justify-between z-10 h-full">
                                    <div>
                                        <div className="flex justify-between items-center mb-2.5 sm:mb-4">
                                            <div className="flex gap-0.5 sm:gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star 
                                                        key={i} 
                                                        size={14} 
                                                        className={`sm:w-4 sm:h-4 ${i < review.rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`} 
                                                    />
                                                ))}
                                            </div>
                                            <Quote size={20} className="sm:w-6 sm:h-6 text-slate-300" />
                                        </div>
                                        <p className="text-slate-800 text-xs sm:text-base font-medium leading-relaxed mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-4">
                                            "{review.reviewText || review.comment || review.review}"
                                        </p>
                                    </div>
                                    
                                    <div className="flex items-center gap-2.5 sm:gap-3 mt-auto border-t border-slate-100 pt-3 sm:pt-4">
                                        <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold text-xs sm:text-base shadow-sm">
                                            {(review.customerName || review.name || "A").charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-xs sm:text-sm uppercase tracking-tight flex items-center gap-1">
                                                {review.customerName || review.name || "Anonymous"}
                                                <CheckCircle2 size={12} className="text-brand-green sm:w-3.5 sm:h-3.5" />
                                            </h4>
                                            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-500">Verified Buyer</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
            
            <style>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                @keyframes spin-border {
                    100% { transform: rotate(360deg); }
                }
                .animate-spin-border {
                    animation: spin-border 4s linear infinite;
                }
            `}</style>
        </section>
    );
};

export default LiveReviewsCarousel;
