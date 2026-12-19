import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-brand-black/40 backdrop-blur-sm z-[100]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-brand-green/10 flex justify-between items-center">
                            <div className="flex items-center space-x-3">
                                <ShoppingBag size={20} className="text-brand-green" />
                                <h2 className="text-xl font-black text-brand-black uppercase tracking-tighter">Your Bag</h2>
                                <span className="bg-brand-green/10 text-brand-green text-[10px] font-bold px-2 py-0.5 rounded-full">
                                    {cart.length} ITEMS
                                </span>
                            </div>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="w-10 h-10 rounded-full hover:bg-brand-offwhite flex items-center justify-center transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-grow overflow-y-auto p-6 space-y-8">
                            {cart.length === 0 ? (
                                <div className="h-40 flex flex-col items-center justify-center text-center space-y-4">
                                    <p className="text-brand-slate font-medium italic">Your bag is currently empty.</p>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        className="text-xs font-black uppercase tracking-widest text-brand-green border-b border-brand-green pb-1"
                                    >
                                        Start Exploring
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex space-x-4 group">
                                        <div className="w-24 aspect-[3/4] bg-brand-offwhite rounded-lg overflow-hidden flex-shrink-0">
                                            <img src={item.image} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-grow flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h3 className="text-xs font-black text-brand-black uppercase tracking-tight">{item.name}</h3>
                                                    <button
                                                        onClick={() => removeFromCart(item.id, item.size)}
                                                        className="text-brand-slate/40 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                                <p className="text-[10px] font-bold text-brand-slate uppercase tracking-widest mt-1">Size: {item.size}</p>
                                                <p className="text-xs font-black text-brand-green mt-2">Rs. {item.price.toLocaleString()}</p>
                                            </div>

                                            <div className="flex items-center space-x-3 mt-4">
                                                <div className="flex items-center border border-brand-green/10 rounded-sm">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.size, -1)}
                                                        className="w-8 h-8 flex items-center justify-center hover:bg-brand-offwhite"
                                                    >
                                                        <Minus size={12} />
                                                    </button>
                                                    <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.size, 1)}
                                                        className="w-8 h-8 flex items-center justify-center hover:bg-brand-offwhite"
                                                    >
                                                        <Plus size={12} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 border-t border-brand-green/10 bg-brand-offwhite/50 space-y-6">
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs font-bold text-brand-slate uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span>Rs. {cartTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-bold text-brand-slate uppercase tracking-widest">
                                        <span>Shipping</span>
                                        <span className="text-brand-green font-black">FREE</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-black text-brand-black uppercase tracking-tighter pt-2">
                                        <span>Total</span>
                                        <span>Rs. {cartTotal.toLocaleString()}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full bg-brand-black text-white py-6 rounded-sm font-black uppercase tracking-[0.3em] text-xs hover:bg-brand-green transition-all shadow-xl flex items-center justify-center group"
                                >
                                    Proceed To Checkout
                                    <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform" />
                                </button>

                                <p className="text-[9px] text-center text-brand-slate/60 font-medium uppercase tracking-widest">
                                    Taxes and shipping calculated at checkout
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
