import React from 'react';
import { motion } from 'framer-motion';
import { Truck, RotateCcw, Package, HelpCircle, Globe } from 'lucide-react';

const ShippingReturns = () => {
    const sections = [
        {
            title: "Shipping Options",
            icon: Truck,
            content: "We offer several worldwide shipping options to suit your adventure needs. Standard delivery typically ranges from 3-5 business days, while Express shipping can get your denim to you within 48 hours."
        },
        {
            title: "Global Reach",
            icon: Globe,
            content: "Cliffhanger Jeans ships to over 50 countries. International shipping times vary based on destination and customs processing."
        },
        {
            title: "30-Day Returns",
            icon: RotateCcw,
            content: "Not the perfect fit? No problem. We accept returns of unworn items with tags attached within 30 days of purchase. Simply use our online portal to generate a prepaid shipping label."
        },
        {
            title: "Easy Exchanges",
            icon: Package,
            content: "Want to try a different size? Our exchange process is seamless. Once your return is scanned by the carrier, your exchange order will be processed immediately."
        }
    ];

    return (
        <div className="pt-32 md:pt-40 pb-20 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-4xl">
                <header className="mb-16 text-center">
                    <h1 className="text-4xl font-black text-brand-black uppercase tracking-tighter mb-4">Shipping & Returns</h1>
                    <p className="text-brand-slate font-medium">Everything you need to know about getting your gear and sending it back.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    {sections.map((section, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-8 rounded-3xl border border-brand-green/5 shadow-sm"
                        >
                            <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green mb-6">
                                <section.icon size={24} />
                            </div>
                            <h3 className="text-xl font-black text-brand-black uppercase tracking-tight mb-4">{section.title}</h3>
                            <p className="text-brand-slate text-sm leading-relaxed">{section.content}</p>
                        </motion.div>
                    ))}
                </div>

                <section className="bg-brand-black rounded-[2.5rem] p-10 md:p-16 text-white text-center">
                    <HelpCircle size={48} className="mx-auto mb-6 text-brand-green" />
                    <h2 className="text-2xl font-black uppercase tracking-tight mb-4">Still have questions?</h2>
                    <p className="text-white/50 text-sm mb-8">Our support team is ready to help you with any shipping or return inquiry.</p>
                    <a href="/contact-us" className="inline-block bg-brand-green text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-brand-green transition-all">
                        Contact Support
                    </a>
                </section>
            </div>
        </div>
    );
};

export default ShippingReturns;
