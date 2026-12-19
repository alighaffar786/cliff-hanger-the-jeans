import React, { useState } from 'react';
import { Ruler, Loader2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SizeFinder = () => {
    const [age, setAge] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleCalculate = async (e) => {
        e.preventDefault();
        if (!age || !height || !weight) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch('https://reviews.cliffhangerthejeans.com/api/chat/size', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ age, height, weight })
            });
            const data = await response.json();
            if (response.ok && data.size) {
                setResult(data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-brand-offwhite rounded-2xl p-6 border border-gray-100 my-8">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                    <Ruler size={20} />
                </div>
                <h3 className="font-outfit font-bold text-xl text-brand-black">Find Your Child's Perfect Fit</h3>
            </div>

            <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Child Age</label>
                    <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} placeholder="e.g. 8" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Height (cm)</label>
                    <input type="number" value={height} onChange={(e)=>setHeight(e.target.value)} placeholder="e.g. 128" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green" required />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-600 mb-1">Weight (kg)</label>
                    <input type="number" value={weight} onChange={(e)=>setWeight(e.target.value)} placeholder="e.g. 26" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green" required />
                </div>
                <div className="md:col-span-3">
                    <button type="submit" disabled={loading} className="w-full bg-brand-green text-white py-3 rounded-lg font-bold uppercase tracking-wider hover:bg-brand-green/90 transition-all flex justify-center items-center gap-2">
                        {loading ? <Loader2 className="animate-spin" size={20} /> : "Calculate Size"}
                    </button>
                </div>
            </form>

            <AnimatePresence>
                {result && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="bg-white rounded-xl p-5 border border-brand-green/20 shadow-sm flex flex-col md:flex-row items-center gap-4 text-center md:text-left overflow-hidden">
                        <div className="flex-shrink-0 text-brand-green mx-auto md:mx-0">
                            <CheckCircle2 size={40} />
                        </div>
                        <div className="flex-grow">
                            <h4 className="font-bold text-lg mb-1">Recommended Size: <span className="text-brand-green">{result.size}</span></h4>
                            <p className="text-gray-600 text-sm">{result.explanation}</p>
                        </div>
                        <div className="flex-shrink-0 bg-brand-green/10 text-brand-green px-4 py-2 rounded-lg font-bold text-sm mx-auto md:mx-0 mt-4 md:mt-0">
                            Fit Match: {result.confidence}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SizeFinder;
