import React from 'react';
import { motion } from 'framer-motion';
import { Tent, Compass, Binoculars, Map as MapIcon, Star, Award } from 'lucide-react';
import MembershipSection from './MembershipSection';

const AdventureClub = () => {
    const badges = [
        {
            title: "Mountain Goat",
            desc: "For the highest climbers",
            icon: <Tent className="w-8 h-8" />,
            color: "bg-orange-100 text-orange-600",
            borderColor: "border-orange-200"
        },
        {
            title: "Forest Scout",
            desc: "The pathfinder's choice",
            icon: <Compass className="w-8 h-8" />,
            color: "bg-green-100 text-green-600",
            borderColor: "border-green-200"
        },
        {
            title: "Sky Watcher",
            desc: "Always looking up",
            icon: <Binoculars className="w-8 h-8" />,
            color: "bg-blue-100 text-blue-600",
            borderColor: "border-blue-200"
        },
        {
            title: "Map Master",
            desc: "Never loses the way",
            icon: <MapIcon className="w-8 h-8" />,
            color: "bg-purple-100 text-purple-600",
            borderColor: "border-purple-200"
        }
    ];

    return (
        <section className="py-24 bg-brand-offwhite relative overflow-hidden">
            {/* Playful Background Elements */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -right-20 w-64 h-64 bg-brand-green/5 rounded-full blur-3xl"
            />
            <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand-green/5 rounded-full blur-3xl"
            />

            <div className="container mx-auto px-4 md:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="inline-flex items-center justify-center p-4 bg-brand-green text-white rounded-2xl mb-6 shadow-xl"
                    >
                        <Award size={32} />
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-black text-brand-black uppercase tracking-tighter mb-6">
                        THE ADVENTURE <span className="text-brand-green">CLUB</span>
                    </h2>
                    <p className="text-brand-slate text-lg font-medium leading-relaxed italic">
                        Every Cliffhanger gear comes with a mission. Join the club, collect your badges, and conquer the world one jump at a time!
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {badges.map((badge, idx) => (
                        <motion.div
                            key={badge.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -10 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-white p-8 rounded-3xl shadow-sm border border-brand-green/5 flex flex-col items-center text-center group cursor-pointer hover:shadow-2xl transition-all duration-500"
                        >
                            <div className={`w-20 h-20 rounded-2xl ${badge.color} border-2 ${badge.borderColor} flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-500`}>
                                {badge.icon}
                            </div>
                            <h3 className="font-black text-brand-black uppercase text-sm tracking-widest mb-2">{badge.title}</h3>
                            <p className="text-brand-slate text-[10px] font-bold uppercase tracking-widest opacity-60">{badge.desc}</p>

                            <motion.div
                                initial={{ scale: 0 }}
                                whileHover={{ scale: 1 }}
                                className="mt-6 flex text-brand-green"
                            >
                                <Star size={12} className="fill-brand-green" />
                                <Star size={12} className="fill-brand-green" />
                                <Star size={12} className="fill-brand-green" />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>

                {/* Membership Card Component */}
                <div className="mt-20 rounded-[3rem] overflow-hidden shadow-2xl">
                    <MembershipSection />
                </div>
            </div>
        </section>
    );
};

export default AdventureClub;
