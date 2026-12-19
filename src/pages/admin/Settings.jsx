import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Settings as SettingsIcon,
    User,
    CreditCard,
    Truck,
    Shield,
    Bell,
    Globe,
    Database,
    ChevronRight,
    Save
} from 'lucide-react';

const SettingsSection = ({ title, description, icon: Icon, children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden"
    >
        <div className="p-6 md:p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100 shrink-0">
                    <Icon size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-900">{title}</h2>
                    <p className="text-sm text-slate-500">{description}</p>
                </div>
            </div>
        </div>
        <div className="p-6 md:p-8 space-y-6">
            {children}
        </div>
    </motion.div>
);

const SettingItem = ({ label, description, type = "text", value, onChange, placeholder }) => (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 group">
        <div className="max-w-md">
            <label className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{label}</label>
            <p className="text-xs text-slate-500 mt-1">{description}</p>
        </div>
        {type === "toggle" ? (
            <button 
                onClick={() => onChange(!value)}
                className={`relative w-12 h-6 rounded-full transition-colors flex items-center px-1 ${value ? 'bg-indigo-600' : 'bg-slate-300'}`}
            >
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`}></div>
            </button>
        ) : (
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full md:w-64 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-medium"
            />
        )}
    </div>
);

const Settings = () => {
    const [settings, setSettings] = useState({
        storeName: 'Cliffhanger Jeans',
        supportEmail: 'support@cliffhanger.com',
        defaultCurrency: 'USD ($)',
        twoFactor: false,
        autoLogout: true,
        autoInvoice: true,
        newOrderAlerts: true,
        lowStockAlerts: false
    });
    
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const savedSettings = localStorage.getItem('adminSettings');
        if (savedSettings) {
            setSettings(JSON.parse(savedSettings));
        }
    }, []);

    const handleChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
        setSaved(false);
    };

    const handleSave = () => {
        localStorage.setItem('adminSettings', JSON.stringify(settings));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="space-y-8 max-w-5xl mx-auto pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Settings</h1>
                    <p className="text-slate-500 mt-1">Configure your store preferences and system behavior.</p>
                </div>
                <button 
                    onClick={handleSave}
                    className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl transition-all transform hover:-translate-y-0.5 active:scale-95 self-start md:self-auto ${saved ? 'bg-emerald-600 text-white shadow-emerald-200' : 'bg-slate-900 hover:bg-black text-white shadow-slate-200'}`}
                >
                    <Save size={18} />
                    {saved ? 'Saved!' : 'Save Changes'}
                </button>
            </div>

            <div className="space-y-8">
                {/* General Settings */}
                <SettingsSection
                    title="General Settings"
                    description="Manage your store's identity and basic information."
                    icon={Globe}
                >
                    <SettingItem
                        label="Store Name"
                        description="This will appear in notifications and emails."
                        value={settings.storeName}
                        onChange={(v) => handleChange('storeName', v)}
                    />
                    <SettingItem
                        label="Support Email"
                        description="Customers will use this to contact support."
                        value={settings.supportEmail}
                        onChange={(v) => handleChange('supportEmail', v)}
                    />
                    <SettingItem
                        label="Default Currency"
                        description="Select the primary currency for your store."
                        value={settings.defaultCurrency}
                        onChange={(v) => handleChange('defaultCurrency', v)}
                    />
                </SettingsSection>

                {/* Security Settings */}
                <SettingsSection
                    title="Security & Access"
                    description="Control who can access your dashboard."
                    icon={Shield}
                >
                    <SettingItem
                        label="Two-Factor Authentication"
                        description="Add an extra layer of security to your account."
                        type="toggle"
                        value={settings.twoFactor}
                        onChange={(v) => handleChange('twoFactor', v)}
                    />
                    <SettingItem
                        label="Automatic Logout"
                        description="Automatically log out admins after 30 mins of inactivity."
                        type="toggle"
                        value={settings.autoLogout}
                        onChange={(v) => handleChange('autoLogout', v)}
                    />
                </SettingsSection>

                {/* Payment Settings */}
                <SettingsSection
                    title="Payments & Billing"
                    description="Configure how you receive payments from customers."
                    icon={CreditCard}
                >
                    <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-indigo-600 shadow-sm">VS</div>
                            <div>
                                <p className="text-sm font-bold text-slate-900">Visa ending in 4242</p>
                                <p className="text-xs text-slate-500">Next billing on Oct 24, 2026</p>
                            </div>
                        </div>
                        <button className="text-indigo-600 font-bold text-xs hover:underline">Edit</button>
                    </div>
                    <SettingItem
                        label="Automatic Invoicing"
                        description="Send PDF invoices to customers automatically after purchase."
                        type="toggle"
                        value={settings.autoInvoice}
                        onChange={(v) => handleChange('autoInvoice', v)}
                    />
                </SettingsSection>

                {/* Notification Settings */}
                <SettingsSection
                    title="Notifications"
                    description="Decide which events you want to be notified about."
                    icon={Bell}
                >
                    <SettingItem
                        label="New Order Alerts"
                        description="Receive desktop and mobile notifications for new sales."
                        type="toggle"
                        value={settings.newOrderAlerts}
                        onChange={(v) => handleChange('newOrderAlerts', v)}
                    />
                    <SettingItem
                        label="Low Stock Alerts"
                        description="Get notified when products fall below their threshold."
                        type="toggle"
                        value={settings.lowStockAlerts}
                        onChange={(v) => handleChange('lowStockAlerts', v)}
                    />
                </SettingsSection>
            </div>

            {/* Danger Zone */}
            <div className="pt-8 border-t border-slate-200">
                <div className="bg-rose-50 border border-rose-100 rounded-3xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h3 className="text-lg font-bold text-rose-900">Danger Zone</h3>
                        <p className="text-sm text-rose-600 mt-1">Actions that are permanent and cannot be undone.</p>
                    </div>
                    <button className="px-6 py-3 bg-rose-600 text-white rounded-2xl font-bold hover:bg-rose-700 transition-all">
                        Deactivate Store
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;
