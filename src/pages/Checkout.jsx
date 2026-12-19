import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { ShieldCheck, Truck, CreditCard, ChevronRight, Lock, CheckCircle2 } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import { Link } from 'react-router-dom';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success
    const [loading, setLoading] = useState(false);
    const [orderId, setOrderId] = useState('');
    
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', address: '', city: '', state: '', phone: ''
    });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const steps = [
        { id: 1, name: 'Shipping' },
        { id: 2, name: 'Payment' },
        { id: 3, name: 'Review' }
    ];

    if (cart.length === 0 && step !== 3) {
        return (
            <div className="pt-40 pb-24 text-center">
                <h2 className="text-3xl font-black text-brand-black uppercase mb-6">Your bag is empty</h2>
                <Link to="/boys" className="bg-brand-green text-white px-8 py-4 rounded-sm font-black uppercase tracking-widest text-xs">
                    Go Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-24 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-12">
                {/* Checkout Header */}
                <div className="flex flex-col items-center mb-12">
                    <h1 className="text-4xl md:text-6xl font-black text-brand-black uppercase tracking-tighter mb-8">Checkout</h1>

                    {/* Progress Bar */}
                    <div className="flex items-center space-x-4 md:space-x-8">
                        {steps.map((s, i) => (
                            <React.Fragment key={s.id}>
                                <div className="flex items-center space-x-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all ${step >= s.id ? 'bg-brand-green border-brand-green text-white' : 'border-brand-green/20 text-brand-slate'
                                        }`}>
                                        {s.id}
                                    </div>
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s.id ? 'text-brand-black' : 'text-brand-slate/40'
                                        }`}>
                                        {s.name}
                                    </span>
                                </div>
                                {i < steps.length - 1 && (
                                    <div className={`w-8 md:w-16 h-[2px] ${step > s.id ? 'bg-brand-green' : 'bg-brand-green/10'}`} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-7 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-brand-green/5"
                        >
                            {step === 1 && (
                                <div className="space-y-8">
                                    <h2 className="text-xl font-black text-brand-black uppercase tracking-tight flex items-center">
                                        <Truck size={20} className="mr-3 text-brand-green" />
                                        Shipping Information
                                    </h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">First Name</label>
                                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">Last Name</label>
                                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="Doe" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">Email Address</label>
                                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="john@example.com" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">Shipping Address</label>
                                        <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="Street Address" />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">City</label>
                                            <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="Lahore" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">State/Region</label>
                                            <input type="text" name="state" value={formData.state} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="Punjab" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-brand-slate">Phone Number</label>
                                            <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-5 py-4 bg-brand-offwhite/50 border-none focus:ring-1 focus:ring-brand-green outline-none text-sm transition-all" placeholder="+92 3XX XXXXXXX" />
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => {
                                            if(formData.firstName && formData.lastName && formData.email && formData.address && formData.city && formData.phone) {
                                                setStep(2);
                                            } else {
                                                alert("Please fill all required fields");
                                            }
                                        }}
                                        className="w-full bg-brand-black text-white py-6 rounded-sm font-black uppercase tracking-[0.3em] text-xs hover:bg-brand-green transition-all shadow-lg flex items-center justify-center group"
                                    >
                                        Next: Payment Method
                                        <ChevronRight size={18} className="ml-2 group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-8">
                                    <h2 className="text-xl font-black text-brand-black uppercase tracking-tight flex items-center">
                                        <CreditCard size={20} className="mr-3 text-brand-green" />
                                        Payment Method
                                    </h2>
                                    <div className="space-y-4">
                                        <div className="p-6 border-2 border-brand-green bg-brand-green/5 rounded-xl flex items-center justify-between cursor-pointer">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-6 h-6 rounded-full border-4 border-brand-green bg-white" />
                                                <span className="font-bold text-brand-black">Cash On Delivery</span>
                                            </div>
                                            <Truck size={24} className="text-brand-green" />
                                        </div>
                                        <div className="p-6 border-2 border-brand-green/10 rounded-xl flex items-center justify-between opacity-50 cursor-not-allowed">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-6 h-6 rounded-full border-2 border-brand-green/20" />
                                                <span className="font-bold text-brand-black">Credit / Debit Card</span>
                                            </div>
                                            <div className="flex space-x-2">
                                                <span className="text-[10px] font-black py-1 px-2 bg-brand-offwhite rounded">VISA</span>
                                                <span className="text-[10px] font-black py-1 px-2 bg-brand-offwhite rounded">MASTERCARD</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-brand-green/5 p-6 rounded-xl flex items-start space-x-3">
                                        <ShieldCheck size={20} className="text-brand-green flex-shrink-0 mt-0.5" />
                                        <p className="text-xs text-brand-slate/80 leading-relaxed font-medium">
                                            Your personal data will be used to process your order, support your experience throughout this website, and for other purposes described in our privacy policy.
                                        </p>
                                    </div>
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => setStep(1)}
                                            className="px-8 py-6 rounded-sm font-black uppercase tracking-widest text-[10px] text-brand-slate hover:bg-brand-offwhite transition-all"
                                        >
                                            Back
                                        </button>
                                        <button
                                            disabled={loading}
                                            onClick={async () => {
                                                setLoading(true);
                                                try {
                                                    const res = await fetch('https://reviews.cliffhangerthejeans.com/api/orders', {
                                                        method: 'POST',
                                                        headers: { 'Content-Type': 'application/json' },
                                                        body: JSON.stringify({
                                                            customer: {
                                                                firstName: formData.firstName,
                                                                lastName: formData.lastName,
                                                                email: formData.email,
                                                                phone: formData.phone,
                                                                address: formData.address,
                                                                city: formData.city,
                                                                zipCode: '00000',
                                                                country: 'Pakistan'
                                                            },
                                                            items: cart.map(item => ({
                                                                product: item.id || '000000000000000000000000', // Mock if no ID
                                                                name: item.name,
                                                                quantity: item.quantity,
                                                                price: item.price,
                                                                image: item.image
                                                            })),
                                                            totalAmount: cartTotal,
                                                            paymentMethod: 'COD'
                                                        })
                                                    });
                                                    const data = await res.json();
                                                    if (data.success) {
                                                        const trackingNum = data.data.trackingNumber;
                                                        setOrderId(trackingNum);
                                                        
                                                        // Generate and download receipt
                                                        const receiptHtml = `
                                                            <html>
                                                            <head>
                                                                <title>Receipt - ${trackingNum}</title>
                                                                <style>
                                                                    body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; padding: 0; color: #000000; line-height: 1.6; background: #ffffff; }
                                                                    .container { width: 800px; margin: 0 auto; padding: 50px 60px; box-sizing: border-box; }
                                                                    .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 50px; padding-bottom: 30px; border-bottom: 4px solid #1B3022; }
                                                                    .logo-section { display: flex; flex-direction: column; }
                                                                    .logo { font-size: 36px; font-weight: 900; letter-spacing: -1px; text-transform: uppercase; color: #1B3022; line-height: 1; }
                                                                    .tagline { font-size: 14px; font-weight: bold; color: #475569; letter-spacing: 4px; text-transform: uppercase; margin-top: 8px; }
                                                                    .receipt-title { text-align: right; }
                                                                    .receipt-title h1 { font-size: 48px; font-weight: 900; color: #F5F5F0; text-transform: uppercase; margin: 0; letter-spacing: 2px; -webkit-text-stroke: 1px #1B3022; color: white; }
                                                                    .receipt-title p { font-size: 14px; font-weight: bold; color: #475569; margin: 5px 0 0 0; }
                                                                    .details { display: flex; justify-content: space-between; margin-bottom: 50px; background: #F5F5F0; padding: 30px; border-radius: 12px; }
                                                                    .details-col h3 { font-size: 12px; font-weight: 900; color: #1B3022; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 10px 0; }
                                                                    .details-col p { margin: 0 0 5px 0; font-size: 15px; color: #475569; }
                                                                    .details-col strong { color: #000; font-weight: 800; }
                                                                    table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
                                                                    th { text-align: left; padding: 15px; border-bottom: 2px solid #1B3022; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; color: #1B3022; }
                                                                    td { padding: 20px 15px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
                                                                    .item-name { font-size: 16px; font-weight: 800; color: #000; margin: 0 0 4px 0; }
                                                                    .item-meta { font-size: 13px; color: #475569; margin: 0; font-weight: 500; }
                                                                    .total-section { display: flex; justify-content: flex-end; margin-bottom: 50px; }
                                                                    .total-box { background: #1B3022; color: white; padding: 30px 40px; border-radius: 12px; min-width: 250px; }
                                                                    .total-row { display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 14px; font-weight: bold; color: rgba(255,255,255,0.8); }
                                                                    .total-final { display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.2); font-size: 24px; font-weight: 900; color: white; }
                                                                    .footer { text-align: center; padding-top: 40px; border-top: 1px solid #e2e8f0; }
                                                                    .footer h2 { font-size: 18px; font-weight: 900; color: #1B3022; margin: 0 0 10px 0; text-transform: uppercase; letter-spacing: 1px; }
                                                                    .footer p { font-size: 13px; color: #475569; margin: 0; }
                                                                </style>
                                                            </head>
                                                            <body>
                                                                <div class="container">
                                                                    <div class="header">
                                                                        <div class="logo-section">
                                                                            <div class="logo">CLIFFHANGER</div>
                                                                            <div class="tagline">The Jeans</div>
                                                                        </div>
                                                                        <div class="receipt-title">
                                                                            <h1 style="color: #1B3022;">RECEIPT</h1>
                                                                            <p>#${trackingNum}</p>
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    <div class="details">
                                                                        <div class="details-col">
                                                                            <h3>Order Info</h3>
                                                                            <p><strong>Date:</strong> ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                                                            <p><strong>Method:</strong> Cash on Delivery</p>
                                                                        </div>
                                                                        <div class="details-col" style="text-align: right;">
                                                                            <h3>Billed To</h3>
                                                                            <p><strong>${formData.firstName} ${formData.lastName}</strong></p>
                                                                            <p>${formData.address}</p>
                                                                            <p>${formData.city}, ${formData.country || 'Pakistan'}</p>
                                                                            <p>${formData.phone} | ${formData.email}</p>
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    <table>
                                                                        <thead>
                                                                            <tr>
                                                                                <th>Item Description</th>
                                                                                <th style="text-align: center;">Qty</th>
                                                                                <th style="text-align: right;">Amount</th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody>
                                                                            ${cart.map(item => `
                                                                            <tr>
                                                                                <td>
                                                                                    <p class="item-name">${item.name}</p>
                                                                                    <p class="item-meta">Size: ${item.size}</p>
                                                                                </td>
                                                                                <td style="text-align: center; font-weight: 800; font-size: 16px;">${item.quantity}</td>
                                                                                <td style="text-align: right; font-weight: 800; font-size: 16px;">Rs. ${(item.price * item.quantity).toLocaleString()}</td>
                                                                            </tr>
                                                                            `).join('')}
                                                                        </tbody>
                                                                    </table>
                                                                    
                                                                    <div class="total-section">
                                                                        <div class="total-box">
                                                                            <div class="total-row">
                                                                                <span>Subtotal</span>
                                                                                <span>Rs. ${cartTotal.toLocaleString()}</span>
                                                                            </div>
                                                                            <div class="total-row">
                                                                                <span>Shipping</span>
                                                                                <span>Free</span>
                                                                            </div>
                                                                            <div class="total-final">
                                                                                <span>TOTAL</span>
                                                                                <span>Rs. ${cartTotal.toLocaleString()}</span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    <div class="footer">
                                                                        <h2>Thank you for your adventure!</h2>
                                                                        <p>If you have any questions about your order, please contact us at support@cliffhangerjeans.com</p>
                                                                    </div>
                                                                </div></body>
                                                            </html>
                                                        `;
                                                        
                                                        const element = document.createElement('div');
                                                        element.innerHTML = receiptHtml;
                                                        
                                                        const opt = {
                                                            margin: 0,
                                                            filename: `Cliffhanger_Receipt_${trackingNum}.pdf`,
                                                            image: { type: 'jpeg', quality: 0.98 },
                                                            html2canvas: { scale: 2 },
                                                            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
                                                        };
                                                        
                                                        html2pdf().set(opt).from(element).save();
                                                        
                                                        setStep(3);
                                                        if(clearCart) clearCart();
                                                    } else {
                                                        alert("Failed to place order: " + data.error);
                                                    }
                                                } catch (err) {
                                                    alert("Something went wrong");
                                                }
                                                setLoading(false);
                                            }}
                                            className="flex-grow bg-brand-black text-white py-6 rounded-sm font-black uppercase tracking-[0.3em] text-xs hover:bg-brand-green transition-all shadow-lg flex items-center justify-center group disabled:opacity-50"
                                        >
                                            {loading ? 'Processing...' : 'Complete Order'}
                                            {!loading && <ShieldCheck size={18} className="ml-2 group-hover:scale-110 transition-transform" />}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-10 space-y-8"
                                >
                                    <div className="w-24 h-24 bg-brand-green rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
                                        <ShieldCheck size={48} className="text-white" />
                                    </div>
                                    <h2 className="text-4xl font-black text-brand-black uppercase tracking-tighter">Adventure Awaits!</h2>
                                    <p className="text-brand-slate text-lg max-w-sm mx-auto">
                                        Your order <strong className="text-brand-black">#{orderId || 'CJ-2026-9912'}</strong> has been placed successfully. You will receive a confirmation email shortly.
                                    </p>
                                    <div className="pt-8">
                                        <Link to="/" className="inline-block bg-brand-black text-white px-12 py-5 rounded-sm font-black uppercase tracking-[0.3em] text-xs hover:bg-brand-green transition-all shadow-xl">
                                            Continue Journey
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>

                    {/* Right Column: Order Summary */}
                    {step !== 3 && (
                        <div className="lg:col-span-5">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-brand-green/5 sticky top-32 space-y-8">
                                <h3 className="text-lg font-black text-brand-black uppercase tracking-tight">Order Summary</h3>

                                <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
                                    {cart.map((item) => (
                                        <div key={`${item.id}-${item.size}`} className="flex space-x-4">
                                            <div className="w-20 aspect-[3/4] bg-brand-offwhite rounded-md overflow-hidden flex-shrink-0">
                                                <img src={item.image} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-grow flex flex-col justify-center py-1">
                                                <h4 className="text-[11px] font-black text-brand-black uppercase tracking-tight">{item.name}</h4>
                                                <p className="text-[10px] font-bold text-brand-slate uppercase tracking-widest mt-1">Size: {item.size} • Qty: {item.quantity}</p>
                                                <p className="text-xs font-black text-brand-green mt-2">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-8 border-t border-brand-green/10 space-y-4">
                                    <div className="flex justify-between text-xs font-bold text-brand-slate uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span>Rs. {cartTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-brand-slate uppercase tracking-widest">
                                        <span>Shipping</span>
                                        <span className="text-brand-green font-black">FREE</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-black text-brand-black uppercase tracking-tighter pt-4 border-t border-brand-green/10">
                                        <span>Total</span>
                                        <span>Rs. {cartTotal.toLocaleString()}</span>
                                    </div>
                                </div>

                                <div className="bg-brand-offwhite p-6 rounded-xl flex items-center justify-center space-x-3">
                                    <Lock size={16} className="text-brand-green/60" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-slate/60">100% Secure Checkout</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Checkout;
