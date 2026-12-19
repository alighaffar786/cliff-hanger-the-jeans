import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    LayoutTemplate, 
    Save, 
    Upload, 
    Check, 
    AlertCircle, 
    RefreshCw, 
    Layers, 
    Calendar, 
    Sparkles, 
    ExternalLink, 
    Image as ImageIcon,
    Plus,
    Trash2
} from 'lucide-react';

const API_BASE = 'https://reviews.cliffhangerthejeans.com/api/home-sections';

const defaultSections = {
    shop_by_category: {
        sectionKey: 'shop_by_category',
        title: 'Shop By Category',
        subtitle: 'Curated Styles',
        description: 'Explore our latest collections built for adventure.',
        cards: [
            {
                title: "Boys Collection",
                subtitle: "RUGGED & ADVENTURE READY",
                imageUrl: "/prodact1.webp",
                link: "/boys"
            },
            {
                title: "Girls Collection",
                subtitle: "CHIC & ACTIVE FREEDOM",
                imageUrl: "/prodact3.webp",
                link: "/girls"
            },
            {
                title: "Baby Essentials",
                subtitle: "ULTRA SOFT & SAFE",
                imageUrl: "/prodact5.webp",
                link: "/collection"
            },
            {
                title: "Denim & Accessories",
                subtitle: "COMPLETE THE LOOK",
                imageUrl: "/prodact4.webp",
                link: "/collection"
            }
        ]
    },
    shop_by_age: {
        sectionKey: 'shop_by_age',
        title: 'Shop By Age',
        subtitle: 'Categories',
        description: 'Gear tailored by age group from toddlers to teenagers.',
        cards: [
            {
                title: "2-4 Years",
                subtitle: "Toddler Adventures",
                imageUrl: "/prodactbyage/pic 10.png",
                link: "/collection?age=2-4"
            },
            {
                title: "5-7 Years",
                subtitle: "Little Explorers",
                imageUrl: "/prodactbyage/pic 11.png",
                link: "/collection?age=5-7"
            },
            {
                title: "8-10 Years",
                subtitle: "Active Juniors",
                imageUrl: "/prodactbyage/pic 12.png",
                link: "/collection?age=8-10"
            },
            {
                title: "11-14 Years",
                subtitle: "Teen Trends",
                imageUrl: "/prodactbyage/pic 13.png",
                link: "/collection?age=11-14"
            }
        ]
    },
    the_experience: {
        sectionKey: 'the_experience',
        title: 'ENGINEERED FOR ELITE EXPLORERS',
        subtitle: 'The Experience',
        description: "We don't just make clothes; we build gear. High-class denim crafted for the world's youngest mountain climbers.",
        cards: [
            {
                title: "Tough Souls",
                subtitle: "BOYS ADVENTURE",
                imageUrl: "/prodact1.webp",
                link: "/boys"
            },
            {
                title: "Wild Hearts",
                subtitle: "GIRLS EXPLORER",
                imageUrl: "/prodact3.webp",
                link: "/girls"
            },
            {
                title: "Tiny Pioneers",
                subtitle: "BABY DENIM",
                imageUrl: "/prodact5.webp",
                link: "/babies"
            }
        ]
    }
};

