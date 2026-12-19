import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        question: "What sizes do Cliffhanger Jeans come in?",
        answer: "Our premium kids jeans are designed for active children aged 2 to 14 years. We offer a wide range of sizes to ensure a comfortable and perfect fit as your child grows."
    },
    {
        question: "Are Cliffhanger jeans stretchable?",
        answer: "Yes! Many of our collections feature high-quality stretch denim that provides maximum flexibility and comfort, allowing kids to move freely during their everyday adventures."
    },
    {
        question: "How do I wash kids denim?",
        answer: "To maintain the quality and color of your Cliffhanger jeans, we recommend washing them inside out in cold water. Avoid using harsh bleaches and tumble dry on low, or preferably air dry."
    },
    {
        question: "Do you deliver across Pakistan?",
        answer: "Yes, we proudly serve families across Pakistan! We offer nationwide delivery, and cash on delivery is available for your convenience."
    }
];

const FAQItem = ({ faq, isOpen, toggle }) => {
    return (
        <div className="border-b border-slate-200">
            <button 
                onClick={toggle}
                className="w-full flex justify-between items-center py-5 text-left focus:outline-none cursor-pointer group"
                aria-expanded={isOpen}
            >
                <span className="text-sm md:text-base font-bold text-slate-800 group-hover:text-brand-green transition-colors">
                    {faq.question}
                </span>
                <span className="text-brand-green ml-4 flex-shrink-0">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                </span>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <p className="text-slate-600 text-sm pb-5 leading-relaxed">
                            {faq.answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-100">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-12">
                    <span className="text-brand-green font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] mb-2 block">Got Questions?</span>
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter">
                        Frequently Asked Questions
                    </h2>
                </div>
                
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                    {faqs.map((faq, index) => (
                        <FAQItem 
                            key={index} 
                            faq={faq} 
                            isOpen={openIndex === index} 
                            toggle={() => setOpenIndex(openIndex === index ? -1 : index)} 
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
