import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Search } from 'lucide-react';

const StoreLocator = () => {
    const stores = [
        { name: 'Flagship Peak Store', city: 'Aspen', address: '123 Mountain View Trail', phone: '+1 303 555-0123', hours: 'Mon-Sat: 10am - 8pm' },
        { name: 'Urban Trail Shop', city: 'Seattle', address: '88 Pike Street Market', phone: '+1 206 555-9876', hours: 'Mon-Sun: 9am - 9pm' },
        { name: 'Valley Hub', city: 'Denver', address: '456 Creek Side Ave', phone: '+1 720 555-4321', hours: 'Mon-Sat: 10am - 7pm' },
    ];

    return (
        <div className="pt-32 md:pt-40 pb-20 bg-brand-offwhite min-h-screen">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Search and List */}
                    <div className="lg:w-1/3 space-y-8">
                        <div>
                            <h1 className="text-4xl font-black text-brand-black uppercase tracking-tighter mb-4">Find a Store</h1>
                            <p className="text-brand-slate text-sm font-medium">Visit us for a personalized fitting and exclusive in-store collections.</p>
                        </div>

                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-slate" size={18} />
                            <input
                                type="text"
                                placeholder="Zip code or City"
                                className="w-full bg-white border border-brand-green/10 rounded-xl pl-12 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                            />
                        </div>

                        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {stores.map((store, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-white p-6 rounded-2xl border border-brand-green/5 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <h3 className="font-black text-brand-black uppercase tracking-tight group-hover:text-brand-green transition-colors">{store.name}</h3>
                                        <span className="text-[10px] font-black bg-brand-green/10 text-brand-green px-2 py-1 rounded-full uppercase tracking-widest">{store.city}</span>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-brand-slate text-xs">
                                            <MapPin size={14} className="text-brand-green" />
                                            {store.address}
                                        </div>
                                        <div className="flex items-center gap-3 text-brand-slate text-xs">
                                            <Phone size={14} className="text-brand-green" />
                                            {store.phone}
                                        </div>
                                        <div className="flex items-center gap-3 text-brand-slate text-xs">
                                            <Clock size={14} className="text-brand-green" />
                                            {store.hours}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Interactive Map Placeholder */}
                    <div className="lg:w-2/3">
                        <div className="bg-brand-slate/10 h-full min-h-[500px] rounded-[2.5rem] relative overflow-hidden shadow-2xl border-4 border-white">
                            {/* Map UI graphics simulated with CSS */}
                            <div className="absolute inset-0 bg-brand-offwhite opacity-20"
                                style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #001a14 1px, transparent 0)', backgroundSize: '40px 40px' }}>
                            </div>

                            {/* Floating Pointers */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute top-1/4 left-1/3 text-brand-green flex flex-col items-center"
                            >
                                <MapPin size={48} />
                                <div className="bg-white text-brand-black px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest shadow-xl mt-2">Aspen</div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, delay: 1 }}
                                className="absolute bottom-1/3 right-1/4 text-brand-green flex flex-col items-center"
                            >
                                <MapPin size={48} />
                                <div className="bg-white text-brand-black px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest shadow-xl mt-2">Denver</div>
                            </motion.div>

                            <div className="absolute inset-0 flex items-center justify-center text-brand-slate/10 pointer-events-none">
                                <MapPin size={300} strokeWidth={0.5} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoreLocator;
