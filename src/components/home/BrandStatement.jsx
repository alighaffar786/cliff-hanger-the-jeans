import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BrandStatement = () => {
    const trustBadges = [
        { text: "Trusted by Parents", link: "/our-story" },
        { text: "Premium Quality Denim", link: "/our-story" },
        { text: "Organic Fabrics", link: "/our-story" },
        { text: "Comfort Fit", link: "/our-story" },
        { text: "Ethically Produced", link: "/our-story" },
        { text: "Free Delivery Nationwide", link: "/shipping-returns" },
        { text: "Secure Payments", link: "/our-story" }
    ];

    return (
        <section className="py-14 md:py-20 bg-white relative text-center overflow-hidden border-b border-slate-100">
            <div className="container mx-auto px-4 max-w-5xl">
                {/* Below Hero Trust Badges Strip */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-10 pb-8 border-b border-slate-100"
                >
                    {trustBadges.map((badge, idx) => (
                        <Link to={badge.link} key={idx} className="bg-slate-50 border border-slate-200/60 text-slate-700 hover:text-brand-green hover:border-brand-green/30 text-[10px] md:text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-xs transition-colors">
                            {badge.text}
                        </Link>
                    ))}
                </motion.div>

                <motion.span 
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-3 block"
                >
                    OUR PHILOSOPHY • EVERY CHILD IS A MOUNTAIN CLIMBER
                </motion.span>

                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-tight mb-6"
                >
                    Why Parents Choose <span className="text-brand-green">Cliffhanger Jeans</span>
                </motion.h2>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-slate-600 text-sm md:text-lg leading-relaxed font-medium mb-10 max-w-4xl mx-auto space-y-6 text-left md:text-center"
                >
                    <p>At Cliffhanger Jeans, we believe every child deserves clothing that combines comfort, durability, and confidence. We specialize in premium kids jeans for boys and girls, creating timeless denim designed for everyday adventures. Whether it's a day at school, a family outing, or outdoor play, our collections are made to keep up with active children while maintaining exceptional comfort and style.</p>
                    
                    <p>Crafted from carefully selected fabrics and finished with attention to detail, our kids denim collection offers the perfect balance of quality, flexibility, and modern design. From classic straight-fit jeans to stylish everyday essentials, every piece is created to provide long-lasting wear and a comfortable fit for growing kids.</p>
                    
                    <p>As a proudly growing kids fashion brand, Cliffhanger is committed to delivering premium clothing that parents can trust and children love to wear. Our focus on quality craftsmanship, durable materials, and contemporary designs ensures that every collection meets the highest standards.</p>
                    
                    <p>Proudly serving families across Pakistan, Cliffhanger combines premium quality with modern kids fashion to create denim that is built for everyday adventures. Discover the Cliffhanger difference and explore our range of boys' jeans, girls' jeans, and premium kidswear designed for comfort, confidence, and every adventure ahead.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 max-w-lg sm:max-w-none mx-auto"
                >
                    <Link to="/collection?category=boys" className="inline-flex items-center justify-center gap-2 bg-brand-black text-white px-5 py-2.5 sm:px-7 sm:py-3 rounded-full font-bold uppercase tracking-wider text-[11px] sm:text-xs hover:bg-brand-green transition-all shadow-sm">
                        Explore Boys Collection
                    </Link>
                    <Link to="/collection?category=girls" className="inline-flex items-center justify-center gap-2 bg-white border border-brand-black text-brand-black px-5 py-2.5 sm:px-7 sm:py-3 rounded-full font-bold uppercase tracking-wider text-[11px] sm:text-xs hover:bg-brand-black hover:text-white transition-all shadow-sm">
                        Shop Girls Jeans
                    </Link>
                    <Link to="/collection" className="inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-800 px-5 py-2.5 sm:px-7 sm:py-3 rounded-full font-bold uppercase tracking-wider text-[11px] sm:text-xs hover:bg-slate-200 transition-all shadow-sm">
                        Browse All Jeans →
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default BrandStatement;
