import React from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Filter,
    Download,
    Eye,
    Truck,
    Clock,
    CheckCircle2,
    XCircle,
    MoreVertical,
    Calendar,
    Loader2,
    X,
    Trash2,
    User,
    MapPin,
    Package,
    CreditCard,
    ShoppingBag
} from 'lucide-react';

const OrderRow = ({ order, index, onStatusChange, onViewDetails, onDelete }) => (
    <motion.tr
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
    >
        <td className="py-5 px-6">
            <div className="flex flex-col">
                <span className="text-sm font-black text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight">#{order.trackingNumber}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
        </td>
        <td className="py-5 px-6">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs border border-indigo-100">
                    {order.customer.firstName[0]}{order.customer.lastName[0]}
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900">{order.customer.firstName} {order.customer.lastName}</p>
                    <p className="text-xs text-slate-500">{order.customer.email}</p>
                </div>
            </div>
        </td>
        <td className="py-5 px-6 font-bold text-slate-900">
            Rs. {order.totalAmount.toLocaleString()}
        </td>
        <td className="py-5 px-6">
            <select 
                value={order.status}
                onChange={(e) => onStatusChange(order._id, e.target.value)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tight outline-none cursor-pointer appearance-none ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                    order.status === 'Processing' ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' :
                        order.status === 'Shipped' ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}
            >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
            </select>
        </td>
        <td className="py-5 px-6">
            <div className="flex flex-col">
                <span className="text-xs font-medium text-slate-700">{order.items.length} items</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{order.paymentMethod}</span>
            </div>
        </td>
        <td className="py-5 px-6 text-right">
            <div className="flex items-center justify-end gap-2">
                <button 
                    onClick={() => onViewDetails(order)}
                    className="px-3 py-1.5 text-slate-600 hover:text-indigo-600 hover:bg-white border border-transparent hover:border-indigo-100 rounded-lg transition-all text-xs font-bold flex items-center gap-1.5" title="View Details">
                    <Eye size={14} />
                    Details
                </button>
                <button 
                    onClick={() => onDelete(order._id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="Delete Order">
                    <Trash2 size={16} />
                </button>
            </div>
        </td>
    </motion.tr>
);

const Orders = () => {
    const [orders, setOrders] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [searchTerm, setSearchTerm] = React.useState('');
    const [selectedOrder, setSelectedOrder] = React.useState(null);
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    React.useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('adminToken');
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/orders', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (data.success) {
                    setOrders(data.data);
                }
            } catch (err) {
                console.error("Failed to fetch orders");
            }
            setLoading(false);
        };
        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await fetch(`https://reviews.cliffhangerthejeans.com/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });
            const data = await res.json();
            if (data.success) {
                setOrders(orders.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
            }
        } catch (err) {
            console.error("Failed to update status");
        }
    };

    const handleDeleteOrder = async (orderId) => {
        if (!window.confirm("Are you sure you want to delete this order?")) return;
        try {
            const token = localStorage.getItem('adminToken');
            const res = await fetch(`https://reviews.cliffhangerthejeans.com/api/orders/${orderId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (data.success) {
                setOrders(orders.filter(o => o._id !== orderId));
            } else {
                alert('Failed to delete order: ' + data.error);
            }
        } catch (error) {
            alert('Error deleting order');
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Orders</h1>
                    <p className="text-slate-500 mt-1">Track and manage customer shipments.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-slate-200 text-slate-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
                        <Download size={18} />
                        Export CSV
                    </button>
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 active:scale-95">
                        <Truck size={18} />
                        Ship Selected
                    </button>
                </div>
            </div>

            {/* Stats Quick View */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Orders</p>
                        <p className="text-xl font-black text-slate-900 mt-1">{orders.length}</p>
                    </div>
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                        <Calendar size={20} />
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Processing</p>
                        <p className="text-xl font-black text-indigo-600 mt-1">{orders.filter(o => o.status === 'Processing' || o.status === 'Pending').length}</p>
                    </div>
                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                        <Clock size={20} />
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">In Transit</p>
                        <p className="text-xl font-black text-amber-600 mt-1">{orders.filter(o => o.status === 'Shipped').length}</p>
                    </div>
                    <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                        <Truck size={20} />
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Completed</p>
                        <p className="text-xl font-black text-emerald-600 mt-1">{orders.filter(o => o.status === 'Delivered').length}</p>
                    </div>
                    <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                        <CheckCircle2 size={20} />
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-4 flex flex-col md:flex-row gap-4">
                <div className="flex-1 flex items-center bg-slate-50 px-4 py-3 rounded-2xl text-slate-500 border border-slate-200">
                    <Search size={18} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by order ID, customer or status..."
                        className="bg-transparent border-none outline-none ml-3 text-sm w-full text-slate-900"
                    />
                </div>
                <button className="px-5 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl text-sm flex items-center gap-2 hover:bg-slate-50 transition-colors">
                    <Filter size={18} />
                    All Filters
                </button>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Order ID</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Customer</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Amount</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Status</th>
                                <th className="py-4 px-6 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Payment</th>
                                <th className="py-4 px-6 text-right text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 w-32">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="py-10 text-center text-slate-500 font-medium">Loading orders...</td>
                                </tr>
                            ) : (
                                orders
                                    .filter(o => 
                                        !searchTerm || 
                                        o.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                        o.customer?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                        o.customer?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                        o.status?.toLowerCase().includes(searchTerm.toLowerCase())
                                    )
                                    .map((order, i) => (
                                    <OrderRow 
                                        key={i} 
                                        order={order} 
                                        index={i} 
                                        onStatusChange={handleStatusChange} 
                                        onViewDetails={(o) => {
                                            setSelectedOrder(o);
                                            setIsModalOpen(true);
                                        }}
                                        onDelete={handleDeleteOrder}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="p-6 border-t border-slate-100 flex items-center justify-center">
                    <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                        Load More Orders
                    </button>
                </div>
            </div>

            {/* Order Details Modal */}
            {isModalOpen && selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="bg-white rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col max-h-[90vh]"
                    >
                        {/* Header */}
                        <div className="p-6 md:p-8 bg-slate-900 text-white flex items-center justify-between relative overflow-hidden">
                            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="bg-indigo-500/20 text-indigo-300 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-indigo-500/30 flex items-center gap-1.5">
                                        <Package size={12} />
                                        Order Details
                                    </span>
                                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                                        selectedOrder.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                                        selectedOrder.status === 'Processing' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-slate-700 text-slate-300'
                                    }`}>
                                        {selectedOrder.status}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                                    #{selectedOrder.trackingNumber}
                                </h3>
                                <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                    <Calendar size={12} />
                                    Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <button 
                                onClick={() => setIsModalOpen(false)} 
                                className="relative z-10 p-2.5 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-full transition-all border border-slate-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 md:p-8 overflow-y-auto space-y-8 flex-1 bg-slate-50/50">
                            {/* Cards Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {/* Customer Card */}
                                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-7 h-7 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                                            <User size={16} />
                                        </div>
                                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">Customer Info</h4>
                                    </div>
                                    <p className="font-extrabold text-slate-900 text-base">
                                        {selectedOrder.customer?.firstName} {selectedOrder.customer?.lastName}
                                    </p>
                                    <div className="mt-3 space-y-1.5 text-xs text-slate-600 font-medium">
                                        <p className="flex items-center gap-2">
                                            <span className="text-slate-400">Email:</span>
                                            <span className="font-semibold text-slate-800">{selectedOrder.customer?.email || 'N/A'}</span>
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <span className="text-slate-400">Phone:</span>
                                            <span className="font-semibold text-slate-800">{selectedOrder.customer?.phone || 'N/A'}</span>
                                        </p>
                                    </div>
                                </div>

                                {/* Shipping Address Card */}
                                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm relative overflow-hidden">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="w-7 h-7 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                                            <MapPin size={16} />
                                        </div>
                                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">Shipping Address</h4>
                                    </div>
                                    <div className="text-xs space-y-1 text-slate-700 font-medium">
                                        <p className="font-extrabold text-slate-900 text-sm mb-1">
                                            {selectedOrder.shippingAddress?.address || selectedOrder.customer?.address || 'Street Address N/A'}
                                        </p>
                                        <p className="text-slate-600">
                                            {[
                                                selectedOrder.shippingAddress?.city || selectedOrder.customer?.city,
                                                selectedOrder.shippingAddress?.postalCode || selectedOrder.customer?.zipCode
                                            ].filter(Boolean).join(', ') || 'City/Postal N/A'}
                                        </p>
                                        <p className="text-slate-500 font-semibold uppercase tracking-wider text-[11px]">
                                            {selectedOrder.shippingAddress?.country || selectedOrder.customer?.country || 'Pakistan'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items Table */}
                            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-7 h-7 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center">
                                            <ShoppingBag size={16} />
                                        </div>
                                        <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">Ordered Items</h4>
                                    </div>
                                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
                                        {selectedOrder.items?.length || 0} items
                                    </span>
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {selectedOrder.items?.map((item, idx) => (
                                        <div key={idx} className="py-3.5 flex items-center justify-between gap-4 first:pt-0 last:pb-0">
                                            <div className="flex items-center gap-3.5">
                                                <div className="w-12 h-14 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shrink-0 flex items-center justify-center">
                                                    {item.image || item.product?.images?.[0] ? (
                                                        <img 
                                                            src={item.image || item.product?.images?.[0]} 
                                                            alt={item.name || item.product?.name} 
                                                            className="w-full h-full object-cover" 
                                                        />
                                                    ) : (
                                                        <Package size={20} className="text-slate-400" />
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 text-sm">{item.name || item.product?.name || 'Product Item'}</p>
                                                    <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500">
                                                        {item.size && <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-bold">Size: {item.size}</span>}
                                                        <span>Qty: {item.quantity}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="font-extrabold text-slate-900 text-sm">
                                                Rs. {(item.price * item.quantity).toLocaleString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer Summary */}
                        <div className="p-6 bg-white border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                <CreditCard size={16} className="text-indigo-600" />
                                Payment Method: <span className="text-slate-900 font-extrabold">{selectedOrder.paymentMethod || 'COD'}</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Total Paid:</span>
                                <span className="text-2xl font-black text-indigo-600 tracking-tight">
                                    Rs. {selectedOrder.totalAmount?.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Orders;
