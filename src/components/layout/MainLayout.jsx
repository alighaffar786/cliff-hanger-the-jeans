import React from 'react';
import Header from './Header';
import Footer from './Footer';
import CartDrawer from '../common/CartDrawer';
import ChatBot from '../common/ChatBot';

const MainLayout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-brand-offwhite">
            <Header />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
            <CartDrawer />
            <ChatBot />
        </div>
    );
};

export default MainLayout;