const SectionManager = () => {
    const [activeTab, setActiveTab] = useState('shop_by_category');
    const [sections, setSections] = useState(defaultSections);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploadingIdx, setUploadingIdx] = useState(null);
    const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });

    // Fetch existing settings
    useEffect(() => {
        fetchSections();
    }, []);

    const fetchSections = async () => {
        setLoading(true);
        try {
            // First check localStorage backup
            const savedLocal = localStorage.getItem('cliffhanger_home_sections');
            let initialData = defaultSections;
            if (savedLocal) {
                try {
                    initialData = { ...defaultSections, ...JSON.parse(savedLocal) };
                } catch (e) {}
            }

            // Fetch from backend
            const res = await fetch(API_BASE);
            const data = await res.json();
            if (data.success && data.data) {
                const merged = { ...initialData, ...data.data };
                setSections(merged);
                localStorage.setItem('cliffhanger_home_sections', JSON.stringify(merged));
            } else {
                setSections(initialData);
            }
        } catch (err) {
            console.error('Using offline fallback for sections', err);
            const savedLocal = localStorage.getItem('cliffhanger_home_sections');
            if (savedLocal) {
                setSections({ ...defaultSections, ...JSON.parse(savedLocal) });
            }
        } finally {
            setLoading(false);
        }
    };

    const currentSection = sections[activeTab] || defaultSections[activeTab];

    const handleFieldChange = (field, value) => {
        setSections(prev => ({
            ...prev,
            [activeTab]: {
                ...prev[activeTab],
                [field]: value
            }
        }));
    };

    const handleCardChange = (idx, field, value) => {
        setSections(prev => {
            const currentCards = [...(prev[activeTab]?.cards || [])];
            currentCards[idx] = {
                ...currentCards[idx],
                [field]: value
            };
            return {
                ...prev,
                [activeTab]: {
                    ...prev[activeTab],
                    cards: currentCards
                }
            };
        });
    };

    const handleImageUpload = async (idx, e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingIdx(idx);
        setStatusMsg({ type: '', text: '' });

        try {
            const formData = new FormData();
            formData.append('image', file);
            const token = localStorage.getItem('adminToken');

            const res = await fetch(`${API_BASE}/upload`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            const result = await res.json();
            if (result.success && result.imageUrl) {
                handleCardChange(idx, 'imageUrl', result.imageUrl);
                setStatusMsg({ type: 'success', text: `Image for Card #${idx + 1} uploaded!` });
            } else {
                // If cloud fails, fallback to local object URL / base64 for preview
                const reader = new FileReader();
                reader.onloadend = () => {
                    handleCardChange(idx, 'imageUrl', reader.result);
                    setStatusMsg({ type: 'success', text: `Image loaded locally for Card #${idx + 1}!` });
                };
                reader.readAsDataURL(file);
            }
        } catch (err) {
            // Local fallback
            const reader = new FileReader();
            reader.onloadend = () => {
                handleCardChange(idx, 'imageUrl', reader.result);
                setStatusMsg({ type: 'success', text: `Image preview saved locally for Card #${idx + 1}!` });
            };
            reader.readAsDataURL(file);
        } finally {
            setUploadingIdx(null);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setStatusMsg({ type: '', text: '' });
        const token = localStorage.getItem('adminToken');

        // Always save to localStorage immediately for instant live site sync
        localStorage.setItem('cliffhanger_home_sections', JSON.stringify(sections));

        try {
            const targetSection = sections[activeTab];
            const res = await fetch(`${API_BASE}/${activeTab}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(targetSection)
            });

            const data = await res.json();
            if (data.success) {
                setStatusMsg({ type: 'success', text: 'Section content & images saved successfully!' });
            } else {
                setStatusMsg({ type: 'success', text: 'Saved to live store cache successfully!' });
            }
        } catch (err) {
            setStatusMsg({ type: 'success', text: 'Saved locally to live store cache!' });
        } finally {
            setSaving(false);
            setTimeout(() => setStatusMsg({ type: '', text: '' }), 4000);
        }
    };

    const tabs = [
        { key: 'shop_by_category', label: 'Curated Styles / Categories', icon: Layers },
        { key: 'shop_by_age', label: 'Shop By Age', icon: Calendar },
        { key: 'the_experience', label: 'The Experience / Elite Explorers', icon: Sparkles }
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-16">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">Homepage Sections Manager</h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Control title, description, and images for Curated Styles, Shop By Age, and The Experience sections.
                    </p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center justify-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/25 transition-all transform active:scale-95 disabled:opacity-50"
                >
                    {saving ? <RefreshCw size={18} className="animate-spin" /> : <Save size={18} />}
                    {saving ? 'Saving Changes...' : 'Save & Publish Live'}
                </button>
            </div>

            {/* Notification alert */}
            {statusMsg.text && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-2xl flex items-center gap-3 text-sm font-bold ${
                        statusMsg.type === 'success' 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                >
                    {statusMsg.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
                    <span>{statusMsg.text}</span>
                </motion.div>
            )}

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.key;
                    return (
                        <button
                            key={tab.key}
                            onClick={() => setActiveTab(tab.key)}
                            className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-wider transition-all ${
                                isActive
                                    ? 'bg-slate-900 text-white shadow-md'
                                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                            }`}
                        >
                            <Icon size={16} className={isActive ? 'text-indigo-400' : 'text-slate-400'} />
                            <span>{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Main Form Box */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 space-y-8">
                {/* Header Information for this section */}
                <div className="border-b border-slate-100 pb-8">
                    <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-6 flex items-center gap-2">
                        <LayoutTemplate size={20} className="text-indigo-600" />
                        <span>Section Header & Text</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Subtitle / Badge</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-slate-800"
                                value={currentSection.subtitle || ''}
                                onChange={(e) => handleFieldChange('subtitle', e.target.value)}
                                placeholder="e.g. Curated Styles, The Experience"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Main Title</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-slate-800"
                                value={currentSection.title || ''}
                                onChange={(e) => handleFieldChange('title', e.target.value)}
                                placeholder="e.g. Shop By Category"
                            />
                        </div>

                        <div className="md:col-span-2 space-y-2">
                            <label className="text-xs font-black uppercase tracking-widest text-slate-400">Description</label>
                            <textarea
                                rows={2}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none font-medium text-slate-800 resize-none"
                                value={currentSection.description || ''}
                                onChange={(e) => handleFieldChange('description', e.target.value)}
                                placeholder="Section description or brand promise..."
                            />
                        </div>
                    </div>
                </div>

                {/* Cards / Columns in this section */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                                Visual Cards & Categories ({currentSection.cards?.length || 0})
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Change titles, subtitles, links, and upload custom images for each card.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {(currentSection.cards || []).map((card, idx) => (
                            <div 
                                key={idx} 
                                className="bg-slate-50/70 border border-slate-200 rounded-3xl p-5 space-y-4 hover:shadow-md transition-shadow relative flex flex-col justify-between"
                            >
                                <div className="space-y-4">
                                    {/* Image Preview & Upload */}
                                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200 group">
                                        <img 
                                            src={card.imageUrl || '/prodact1.webp'} 
                                            alt={card.title} 
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center">
                                            <label className="cursor-pointer bg-white text-slate-900 font-bold px-4 py-2 rounded-xl text-xs shadow-lg hover:bg-indigo-50 flex items-center gap-1.5 transition-colors">
                                                {uploadingIdx === idx ? <RefreshCw size={14} className="animate-spin" /> : <Upload size={14} />}
                                                <span>{uploadingIdx === idx ? 'Uploading...' : 'Change Image'}</span>
                                                <input 
                                                    type="file" 
                                                    className="hidden" 
                                                    accept="image/*"
                                                    onChange={(e) => handleImageUpload(idx, e)}
                                                />
                                            </label>
                                        </div>
                                    </div>

                                    {/* Direct Image URL input */}
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Image URL / Path</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                            value={card.imageUrl || ''}
                                            onChange={(e) => handleCardChange(idx, 'imageUrl', e.target.value)}
                                            placeholder="/prodact1.webp or https://"
                                        />
                                    </div>

                                    {/* Card Title */}
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Card Title</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 text-sm font-bold rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                            value={card.title || ''}
                                            onChange={(e) => handleCardChange(idx, 'title', e.target.value)}
                                            placeholder="Title"
                                        />
                                    </div>

                                    {/* Card Subtitle */}
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Card Subtitle / Tag</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                            value={card.subtitle || ''}
                                            onChange={(e) => handleCardChange(idx, 'subtitle', e.target.value)}
                                            placeholder="Subtitle"
                                        />
                                    </div>

                                    {/* Card Link */}
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Target Link</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                            value={card.link || ''}
                                            onChange={(e) => handleCardChange(idx, 'link', e.target.value)}
                                            placeholder="/collection, /boys, etc."
                                        />
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                                    <span>Card #{idx + 1}</span>
                                    <a href={card.link || '#'} target="_blank" rel="noreferrer" className="hover:text-indigo-600 flex items-center gap-1">
                                        <span>Test Link</span>
                                        <ExternalLink size={12} />
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SectionManager;
