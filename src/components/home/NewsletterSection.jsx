import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

const NewsletterSection = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (email) {
            setLoading(true);
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/subscribers/subscribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email })
                });
                
                const data = await res.json();
                if (data.success) {
                    setSubscribed(true);
                    setEmail('');
                } else {
                    alert(data.error || 'Failed to subscribe');
                }
            } catch (error) {
                alert('Network error. Please try again.');
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <section className="py-20 bg-brand-offwhite relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-3xl text-center">
                <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-full flex items-center justify-center mx-auto mb-6">
                    <Mail size={24} />
                </div>

                <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 block">
                    Join The Family
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter mb-4">
                    Be First To Discover New Collections
                </h2>
                <p className="text-slate-600 text-sm md:text-base font-medium mb-8 max-w-lg mx-auto leading-relaxed">
                    Subscribe for exclusive drops, early sale access, family style guides, and 10% off your first adventure order.
                </p>

                {subscribed ? (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-6 rounded-2xl flex items-center justify-center gap-3 font-bold text-sm">
                        <CheckCircle2 size={20} /> Thank you for subscribing! Check your inbox for your 10% off code.
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address" 
                            className="flex-1 px-5 py-4 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-green text-sm text-slate-900 placeholder-slate-400"
                        />
                        <button 
                            type="submit"
                            className="bg-brand-black hover:bg-brand-green text-white py-4 px-8 rounded-xl font-extrabold uppercase tracking-widest text-xs transition-colors flex items-center justify-center gap-2 shrink-0 shadow-md"
                        >
                            Join <ArrowRight size={16} />
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
};

export default NewsletterSection;
