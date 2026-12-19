import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, CreditCard, Loader2, CheckCircle2 } from 'lucide-react';
import { toPng } from 'html-to-image';
import membershipBg from '../../assets/membership_bg_kids_climbing.png';

const MembershipSection = () => {
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [loading, setLoading] = useState(false);
    const [activeCard, setActiveCard] = useState(null);
    const cardRef = useRef(null);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleClaimAndDownload = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email) return alert('Please enter your name and email');
        
        setLoading(true);
        try {
            // 1. Call Backend API to fetch or create unique customer membership in database
            const res = await fetch('https://reviews.cliffhangerthejeans.com/api/membership/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerName: formData.name,
                    customerEmail: formData.email
                })
            });

            const result = await res.json();
            if (!result.success || !result.data) {
                throw new Error(result.message || 'Failed to issue membership card.');
            }

            const cardData = result.data;
            setActiveCard(cardData);

            // Wait brief tick for React state DOM re-render
            await new Promise((resolve) => setTimeout(resolve, 300));

            // 2. Generate high resolution downloadable image using html-to-image
            if (!cardRef.current) {
                throw new Error("Card element reference not ready.");
            }

            const dataUrl = await toPng(cardRef.current, { cacheBust: true, pixelRatio: 3 });

            // 3. Trigger PNG Download
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = `Cliffhanger_Membership_${cardData.cardId}.png`;
            document.body.appendChild(a);
            a.click();
            a.remove();

        } catch (error) {
            console.error("Membership Claim Error:", error);
            alert('Error: ' + error.message);
        }
        setLoading(false);
    };

    // Calculate dynamic values or fallback preview values
    const currentName = activeCard?.customerName || formData.name || 'YOUR NAME';
    const currentCardId = activeCard?.cardId || 'CHJ-XXXXXXXX';
    const currentCardNumber = activeCard?.cardNumber || '4455 XXXX XXXX XXXX';
    
    // Dynamic QR URL for scanner verification (Points to website verification route)
    const verificationUrl = `${window.location.origin}/verify-membership/${encodeURIComponent(currentCardId)}`;
    const qrCodeApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(verificationUrl)}`;

    return (
        <section className="py-16 md:py-20 bg-[#F7F6F2] text-slate-900 relative overflow-hidden border-y border-slate-200">
            {/* Background decorative elements */}
            <div className="absolute inset-0 bg-[url('/bg2.png')] bg-cover bg-center opacity-[0.03] pointer-events-none filter invert"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#F7F6F2] via-transparent to-[#F7F6F2] pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    {/* Left Column: Form & Info */}
                    <div className="lg:w-1/2 w-full space-y-5 text-left">
                        <motion.span 
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-brand-green font-black text-xs md:text-sm uppercase tracking-[0.5em] block"
                        >
                            Exclusive Access
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight text-slate-900"
                        >
                            Get Your Official <br/>
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-emerald-600">
                                Membership Card
                            </span>
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-600 text-sm md:text-base max-w-lg leading-relaxed font-medium"
                        >
                            Connect your email to receive your official database-registered VIP Membership Card with a unique Card Number & Scannable Verification QR Code.
                        </motion.p>

                        <motion.form 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            onSubmit={handleClaimAndDownload} 
                            className="space-y-4 max-w-md pt-2"
                        >
                            <div>
                                <input 
                                    type="text" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="YOUR FULL NAME" 
                                    className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green outline-none uppercase tracking-widest text-slate-900 placeholder-slate-400 transition-all shadow-sm"
                                    required
                                />
                            </div>
                            <div>
                                <input 
                                    type="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="YOUR EMAIL ADDRESS" 
                                    className="w-full bg-white border border-slate-200 rounded-xl px-5 py-3.5 text-sm focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green outline-none uppercase tracking-widest text-slate-900 placeholder-slate-400 transition-all shadow-sm"
                                    required
                                />
                            </div>
                            <button 
                                type="submit"
                                disabled={loading}
                                className="w-full bg-slate-900 text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-brand-green transition-all duration-300 disabled:opacity-50 group shadow-xl shadow-slate-900/10"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} className="group-hover:-translate-y-0.5 transition-transform" />}
                                {loading ? 'Registering & Generating...' : 'Claim & Download Card'}
                            </button>
                        </motion.form>
                    </div>

                    {/* Right Column: Responsive Dynamic Card Visual */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
                        whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="lg:w-1/2 w-full max-w-md mx-auto"
                    >
                        <div 
                             ref={cardRef}
                             className="relative w-full aspect-[1.6/1] rounded-2xl p-5 md:p-6 shadow-2xl overflow-hidden group/card border border-white/20 text-white flex flex-col justify-between" 
                             style={{ 
                                backgroundImage: `url(${membershipBg})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255,255,255,0.3)' 
                             }}
                        >
                            {/* Dark Gradient Overlay for optimal contrast */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/30 pointer-events-none"></div>

                            {/* Top Row Header */}
                            <div className="relative z-10 flex justify-between items-start">
                                {/* Scannable QR Code */}
                                <div className="p-1 bg-white rounded-lg shadow-md flex flex-col items-center shrink-0 border border-gray-200">
                                    <img 
                                        src={qrCodeApiUrl} 
                                        alt="Scan QR Code" 
                                        className="w-10 h-10 md:w-12 md:h-12 object-contain"
                                    />
                                    <span className="text-[5px] font-bold text-slate-900 tracking-tighter mt-0.5 uppercase">Scan Card</span>
                                </div>

                                {/* Logo & Card Type */}
                                <div className="text-right">
                                    <h3 className="font-black text-lg md:text-xl tracking-tighter uppercase text-white drop-shadow-md">
                                        CLIFFHANGER
                                    </h3>
                                    <span className="text-brand-green font-extrabold tracking-[0.25em] text-[8px] md:text-[9px] uppercase block">
                                        VIP Member
                                    </span>
                                </div>
                            </div>

                            {/* Middle & Bottom Info */}
                            <div className="relative z-10 space-y-3 pt-4">
                                {/* Card Number */}
                                <div>
                                    <p className="text-[7px] md:text-[8px] text-gray-400 font-bold uppercase tracking-widest mb-0.5">Card Number</p>
                                    <p className="font-mono font-black text-sm sm:text-base md:text-lg tracking-[0.12em] text-slate-100 drop-shadow">
                                        {currentCardNumber}
                                    </p>
                                </div>

                                {/* Card Holder & Card ID */}
                                <div className="flex justify-between items-end pt-1">
                                    <div>
                                        <p className="text-[7px] md:text-[8px] text-gray-400 font-bold uppercase tracking-widest">Card Holder</p>
                                        <p className="font-mono font-bold tracking-wider uppercase text-xs md:text-sm text-white truncate max-w-[170px] drop-shadow">
                                            {currentName}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[7px] md:text-[8px] text-gray-400 font-bold uppercase tracking-widest">Member ID</p>
                                        <p className="font-mono font-bold text-xs text-brand-green tracking-wider drop-shadow">
                                            {currentCardId}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default MembershipSection;
