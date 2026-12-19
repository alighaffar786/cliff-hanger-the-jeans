import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Filter,
    MoreVertical,
    Mail,
    Phone,
    ShoppingBag,
    Calendar,
    UserPlus,
    X,
    Eye
} from 'lucide-react';

const CustomerRow = ({ customer, index, onViewDetails }) => (
    <motion.tr
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
    >
        <td className="py-5 px-6">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-100 shrink-0 uppercase">
                    {customer.name.split(' ').map(n => n[0]).join('').substring(0,2)}
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900 tracking-tight">{customer.name}</p>
                    <p className="text-xs text-slate-500">{customer.email}</p>
                </div>
            </div>
        </td>
        <td className="py-5 px-6">
            <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-700">{customer.location}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">First Order: {customer.joinDate}</span>
            </div>
        </td>
        <td className="py-5 px-6">
            <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900">{customer.orders} Orders</span>
                <span className="text-xs text-slate-500">Last: {customer.lastOrder}</span>
            </div>
        </td>
        <td className="py-5 px-6 font-bold text-slate-900">
            Rs. {customer.totalSpent.toLocaleString()}
        </td>
        <td className="py-5 px-6">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-tight ${customer.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                    customer.status === 'Inactive' ? 'bg-slate-100 text-slate-600' : 'bg-amber-100 text-amber-700'
                }`}>
                {customer.status}
            </span>
        </td>
        <td className="py-5 px-6 text-right">
            <button 
                onClick={() => onViewDetails(customer)}
                className="px-3 py-1.5 text-slate-600 hover:text-indigo-600 hover:bg-white border border-transparent hover:border-indigo-100 rounded-lg transition-all text-xs font-bold flex items-center gap-1.5 ml-auto" title="View Details">
                <Eye size={14} />
                Details
            </button>
        </td>
    </motion.tr>
);

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (data.success) {
                    const orders = data.data;
                    const customerMap = {};
                    
                    orders.forEach(order => {
                        const c = order.customer;
                        const email = c.email.toLowerCase();
                        
                        if (!customerMap[email]) {
                            customerMap[email] = {
                                name: `${c.firstName} ${c.lastName}`,
                                email: email,
                                location: `${c.city}, ${c.country}`,
                                joinDate: new Date(order.createdAt).toLocaleDateString(),
                                firstOrderDate: new Date(order.createdAt),
                                lastOrderDate: new Date(order.createdAt),
                                lastOrder: new Date(order.createdAt).toLocaleDateString(),
                                orders: 1,
                                totalSpent: order.totalAmount,
                                status: 'Active'
                            };
                        } else {
                            customerMap[email].orders += 1;
                            customerMap[email].totalSpent += order.totalAmount;
                            const orderDate = new Date(order.createdAt);
                            if (orderDate > customerMap[email].lastOrderDate) {
                                customerMap[email].lastOrderDate = orderDate;
                                customerMap[email].lastOrder = orderDate.toLocaleDateString();
                            }
                            if (orderDate < customerMap[email].firstOrderDate) {
                                customerMap[email].firstOrderDate = orderDate;
                                customerMap[email].joinDate = orderDate.toLocaleDateString();
                            }
                        }
                    });
                    
                    const customersList = Object.values(customerMap).sort((a,b) => b.lastOrderDate - a.lastOrderDate);
                    setCustomers(customersList);
                }
            } catch (err) {
                console.error("Failed to fetch customers");
            }
            setLoading(false);
        };
        fetchOrders();
    }, []);

    const filteredCustomers = customers.filter(c => 
        !searchTerm || 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Customers</h1>
                    <p className="text-slate-500 mt-1">Manage your customer base and relationships.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 active:scale-95 self-start md:self-auto">
                    <UserPlus size={20} />
                    Add Customer
                </button>
            </div>

            {/* Filters and Search */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-4 flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center bg-slate-50 px-4 py-3 rounded-2xl text-slate-500 border border-slate-200">
                    <Search size={18} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by name, email or location..."
                        className="bg-transparent border-none outline-none ml-3 text-sm w-full text-slate-900"
                    />
                </div>
                <button className="px-5 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors">
                    <Filter size={18} />
                    Filters
                </button>
            </div>

            {/* Customers Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Customer</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Location</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Orders</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Total Spent</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Status</th>
                                <th className="py-4 px-6 text-right text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 w-24">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="py-10 text-center text-slate-500 font-medium">Loading customers...</td>
                                </tr>
                            ) : filteredCustomers.length > 0 ? (
                                filteredCustomers.map((customer, i) => (
                                    <CustomerRow 
                                        key={i} 
                                        customer={customer} 
                                        index={i} 
                                        onViewDetails={(c) => {
                                            setSelectedCustomer(c);
                                            setIsModalOpen(true);
                                        }}
                                    />
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="py-10 text-center text-slate-500 font-medium">No customers found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-6 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-sm text-slate-500 font-medium whitespace-nowrap">Showing {filteredCustomers.length} of {customers.length} customers</p>
                    <div className="flex items-center gap-2">
                        <button className="p-2 bg-white border border-slate-200 text-slate-400 rounded-lg hover:bg-slate-50 transition-colors cursor-not-allowed">
                            <Calendar size={16} />
                        </button>
                        <span className="text-sm font-bold text-slate-900 px-4">Page 1 of 1</span>
                        <button className="p-2 bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors cursor-not-allowed">
                            <ShoppingBag size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Customer Details Modal */}
            {isModalOpen && selectedCustomer && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
                    >
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-black text-slate-900 tracking-tight">Customer Details</h3>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 text-xl font-black border border-indigo-100 shrink-0 uppercase">
                                    {selectedCustomer.name.split(' ').map(n => n[0]).join('').substring(0,2)}
                                </div>
                                <div>
                                    <p className="text-xl font-black text-slate-900">{selectedCustomer.name}</p>
                                    <p className="text-sm text-slate-500">{selectedCustomer.email}</p>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Spent</h4>
                                    <p className="font-bold text-indigo-600 text-lg">Rs. {selectedCustomer.totalSpent.toLocaleString()}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Total Orders</h4>
                                    <p className="font-bold text-slate-900 text-lg">{selectedCustomer.orders}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Location</h4>
                                    <p className="font-bold text-slate-900">{selectedCustomer.location}</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Status</h4>
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-tight mt-1 ${selectedCustomer.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                                        {selectedCustomer.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Customers;
