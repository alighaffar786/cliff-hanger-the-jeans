import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        { 
            image: "/Golden-Hour Streamside Adventure.webp", 
            alt: "Cliffhanger Golden-Hour Streamside Adventure",
            subtitle: "By Cliffhanger Jeans",
            title: <>Premium Kids Jeans <br className="hidden md:block" /> for Boys & Girls</>,
            desc: "Discover premium denim made for adventure. Comfortable, durable jeans designed for active kids aged 2–14."
        },
        { 
            image: "/Golden-Hour Streamside Splash.webp", 
            alt: "Cliffhanger Golden-Hour Streamside Splash",
            subtitle: "Unmatched Durability",
            title: <>Built For Every <br className="hidden md:block" /> Outdoor Adventure</>,
            desc: "Flexible, ultra-stretch and reinforced denim that moves with your child wherever they explore."
        },
        { 
            image: "/Golden-Hour Streamside Splashing.webp", 
            alt: "Cliffhanger Golden-Hour Streamside Splashing",
            subtitle: "New Season Collection",
            title: <>Comfort Meets <br className="hidden md:block" /> Authentic Style</>,
            desc: "Crafted with breathable cotton blends for all-day play, style, and effortless confidence."
        }
    ];

    // Preload slides images immediately so transitions are instant even on slow 3G/4G
    useEffect(() => {
        slides.forEach((s) => {
            const img = new Image();
            img.src = s.image;
        });
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5500);
        return () => clearInterval(timer);
    }, [slides.length]);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <section className="relative w-full aspect-[16/9] sm:aspect-auto sm:h-[80vh] md:h-screen overflow-hidden bg-black flex items-center">
            {/* Image Slider */}
            <div className="absolute inset-0 w-full h-full">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                        <img
                            src={slides[currentSlide].image}
                            alt={slides[currentSlide].alt}
                            loading={currentSlide === 0 ? "eager" : "lazy"}
                            fetchPriority={currentSlide === 0 ? "high" : "auto"}
                            decoding="async"
                            className="h-full w-full object-contain sm:object-cover sm:object-center select-none"
                        />
                        {/* Soft Gradient for text readability without obscuring full image */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent" />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Content Overlay: Mobile par bilkul chhota compact, sides se cut nahi hoga */}
            <div className="relative z-20 w-full px-3 sm:px-12 md:px-20 max-w-7xl mx-auto flex flex-col justify-center items-start text-left">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="max-w-[65%] sm:max-w-xl"
                    >
                        <span className="inline-block px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/20 backdrop-blur-md text-white font-medium text-[7px] sm:text-[10px] md:text-xs uppercase tracking-widest mb-1 sm:mb-2">
                            {slides[currentSlide].subtitle}
                        </span>

                        <h1 className="text-xs sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-1 sm:mb-2 leading-tight drop-shadow-md">
                            {slides[currentSlide].title}
                        </h1>

                        <p className="text-white/85 text-[8px] sm:text-xs md:text-base font-normal mb-2 sm:mb-5 leading-tight sm:leading-relaxed max-w-xs sm:max-w-md line-clamp-2 sm:line-clamp-none drop-shadow-sm">
                            {slides[currentSlide].desc}
                        </p>

                        <div className="flex items-center gap-1.5 sm:gap-3">
                            <Link 
                                to="/collection?category=boys" 
                                className="bg-white text-black px-2.5 py-1 sm:px-5 sm:py-2 rounded-full font-bold uppercase tracking-wider text-[7px] sm:text-[10px] md:text-xs hover:bg-neutral-200 transition-all shadow"
                            >
                                Shop Boys
                            </Link>
                            <Link 
                                to="/collection?category=girls" 
                                className="bg-black/50 backdrop-blur-md border border-white/50 text-white px-2.5 py-1 sm:px-5 sm:py-2 rounded-full font-bold uppercase tracking-wider text-[7px] sm:text-[10px] md:text-xs hover:bg-white hover:text-black transition-all shadow"
                            >
                                Shop Girls
                            </Link>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Subtle Navigation Dots */}
            <div className="absolute bottom-2 sm:bottom-6 md:bottom-10 left-3 sm:left-12 md:left-20 z-30 flex items-center space-x-1 sm:space-x-2">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`h-1 sm:h-1.5 md:h-2 transition-all duration-300 rounded-full cursor-pointer ${
                            currentSlide === i 
                                ? 'w-4 sm:w-7 md:w-9 bg-white shadow-lg' 
                                : 'w-1 sm:w-1.5 md:w-2 bg-white/40 hover:bg-white/70'
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                    />
                ))}
            </div>

            {/* Navigation Arrows */}
            <div className="absolute bottom-2 sm:bottom-6 md:bottom-10 right-2 sm:right-10 md:right-16 z-30 flex space-x-1.5 sm:space-x-2">
                <button
                    onClick={prevSlide}
                    className="w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all cursor-pointer shadow"
                    aria-label="Previous Slide"
                >
                    <ChevronLeft size={11} className="sm:hidden" />
                    <ChevronLeft size={16} className="hidden sm:block md:hidden" />
                    <ChevronLeft size={20} className="hidden md:block" />
                </button>
                <button
                    onClick={nextSlide}
                    className="w-5 h-5 sm:w-8 sm:h-8 md:w-12 md:h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all cursor-pointer shadow"
                    aria-label="Next Slide"
                >
                    <ChevronRight size={11} className="sm:hidden" />
                    <ChevronRight size={16} className="hidden sm:block md:hidden" />
                    <ChevronRight size={20} className="hidden md:block" />
                </button>
            </div>
        </section>
    );
};

export default Hero;
