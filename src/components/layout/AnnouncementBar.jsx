import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Gift, Truck } from 'lucide-react';

const AnnouncementBar = () => {
    const items = [
        { text: "SUMMER SALE: UP TO 30% OFF ON ALL NEW ARRIVALS!", icon: <Sparkles size={14} /> },
        { text: "FREE DELIVERY ON ALL ORDERS OVER RS. 5000!", icon: <Truck size={14} /> },
        { text: "GET A FREE ADVENTURE MASK WITH EVERY DENIM PURCHASE!", icon: <Gift size={14} /> },
        { text: "CLIFFHANGER: SUSTAINABILITY MEETS STYLE", icon: <Sparkles size={14} /> }
    ];

    // Duplicate items to ensure a seamless loop
    const marqueeItems = [...items, ...items, ...items];

    return (
        <div className="bg-brand-green w-full overflow-hidden py-2 relative z-[60]">
            <motion.div
                animate={{ x: [0, -1000] }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 30,
                        ease: "linear",
                    },
                }}
                className="flex items-center space-x-12 whitespace-nowrap px-4"
            >
                {marqueeItems.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                        <span className="text-white opacity-80">{item.icon}</span>
                        <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">
                            {item.text}
                        </span>
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

export default AnnouncementBar;
