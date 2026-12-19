import React, { useState, useEffect } from 'react';
import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    Settings,
    Menu,
    X,
    Bell,
    Search,
    LogOut,
    ChevronRight
} from 'lucide-react';

const AdminLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            navigate('/admin/login');
        }
    }, [navigate, location]);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 1024;
            setIsMobile(mobile);
            if (mobile) setIsSidebarOpen(false);
            else setIsSidebarOpen(true);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeResizeListener?.('resize', handleResize) || window.removeEventListener('resize', handleResize);
    }, []);

    const menuItems = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
        { name: 'Products', path: '/admin/products', icon: Package },
        { name: 'Home Sections', path: '/admin/sections', icon: LayoutDashboard },
        { name: 'Customers', path: '/admin/customers', icon: Users },
        { name: 'Settings', path: '/admin/settings', icon: Settings },
    ];

    const isActive = (path, name) => {
        if (name === 'Dashboard' && location.pathname === '/admin') return true;
        if (name !== 'Dashboard' && path !== '/admin' && location.pathname.startsWith(path)) return true;
        return false;
    };

    // Close sidebar on mobile when route changes
    useEffect(() => {
        if (isMobile) setIsSidebarOpen(false);
    }, [location, isMobile]);

    return (
        <div className="min-h-screen bg-[#FDFBF7] flex font-sans text-slate-900 overflow-x-hidden">
            {/* Sidebar Overlay for Mobile */}
            <AnimatePresence>
                {isMobile && isSidebarOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsSidebarOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[55]"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{
                    width: isSidebarOpen ? 260 : (isMobile ? 0 : 80),
                    x: isMobile && !isSidebarOpen ? -260 : 0
                }}
                className={`fixed left-0 top-0 h-full bg-white text-slate-600 z-[60] flex flex-col border-r border-slate-200/80 transition-all duration-300 ${isMobile ? 'shadow-2xl' : ''}`}
            >
                {/* Logo Area */}
                <div className="h-20 flex items-center px-6 border-b border-slate-100">
                    <div className="w-8 h-8 bg-brand-green text-white font-black rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                        C
                    </div>
                    <AnimatePresence>
                        {(isSidebarOpen || isMobile) && (
                            <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="ml-3 font-black text-slate-900 text-lg tracking-tighter whitespace-nowrap"
                            >
                                CLIFFHANGER <span className="text-brand-green text-xs font-extrabold uppercase tracking-wider block -mt-1">ADMIN PANEL</span>
                            </motion.span>
                        )}
                    </AnimatePresence>
                    {isMobile && (
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="ml-auto text-slate-400 hover:text-slate-900"
                        >
                            <X size={20} />
                        </button>
                    )}
                </div>

                {/* Navigation Links */}
                <div className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path, item.name);
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center px-4 py-3 rounded-2xl transition-all font-bold text-xs ${
                                    active
                                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                                        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                            >
                                <Icon size={18} className={active ? 'text-white' : 'text-slate-400'} />
                                <AnimatePresence>
                                    {(isSidebarOpen || isMobile) && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -10 }}
                                            className="ml-3.5 whitespace-nowrap"
                                        >
                                            {item.name}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </Link>
                        );
                    })}
                </div>

                {/* User Area */}
                <div className="p-4 border-t border-slate-100">
                    <button 
                        onClick={() => {
                            localStorage.removeItem('adminToken');
                            navigate('/');
                        }}
                        className="w-full flex items-center px-4 py-3 rounded-2xl text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors font-bold text-xs group"
                    >
                        <LogOut size={18} className="text-slate-400 group-hover:text-rose-600" />
                        <AnimatePresence>
                            {(isSidebarOpen || isMobile) && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="ml-3.5 font-bold whitespace-nowrap"
                                >
                                    Logout
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main
                className="flex-1 transition-all duration-300 min-w-0"
                style={{ marginLeft: isMobile ? 0 : (isSidebarOpen ? 280 : 80) }}
            >
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 hover:bg-slate-100 rounded-lg text-slate-500 transition-colors"
                        >
                            <Menu size={20} />
                        </button>
                        <div className="hidden lg:flex items-center bg-slate-100 px-3 py-2 rounded-xl text-slate-500 border border-transparent focus-within:border-indigo-500/30 focus-within:bg-white transition-all w-72">
                            <Search size={18} />
                            <input
                                type="text"
                                placeholder="Search analytics..."
                                className="bg-transparent border-none outline-none ml-2 text-sm w-full text-slate-900"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-2 md:gap-4">
                        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-slate-200 mx-1"></div>
                        <div className="flex items-center gap-3 pl-2">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-900 leading-none text-nowrap">Sikander Azeem</p>
                                <p className="text-xs text-slate-500 mt-1">Store Manager</p>
                            </div>
                            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 font-bold border border-indigo-200 shrink-0">
                                SA
                            </div>
                        </div>
                    </div>
                </header>

                {/* Content Area */}
                <div className="p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
