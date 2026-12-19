import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, ChevronRight, MapPin, Truck, CheckCircle } from 'lucide-react';

const TrackOrder = () => {
    const [orderId, setOrderId] = useState('');
    const [isTracked, setIsTracked] = useState(false);
    const [orderData, setOrderData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleTrack = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const cleanOrderId = encodeURIComponent(orderId.trim().replace(/^#/, ''));
            const res = await fetch(`https://reviews.cliffhangerthejeans.com/api/orders/track/${cleanOrderId}`);
            const data = await res.json();
            if (data.success) {
                setOrderData(data.data);
                setIsTracked(true);
            } else {
                setError(data.error || 'Order not found');
            }
        } catch (err) {
            setError('Failed to fetch tracking data');
        }
        setLoading(false);
    };

    return (
        <div className="pt-32 md:pt-40 pb-20 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-3xl">
                {!isTracked ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-brand-green/5"
                    >
                        <div className="text-center mb-10">
                            <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green mx-auto mb-6">
                                <Package size={32} />
                            </div>
                            <h1 className="text-3xl font-black text-brand-black uppercase tracking-tighter mb-4">Track Your Order</h1>
                            <p className="text-brand-slate text-sm font-medium">Enter your details below to see the journey of your denim.</p>
                        </div>

                        <form onSubmit={handleTrack} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate pl-2">Order Number</label>
                                <input
                                    type="text"
                                    placeholder="e.g. CH-12345"
                                    className="w-full bg-brand-offwhite border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-brand-green/20 outline-none"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    required
                                />
                            </div>
                            {error && <p className="text-red-500 text-xs font-bold uppercase tracking-widest text-center">{error}</p>}
                            <button disabled={loading} className="w-full bg-brand-green text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-black transition-colors shadow-lg shadow-brand-green/10 mt-4 disabled:opacity-50">
                                <Search size={18} />
                                {loading ? 'Finding...' : 'Find Order'}
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-8"
                    >
                        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-brand-green/5">
                            <div className="flex justify-between items-center mb-10 pb-10 border-b border-brand-offwhite">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-brand-slate mb-1">Status: {orderData?.status}</p>
                                    <h2 className="text-2xl font-black text-brand-black tracking-tight uppercase">Order #{orderData?.trackingNumber}</h2>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-bold text-brand-slate uppercase tracking-widest mb-1">Estimated Delivery</p>
                                    <p className="text-xl font-black text-brand-green uppercase tracking-tight">{new Date(orderData?.estimatedDelivery).toLocaleDateString()}</p>
                                </div>
                            </div>

                            {/* Tracking Timeline */}
                            <div className="space-y-8">
                                {[
                                    { status: 'Order Delivered', date: 'Upcoming', active: orderData?.status === 'Delivered', icon: CheckCircle },
                                    { status: 'Out for Delivery', date: 'Upcoming', active: orderData?.status === 'Shipped' || orderData?.status === 'Delivered', icon: MapPin },
                                    { status: 'In Transit', date: 'In progress', active: orderData?.status !== 'Pending', icon: Truck },
                                    { status: 'Order Confirmed', date: new Date(orderData?.createdAt).toLocaleDateString(), active: true, icon: Package },
                                ].map((step, i) => (
                                    <div key={i} className="flex gap-6 relative">
                                        {i !== 3 && (
                                            <div className={`absolute left-[19px] top-10 w-0.5 h-10 ${step.active ? 'bg-brand-green' : 'bg-brand-offwhite'}`} />
                                        )}
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-4 border-white shadow-md z-10 ${step.active ? 'bg-brand-green text-white' : 'bg-brand-offwhite text-brand-slate'}`}>
                                            <step.icon size={18} />
                                        </div>
                                        <div>
                                            <h4 className={`font-bold uppercase tracking-tight ${step.active ? 'text-brand-black' : 'text-brand-slate/50'}`}>{step.status}</h4>
                                            <p className="text-xs text-brand-slate font-medium">{step.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={() => { setIsTracked(false); setOrderData(null); }}
                            className="text-brand-slate text-sm font-bold flex items-center gap-2 mx-auto hover:text-brand-green transition-colors"
                        >
                            Track another order <ChevronRight size={16} />
                        </button>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;
