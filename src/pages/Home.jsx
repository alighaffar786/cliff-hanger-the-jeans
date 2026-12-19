import React, { useState, useEffect } from 'react';
import Hero from '../components/home/Hero';
import BrandStatement from '../components/home/BrandStatement';
import ShopByCategory from '../components/home/ShopByCategory';
import ProductCard from '../components/common/ProductCard';
import EditorialBanner from '../components/home/EditorialBanner';
import ShopByAge from '../components/home/ShopByAge';
import CustomerFavorites from '../components/home/CustomerFavorites';
import ExperienceHub from '../components/home/ExperienceHub';
import LookbookSection from '../components/home/LookbookSection';
import WhyParentsTrustUs from '../components/home/WhyParentsTrustUs';
import LiveReviewsCarousel from '../components/home/LiveReviewsCarousel';
import SocialGallery from '../components/home/SocialGallery';
import NewsletterSection from '../components/home/NewsletterSection';
import MembershipSection from '../components/home/MembershipSection';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    const [newArrivals, setNewArrivals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/products');
                const data = await res.json();
                if (data.success) {
                    // Show top 4 products as New Arrivals
                    setNewArrivals(data.data.slice(0, 4));
                }
            } catch (err) {
                console.error('Failed to fetch products', err);
            }
            setLoading(false);
        };
        fetchProducts();
    }, []);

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
        <div className="pt-0 bg-white">
            {/* 02 — HERO / NEW SEASON */}
            <Hero />

            {/* 03 — BRAND STATEMENT */}
            <BrandStatement />

            {/* 04 — SHOP BY CATEGORY */}
            <ShopByCategory />

            {/* LIVE REVIEWS CAROUSEL */}
            <LiveReviewsCarousel />

            {/* 05 — NEW ARRIVALS */}
            <section className="py-20 bg-white border-b border-slate-100">
                <div className="container mx-auto px-4 md:px-12">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 block">Fresh Drops</span>
                            <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter">New Arrivals</h2>
                        </div>
                        <Link to="/new-arrivals" className="hidden md:block border border-slate-900 text-slate-900 px-7 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all">
                            View All
                        </Link>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8"
                    >
                        {newArrivals.map((product, index) => (
                            <ProductCard key={product.id || product._id || index} product={product} index={index} />
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* 06 — FEATURED COLLECTION / EDITORIAL BANNER */}
            <EditorialBanner />

            {/* 07 — SHOP BY AGE */}
            <ShopByAge />

            {/* 08 — BESTSELLERS / CUSTOMER FAVORITES */}
            <CustomerFavorites />

            {/* 09 — BRAND STORY + QUALITY */}
            <ExperienceHub />

            {/* 10 — LOOKBOOK / STYLE STORIES */}
            <LookbookSection />

            {/* 11 — CUSTOMER BENEFITS / TRUST */}
            <WhyParentsTrustUs />

            {/* OFFICIAL MEMBERSHIP CARD SYSTEM */}
            <MembershipSection />

            {/* 13 — SOCIAL / INSTAGRAM STYLE GALLERY */}
            <SocialGallery />

            {/* 14 — NEWSLETTER / COMMUNITY */}
            <NewsletterSection />
        </div>
    );
};

export default Home;
