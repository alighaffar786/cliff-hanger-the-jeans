import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, CheckCircle2, XCircle, CreditCard, ArrowLeft, Loader2 } from 'lucide-react';

const VerifyMembership = () => {
    const { cardId } = useParams();
    const [membership, setMembership] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCard = async () => {
            try {
                const res = await fetch(`https://reviews.cliffhangerthejeans.com/api/membership/${cardId}`);
                const data = await res.json();
                if (data.success) {
                    setMembership(data.data);
                } else {
                    setError(data.message || 'Membership card not found');
                }
            } catch (err) {
                setError('Failed to connect to verification server');
            }
            setLoading(false);
        };
        fetchCard();
    }, [cardId]);

    return (
        <div className="min-h-screen pt-36 pb-20 bg-brand-offwhite flex items-center justify-center px-4">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl max-w-lg w-full border border-gray-100 text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 right-0 h-3 bg-brand-green"></div>

                <div className="mb-6">
                    <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest mb-6">
                        <ArrowLeft size={16} /> Back to Store
                    </Link>
                    
                    {loading ? (
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                            <Loader2 size={32} className="animate-spin text-brand-green" />
                        </div>
                    ) : error ? (
                        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                            <XCircle size={36} />
                        </div>
                    ) : (
                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                            <CheckCircle2 size={36} />
                        </div>
                    )}
                </div>

                {loading ? (
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Verifying Membership Card...</p>
                ) : error ? (
                    <div>
                        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">Invalid Membership</h2>
                        <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-6">{error}</p>
                        <p className="text-slate-500 text-sm">This QR code or Membership ID does not match any official record in Cliffhanger Jeans database.</p>
                    </div>
                ) : (
                    <div>
                        <span className="bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand-green/20 mb-3 inline-block">
                            Verified Official Member
                        </span>
                        <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-6">
                            {membership.customerName}
                        </h2>

                        <div className="bg-slate-900 text-white rounded-2xl p-6 mb-8 text-left relative overflow-hidden shadow-xl">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <p className="text-[9px] text-brand-green font-black uppercase tracking-widest">CLIFFHANGER JEANS</p>
                                    <p className="text-xs text-slate-400 font-bold uppercase">Official Adventure Club</p>
                                </div>
                                <ShieldCheck className="text-brand-green" size={28} />
                            </div>

                            <p className="font-mono font-bold text-lg md:text-xl text-slate-200 tracking-widest mb-4">
                                {membership.cardNumber}
                            </p>

                            <div className="flex justify-between items-end text-xs font-mono">
                                <div>
                                    <span className="text-[9px] text-slate-500 block">CARD HOLDER</span>
                                    <span className="font-bold text-white uppercase">{membership.customerName}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[9px] text-slate-500 block">MEMBER ID</span>
                                    <span className="font-bold text-brand-green">{membership.cardId}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2 text-xs text-slate-600 text-left bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <div className="flex justify-between">
                                <span className="text-slate-400 font-medium">Email:</span>
                                <span className="font-bold text-slate-800">{membership.customerEmail}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-400 font-medium">Issued Date:</span>
                                <span className="font-bold text-slate-800">{new Date(membership.issuedAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-400 font-medium">Status:</span>
                                <span className="font-bold text-emerald-600 uppercase">Active VIP Member</span>
                            </div>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default VerifyMembership;
