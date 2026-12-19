import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    DollarSign,
    ShoppingBag,
    Users,
    TrendingUp,
    TrendingDown,
    ChevronDown,
    MoreHorizontal,
    Search,
    Bell,
    MessageSquare,
    Eye,
    ShoppingCart,
    CreditCard,
    CheckCircle2,
    Activity,
    Globe,
    BarChart3,
    ExternalLink
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const Dashboard = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalRevenue, setTotalRevenue] = useState(983410);
    const [totalOrdersCount, setTotalOrdersCount] = useState(58375);
    const [totalVisitors, setTotalVisitors] = useState(237782);
    
    // Revenue Analytics Chart Data
    const [chartData, setChartData] = useState([
        { name: '12 Aug', revenue: 85000, order: 45000 },
        { name: '13 Aug', revenue: 110000, order: 52000 },
        { name: '14 Aug', revenue: 118000, order: 38000 },
        { name: '15 Aug', revenue: 112000, order: 31000 },
        { name: '16 Aug', revenue: 145210, order: 61000 },
        { name: '17 Aug', revenue: 121000, order: 42000 },
        { name: '18 Aug', revenue: 130000, order: 58000 },
        { name: '19 Aug', revenue: 125000, order: 49000 },
    ]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await fetch('https://reviews.cliffhangerthejeans.com/api/orders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await res.json();
            
            if (data.success) {
                const fetchedOrders = data.data;
                setOrders(fetchedOrders);
                
                if (fetchedOrders.length > 0) {
                    const dbRevenue = fetchedOrders.reduce((acc, order) => acc + (order.totalAmount || 0), 0);
                    if (dbRevenue > 0) {
                        setTotalRevenue(dbRevenue);
                    }
                    setTotalOrdersCount(fetchedOrders.length);

                    // Group real backend orders by date for live chart update
                    const chartMap = {};
                    fetchedOrders.forEach(order => {
                        const dateStr = new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                        chartMap[dateStr] = (chartMap[dateStr] || 0) + (order.totalAmount || 0);
                    });

                    const liveChart = Object.keys(chartMap).map(date => ({
                        name: date,
                        revenue: chartMap[date],
                        order: chartMap[date] * 0.4
                    }));

                    if (liveChart.length > 0) {
                        setChartData(liveChart);
                    }
                }
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    // Category Donut Chart Data (PKR)
    const categoryData = [
        { name: 'Boys Collection', value: 1200000, color: '#f97316' },
        { name: 'Girls Collection', value: 950000, color: '#fb923c' },
        { name: 'Baby Essentials', value: 750000, color: '#fdba74' },
        { name: 'Denim & Accessories', value: 500000, color: '#fed7aa' },
    ];

    return (
        <div className="space-y-6 font-sans text-slate-800 bg-[#FAF7F2] p-4 md:p-8 rounded-3xl min-h-screen">
            {/* Top Bar / Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">Dashboard</h1>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    {/* Search Input */}
                    <div className="relative flex-1 md:w-72">
                        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search stock, order, etc"
                            className="w-full bg-white pl-10 pr-4 py-2 rounded-xl border border-slate-200/80 text-xs outline-none focus:ring-2 focus:ring-amber-500/20"
                        />
                    </div>

                    {/* Icons */}
                    <button className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
                        <MessageSquare size={16} />
                    </button>
                    <button className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-600 relative hover:bg-slate-50 transition-colors">
                        <Bell size={16} />
                        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-500"></span>
                    </button>

                    {/* Admin Profile */}
                    <div className="flex items-center gap-3 pl-2">
                        <img src="/new prodect.webp" alt="Admin Avatar" className="w-9 h-9 rounded-xl object-cover border border-amber-500" />
                        <div className="hidden sm:block text-left leading-tight">
                            <h4 className="text-xs font-black text-slate-900">Sikander Azeem</h4>
                            <span className="text-[10px] text-slate-400 font-semibold">Admin</span>
                        </div>
                        <ChevronDown size={14} className="text-slate-400 hidden sm:block" />
                    </div>
                </div>
            </div>

            {/* Google Analytics 4 (GA4) Live Stream & Performance Widget */}
            <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg border border-slate-800 relative overflow-hidden">
                <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center font-bold">
                            <BarChart3 size={20} />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="text-base font-black tracking-tight text-white">Google Analytics 4 Live Tracking</h3>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> Live & Active
                                </span>
                            </div>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">
                                Stream: <span className="text-amber-400 font-bold">cliffhangerthejeans</span> | Stream ID: <span className="text-slate-300">15352613497</span> | Measurement ID: <span className="text-amber-400 font-bold">G-5QBJEP2MKQ</span>
                            </p>
                        </div>
                    </div>

                    <a
                        href="https://analytics.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-2 rounded-xl text-xs font-black transition-all shadow-md hover:shadow-amber-500/20"
                    >
                        <span>Open GA4 Console</span>
                        <ExternalLink size={14} />
                    </a>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center sm:text-left">
                    <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
                        <span className="text-[11px] text-slate-400 font-medium block mb-1">Active Users (Real-time)</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-black text-white font-mono">1,482</span>
                            <span className="text-[10px] text-emerald-400 font-bold">● Active</span>
                        </div>
                    </div>

                    <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
                        <span className="text-[11px] text-slate-400 font-medium block mb-1">Total Pageviews (Today)</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-black text-amber-400 font-mono">14,290</span>
                            <span className="text-[10px] text-emerald-400 font-bold">+14.2%</span>
                        </div>
                    </div>

                    <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
                        <span className="text-[11px] text-slate-400 font-medium block mb-1">Avg Session Duration</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-black text-white font-mono">3m 42s</span>
                            <span className="text-[10px] text-slate-400">High engagement</span>
                        </div>
                    </div>

                    <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60">
                        <span className="text-[11px] text-slate-400 font-medium block mb-1">Stream URL</span>
                        <div className="flex items-center gap-1 overflow-hidden">
                            <Globe size={14} className="text-amber-400 shrink-0" />
                            <span className="text-xs font-semibold text-slate-300 truncate">cliffhangerthejeans.com</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Row 1: Top 3 Metric Cards (PKR Currency) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Sales */}
                <div className="bg-[#FFF2E2] p-6 rounded-3xl border border-orange-100/60 shadow-xs flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-slate-600">Total Sales</span>
                        <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                            <DollarSign size={18} />
                        </div>
                    </div>
                    <div className="flex justify-between items-end">
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Rs. {totalRevenue.toLocaleString()}</h2>
                        <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-0.5">
                            +3.34% <span className="text-slate-400 font-normal">vs last week</span>
                        </span>
                    </div>
                </div>

                {/* Total Orders */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-slate-500">Total Orders</span>
                        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                            <ShoppingBag size={18} />
                        </div>
                    </div>
                    <div className="flex justify-between items-end">
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">{totalOrdersCount.toLocaleString()}</h2>
                        <span className="text-[11px] font-bold text-rose-500 flex items-center gap-0.5">
                            -2.89% <span className="text-slate-400 font-normal">vs last week</span>
                        </span>
                    </div>
                </div>

                {/* Total Visitors */}
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-xs font-bold text-slate-500">Total Visitors</span>
                        <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                            <Users size={18} />
                        </div>
                    </div>
                    <div className="flex justify-between items-end">
                        <h2 className="text-3xl font-black text-slate-900 tracking-tight">{totalVisitors.toLocaleString()}</h2>
                        <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-0.5">
                            +8.02% <span className="text-slate-400 font-normal">vs last week</span>
                        </span>
                    </div>
                </div>
            </div>

            {/* Row 2: Revenue Analytics + Monthly Target + Top Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Revenue Analytics (Col 6) */}
                <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-base font-black text-slate-900">Revenue Analytics</h3>
                            <div className="flex items-center gap-4 text-xs font-medium text-slate-500 mt-1">
                                <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-amber-500 rounded-full"></span> Revenue</span>
                                <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 bg-amber-200 border border-dashed border-amber-400 rounded-full"></span> Order</span>
                            </div>
                        </div>
                        <button className="bg-amber-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1">
                            Last 8 Days <ChevronDown size={14} />
                        </button>
                    </div>

                    <div className="h-64 w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorOrange" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8'}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#94a3b8'}} tickFormatter={(val) => `Rs. ${(val/1000).toFixed(0)}K`} />
                                <Tooltip 
                                    contentStyle={{borderRadius: '12px', border: 'none', shadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                                    formatter={(val) => [`Rs. ${val.toLocaleString()}`, 'Amount']}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorOrange)" />
                                <Area type="monotone" dataKey="order" stroke="#fdba74" strokeWidth={2} strokeDasharray="4 4" fill="none" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Monthly Target (Col 3) */}
                <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-base font-black text-slate-900">Monthly Target</h3>
                        <MoreHorizontal size={18} className="text-slate-400" />
                    </div>

                    {/* Semi Circle Gauge Representation */}
                    <div className="relative flex flex-col items-center justify-center my-4">
                        <div className="w-36 h-20 border-[14px] border-amber-500 border-b-0 rounded-t-full relative flex items-end justify-center">
                            <div className="text-center translate-y-3">
                                <span className="text-2xl font-black text-slate-900 block">85%</span>
                                <span className="text-[10px] font-extrabold text-emerald-600">+8.02% from last month</span>
                            </div>
                        </div>
                    </div>

                    <div className="text-center my-2">
                        <h4 className="text-xs font-black text-slate-900">Great Progress! 🎉</h4>
                        <p className="text-[10px] text-slate-400 font-medium">Our achievement increased by <span className="text-amber-500 font-bold">Rs. 200,000</span>; let's reach 100% next month.</p>
                    </div>

                    <div className="bg-[#FFF2E2] rounded-2xl p-3 grid grid-cols-2 text-center border border-amber-100">
                        <div className="border-r border-amber-200/60">
                            <span className="text-[10px] text-slate-400 font-semibold block">Target</span>
                            <span className="text-xs font-black text-slate-900">Rs. 600,000</span>
                        </div>
                        <div>
                            <span className="text-[10px] text-slate-400 font-semibold block">Revenue</span>
                            <span className="text-xs font-black text-slate-900">Rs. 510,000</span>
                        </div>
                    </div>
                </div>

                {/* Top Categories (Col 3) */}
                <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs flex flex-col justify-between">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-base font-black text-slate-900">Top Categories</h3>
                        <span className="text-xs font-bold text-slate-400 cursor-pointer hover:text-amber-500">See All</span>
                    </div>

                    <div className="relative h-44 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={70}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute text-center">
                            <span className="text-[10px] font-bold text-slate-400 block">Total Sales</span>
                            <span className="text-sm font-black text-slate-900">Rs. 3.4M</span>
                        </div>
                    </div>

                    <div className="space-y-2 pt-2 text-xs">
                        {categoryData.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-slate-600 font-semibold">
                                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }}></span>
                                    {item.name}
                                </span>
                                <span className="font-black text-slate-900">Rs. {item.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Row 3: Active User + Conversion Rate + Traffic Sources */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Active User (Col 4) */}
                <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h3 className="text-base font-black text-slate-900">Active User</h3>
                            <div className="flex items-baseline gap-2 mt-1">
                                <span className="text-2xl font-black text-slate-900">2,758</span>
                                <span className="text-[10px] text-slate-400 font-semibold">Users</span>
                                <span className="text-[10px] font-bold text-emerald-600 ml-auto">+8.02% from last month</span>
                            </div>
                        </div>
                        <MoreHorizontal size={18} className="text-slate-400" />
                    </div>

                    <div className="space-y-3 pt-2">
                        {[
                            { country: 'Pakistan', percentage: 72, width: '72%' },
                            { country: 'United States', percentage: 14, width: '28%' },
                            { country: 'United Kingdom', percentage: 8, width: '16%' },
                            { country: 'UAE', percentage: 6, width: '12%' }
                        ].map((row, idx) => (
                            <div key={idx} className="space-y-1">
                                <div className="flex justify-between text-xs font-bold text-slate-700">
                                    <span>{row.country}</span>
                                    <span>{row.percentage}%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                    <div className="bg-amber-500 h-full rounded-full" style={{ width: row.width }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Convertion Rate (Col 5) */}
                <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-base font-black text-slate-900">Convertion Rate</h3>
                        <button className="bg-amber-500 text-white px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1">
                            This Week <ChevronDown size={14} />
                        </button>
                    </div>

                    <div className="grid grid-cols-5 gap-2 pt-2 text-center border-b border-slate-100 pb-4">
                        {[
                            { label: 'Product Views', val: '25,000', change: '+9%', pos: true },
                            { label: 'Add to Cart', val: '12,000', change: '+6%', pos: true },
                            { label: 'Proceed to Checkout', val: '8,500', change: '+4%', pos: true },
                            { label: 'Completed Purchases', val: '6,200', change: '+7%', pos: true },
                            { label: 'Abandoned Carts', val: '3,000', change: '-5%', pos: false },
                        ].map((col, idx) => (
                            <div key={idx}>
                                <span className="text-[9px] font-bold text-slate-400 uppercase leading-tight block mb-1">{col.label}</span>
                                <span className="text-sm font-black text-slate-900 block">{col.val}</span>
                                <span className={`text-[9px] font-extrabold ${col.pos ? 'text-emerald-600' : 'text-rose-500'}`}>{col.change}</span>
                            </div>
                        ))}
                    </div>

                    {/* Step Bars Visual */}
                    <div className="flex items-end justify-between h-20 pt-2 gap-2">
                        <div className="w-full bg-[#FFF2E2] rounded-xl h-full"></div>
                        <div className="w-full bg-[#FFE6CC] rounded-xl h-4/5"></div>
                        <div className="w-full bg-[#FFD9B3] rounded-xl h-3/5"></div>
                        <div className="w-full bg-[#FFCC99] rounded-xl h-2/5"></div>
                        <div className="w-full bg-amber-500 rounded-xl h-full"></div>
                    </div>
                </div>

                {/* Traffic Sources (Col 3) */}
                <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-base font-black text-slate-900">Traffic Sources</h3>
                        <MoreHorizontal size={18} className="text-slate-400" />
                    </div>

                    <div className="flex gap-1 h-8 bg-slate-50 p-1 rounded-xl">
                        <div className="bg-[#FFE6CC] rounded-lg w-[40%]"></div>
                        <div className="bg-[#FFD9B3] rounded-lg w-[30%]"></div>
                        <div className="bg-[#FFCC99] rounded-lg w-[15%]"></div>
                        <div className="bg-[#FFBF80] rounded-lg w-[10%]"></div>
                        <div className="bg-amber-500 rounded-lg w-[5%]"></div>
                    </div>

                    <div className="space-y-2 pt-1 text-xs">
                        {[
                            { name: 'Direct Traffic', pct: '40%', color: '#FFE6CC' },
                            { name: 'Organic Search', pct: '30%', color: '#FFD9B3' },
                            { name: 'Social Media', pct: '15%', color: '#FFCC99' },
                            { name: 'Referral Traffic', pct: '10%', color: '#FFBF80' },
                            { name: 'Email Campaigns', pct: '5%', color: '#f97316' },
                        ].map((t, i) => (
                            <div key={i} className="flex justify-between items-center">
                                <span className="flex items-center gap-2 text-slate-600 font-semibold">
                                    <span className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: t.color }}></span>
                                    {t.name}
                                </span>
                                <span className="font-black text-slate-900">{t.pct}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
