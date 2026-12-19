import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';

const AIKidsFashionAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: 'assistant',
            content: "Assalamualaikum! Main Cliffhanger Kids Style Assistant hoon. Apne bachay ki age batayein aur main perfect jeans recommend karunga."
        }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        setMessages([...messages, { role: 'user', content: input }]);
        setInput('');

        // Mock response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: "Thank you! I'm recommending our premium stretch denim for active kids. Checkout our 'New Arrivals' for the perfect fit!"
            }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="absolute bottom-16 right-0 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col"
                        style={{ height: '500px' }}
                    >
                        {/* Header */}
                        <div className="bg-brand-green p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <Sparkles size={20} />
                                <span className="font-bold text-sm uppercase tracking-widest">Kids Style Assistant</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200 transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-offwhite">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-xl p-3 text-sm ${
                                        msg.role === 'user' 
                                            ? 'bg-brand-black text-white rounded-tr-none' 
                                            : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                                    }`}>
                                        {msg.content}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSend} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message..."
                                className="flex-1 px-4 py-2 bg-brand-offwhite rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green"
                            />
                            <button
                                type="submit"
                                className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center hover:bg-brand-green/90 transition-colors flex-shrink-0"
                            >
                                <Send size={16} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-brand-black text-white rounded-full shadow-xl flex items-center justify-center hover:bg-brand-green transition-all transform hover:scale-105"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </button>
        </div>
    );
};

export default AIKidsFashionAssistant;
