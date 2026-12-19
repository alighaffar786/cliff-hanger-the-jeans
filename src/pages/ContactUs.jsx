import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Instagram, Twitter, Facebook } from 'lucide-react';

const ContactUs = () => {
    return (
        <div className="pt-32 md:pt-40 pb-20 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Left side: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:w-2/5 space-y-12"
                    >
                        <div>
                            <span className="text-brand-green font-black tracking-[0.3em] uppercase text-xs mb-4 block">Get in touch</span>
                            <h1 className="text-5xl font-black text-brand-black uppercase tracking-tighter mb-8 leading-none">
                                Adventure is <br /><span className="text-brand-green">Calling</span>
                            </h1>
                            <p className="text-brand-slate font-medium text-lg leading-relaxed">
                                Have questions about our denim or need help with an order? Our crew is standing by to help you gear up for your next journey.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-sm border border-brand-green/5 shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-widest text-brand-slate mb-2">Adventure HQ</h4>
                                    <p className="text-brand-black font-bold">123 Peak Avenue, Summit Valley<br />CO 80202, United States</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-sm border border-brand-green/5 shrink-0">
                                    <Mail size={22} />
                                </div>
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-widest text-brand-slate mb-2">Support Email</h4>
                                    <p className="text-brand-black font-bold">gear@cliffhangerjeans.com</p>
                                </div>
                            </div>
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-sm border border-brand-green/5 shrink-0">
                                    <Phone size={22} />
                                </div>
                                <div>
                                    <h4 className="text-xs font-black uppercase tracking-widest text-brand-slate mb-2">Call the Crew</h4>
                                    <p className="text-brand-black font-bold">+1 (800) DENIM-HQ</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 flex gap-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-12 h-12 bg-brand-black text-white rounded-2xl flex items-center justify-center hover:bg-brand-green transition-all shadow-lg">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right side: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:w-3/5"
                    >
                        <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-2xl border border-brand-green/5 relative overflow-hidden">
                            {/* Decorative background element */}
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl" />

                            <form className="space-y-8 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate pl-2">Full Name</label>
                                        <input type="text" className="w-full bg-brand-offwhite/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-brand-green/20 outline-none" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate pl-2">Email Address</label>
                                        <input type="email" className="w-full bg-brand-offwhite/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-brand-green/20 outline-none" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate pl-2">Subject</label>
                                    <select className="w-full bg-brand-offwhite/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-brand-green/20 outline-none appearance-none">
                                        <option>Order Inquiry</option>
                                        <option>Returns & Exchanges</option>
                                        <option>Collaborations</option>
                                        <option>Feedback</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate pl-2">Message</label>
                                    <textarea rows="4" className="w-full bg-brand-offwhite/50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-brand-green/20 outline-none resize-none" required h-32></textarea>
                                </div>
                                <button className="bg-brand-black text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-brand-green transition-all shadow-xl shadow-brand-green/10">
                                    Send Message
                                    <Send size={16} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
