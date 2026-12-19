import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, RefreshCcw, Banknote, Heart } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Ayesha M.",
        location: "Lahore",
        rating: 5,
        text: "The denim is so soft yet incredibly durable! My 8-year-old son practically lives in his Cliffhanger jeans.",
        product: "Explorer Denim"
    },
    {
        id: 2,
        name: "Fatima S.",
        location: "Karachi",
        rating: 5,
        text: "The AI size recommendation was spot on. Excellent customer service and super fast delivery.",
        product: "Active Stretch"
    },
    {
        id: 3,
        name: "Usman A.",
        location: "Islamabad",
        rating: 5,
        text: "Premium quality Pakistani brand! Jeans that easily survive my kids' wild outdoor adventures.",
        product: "Rugged Adventure"
    }
];

const badges = [
    { icon: <ShieldCheck size={18} />, text: "100% Premium Quality" },
    { icon: <RefreshCcw size={18} />, text: "Easy Exchange" },
    { icon: <Banknote size={18} />, text: "Cash on Delivery" },
    { icon: <Heart size={18} />, text: "Trusted Families" }
];

const CustomerTrustSection = () => {
    return (
        <section className="py-12 md:py-16 bg-white relative">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-8 md:mb-10">
                    <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-1 block">Happy Parents</span>
                    <h2 className="text-2xl md:text-3xl font-black text-brand-black uppercase tracking-tight">
                        Don't Just Take Our Word For It
                    </h2>
                </div>

                {/* Testimonials */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="bg-brand-offwhite p-5 md:p-6 rounded-2xl border border-gray-100/80 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex gap-1 mb-3">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} size={14} className="fill-brand-green text-brand-green" />
                                    ))}
                                </div>
                                <p className="text-gray-700 leading-relaxed mb-4 text-xs md:text-sm italic">
                                    "{testimonial.text}"
                                </p>
                            </div>
                            <div className="border-t border-gray-200/60 pt-3 flex justify-between items-center">
                                <div>
                                    <h4 className="font-bold text-slate-900 uppercase text-xs tracking-tight">{testimonial.name}</h4>
                                    <span className="text-[10px] text-gray-500">{testimonial.location}</span>
                                </div>
                                <span className="text-[10px] font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-2.5 py-0.5 rounded-full">
                                    {testimonial.product}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Badges */}
                <div className="bg-brand-black rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                        {badges.map((badge, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.3, delay: index * 0.08 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-10 h-10 rounded-xl bg-white/10 text-brand-green flex items-center justify-center mb-2 group-hover:bg-brand-green group-hover:text-white transition-all duration-300">
                                    {badge.icon}
                                </div>
                                <span className="text-white font-extrabold text-[11px] md:text-xs uppercase tracking-wider">
                                    {badge.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="mt-14 pt-10 border-t border-slate-100 max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                        <span className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-1 block">Help & Info</span>
                        <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight">Frequently Asked Questions</h3>
                    </div>
                    <div className="space-y-3">
                        {[
                            { q: "Are Cliffhanger jeans made from organic cotton?", a: "Yes! Our jeans are crafted using premium organic cotton and recycled materials that are soft on your child's skin and kinder to the environment." },
                            { q: "What sizes are available?", a: "We offer sizes ranging from 22 to 34 (covering ages 0-2Y, 3-5Y, 6-9Y, 10-14Y) with stretch fit and adjustable waistbands." },
                            { q: "Do you deliver across Pakistan?", a: "Yes, we provide free nationwide delivery across all major cities and towns in Pakistan with Cash on Delivery (COD)." },
                            { q: "How should kids denim be washed?", a: "Wash inside out in cold water with mild detergent. Avoid bleach and tumble dry low to preserve elasticity and wash color." },
                            { q: "Are your jeans suitable for school?", a: "Absolutely. Our stretch denim and reinforced stitching offer maximum flexibility and comfort for long school days and active play." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-200/60">
                                <h4 className="font-extrabold text-slate-900 text-xs md:text-sm uppercase tracking-tight mb-1.5">{faq.q}</h4>
                                <p className="text-slate-600 text-xs leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CustomerTrustSection;
