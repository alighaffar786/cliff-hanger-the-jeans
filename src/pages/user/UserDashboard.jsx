import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LogOut, Package, User, MapPin, ChevronRight, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserData = async () => {
            const token = localStorage.getItem('userToken');
            if (!token) {
                navigate('/login');
                return;
            }

            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/users/profile', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                
                if (data.success) {
                    setUser(data.data);
                    // Fetch orders logic can go here (using /api/orders/myorders)
                    // Mocking orders for now:
                    setOrders([
                        { id: 'ORD-7829', date: 'Oct 02, 2026', total: 6850, status: 'Delivered', items: 2 },
                        { id: 'ORD-9102', date: 'Sep 15, 2026', total: 4200, status: 'Processing', items: 1 }
                    ]);
                } else {
                    localStorage.removeItem('userToken');
                    localStorage.removeItem('userData');
                    navigate('/login');
                }
            } catch (error) {
                console.error("Dashboard Error", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('userToken');
        localStorage.removeItem('userData');
        navigate('/login');
    };

    if (loading) {
        return <div className="min-h-screen pt-32 pb-20 flex justify-center items-center bg-brand-offwhite">Loading...</div>;
    }

    return (
        <div className="min-h-screen pt-32 pb-20 bg-brand-offwhite">
            <div className="container mx-auto px-4 md:px-12">
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 border-b border-slate-200 pb-8">
                    <div>
                        <span className="text-brand-green font-bold text-xs uppercase tracking-[0.4em] mb-2 block">My Account</span>
                        <h1 className="text-4xl md:text-5xl font-black text-brand-black uppercase tracking-tighter">
                            Welcome, <span className="text-brand-green">{user?.name?.split(' ')[0]}</span>
                        </h1>
                    </div>
                    <button 
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-red-500 transition-colors"
                    >
                        <LogOut size={16} /> Logout
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-xl font-black text-slate-400 uppercase">
                                    {user?.name?.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 capitalize">{user?.name}</h3>
                                    <p className="text-xs text-slate-500">{user?.email}</p>
                                </div>
                            </div>
                            <nav className="space-y-2">
                                <button className="w-full flex items-center justify-between p-3 bg-brand-green/10 text-brand-green rounded-xl text-sm font-bold transition-colors">
                                    <div className="flex items-center gap-3"><Package size={18} /> Order History</div>
                                    <ChevronRight size={16} />
                                </button>
                                <button className="w-full flex items-center justify-between p-3 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-bold transition-colors">
                                    <div className="flex items-center gap-3"><MapPin size={18} /> Saved Addresses</div>
                                </button>
                                <button className="w-full flex items-center justify-between p-3 text-slate-600 hover:bg-slate-50 rounded-xl text-sm font-bold transition-colors">
                                    <div className="flex items-center gap-3"><Settings size={18} /> Account Settings</div>
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <h2 className="text-2xl font-black text-brand-black uppercase tracking-tight mb-4">Recent Orders</h2>
                        
                        {orders.length === 0 ? (
                            <div className="bg-white p-12 rounded-3xl shadow-sm border border-slate-100 text-center">
                                <Package size={48} className="mx-auto text-slate-300 mb-4" />
                                <h3 className="font-bold text-slate-900 mb-2">No orders yet</h3>
                                <p className="text-sm text-slate-500 mb-6">Start exploring our premium denim collection for kids.</p>
                                <button onClick={() => navigate('/collection')} className="bg-brand-black text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-brand-green transition-all">
                                    Shop Now
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {orders.map((order, idx) => (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        key={order.id} 
                                        className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                                                <Package size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{order.id}</h4>
                                                <p className="text-xs text-slate-500 font-medium">{order.date} • {order.items} Items</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between md:gap-8">
                                            <div className="text-left md:text-right">
                                                <p className="font-bold text-slate-900">Rs. {order.total.toLocaleString()}</p>
                                                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm ${order.status === 'Delivered' ? 'bg-brand-green/10 text-brand-green' : 'bg-amber-100 text-amber-600'}`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <button className="text-brand-green hover:text-brand-black p-2 border border-brand-green/20 rounded-lg transition-colors">
                                                <ChevronRight size={18} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
