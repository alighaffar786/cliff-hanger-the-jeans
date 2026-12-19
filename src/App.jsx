import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './pages/Home';
import PLP from './pages/PLP';
import PDP from './pages/PDP';
import Checkout from './pages/Checkout';
import { CartProvider } from './context/CartContext';
import CartDrawer from './components/common/CartDrawer';
import AdminLayout from './pages/admin/AdminLayout';
import AdminLogin from './pages/admin/AdminLogin';
import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/Products';
import Orders from './pages/admin/Orders';
import Customers from './pages/admin/Customers';
import Settings from './pages/admin/Settings';
import Sections from './pages/admin/Sections';
import OurStory from './pages/OurStory';
import StoreLocator from './pages/StoreLocator';
import ShippingReturns from './pages/ShippingReturns';
import TrackOrder from './pages/TrackOrder';
import ContactUs from './pages/ContactUs';
import DenimGuide from './pages/DenimGuide';
import VerifyMembership from './pages/VerifyMembership';
import UserLogin from './pages/auth/UserLogin';
import UserDashboard from './pages/user/UserDashboard';
import { Outlet } from 'react-router-dom';
import AIKidsFashionAssistant from './components/layout/AIKidsFashionAssistant';

function App() {
  return (
    <Router>
      <CartProvider>
        <Routes>
          {/* Main Store Layout Wrapper */}
          <Route element={
            <MainLayout>
              <Outlet />
            </MainLayout>
          }>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<PDP />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/verify-membership/:cardId" element={<VerifyMembership />} />

            {/* User Auth & Dashboard */}
            <Route path="/login" element={<UserLogin />} />
            <Route path="/dashboard" element={<UserDashboard />} />

            {/* Informational Pages */}
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/store-locator" element={<StoreLocator />} />
            <Route path="/shipping-returns" element={<ShippingReturns />} />
            <Route path="/track-order" element={<TrackOrder />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/denim-guide" element={<DenimGuide />} />

            {/* Collection Pages (Using Dynamic PLP) */}
            <Route path="/boys" element={<PLP title="Boys Collection" filterCategory="Boys" description="Premium rugged denim designed for the next generation of explorers." />} />
            <Route path="/girls" element={<PLP title="Girls Collection" filterCategory="Girls" description="Adventure-ready denim that combines durability with effortless style." />} />
            <Route path="/new-arrivals" element={<PLP title="New Arrivals" description="The latest drops for the bold and the curious. Explore our fresh adventure gear." />} />
            <Route path="/sale" element={<PLP title="Sale" description="Gear up for less. Premium adventure-wear at discovery prices." />} />
            <Route path="/collection" element={<PLP title="Full Collection" description="Our entire range of adventure-crafted denim for every explorer." />} />
          </Route>

          {/* Admin Routes (Isolated) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Orders />} />
            <Route path="customers" element={<Customers />} />
            <Route path="sections" element={<Sections />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
        <AIKidsFashionAssistant />
      </CartProvider>
    </Router>
  );
}

export default App;
