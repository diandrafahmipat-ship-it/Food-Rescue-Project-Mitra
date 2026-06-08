import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import LoadingScreen from './components/ui/LoadingScreen';
import { StoreProvider } from './lib/store-context';
import { pageTransition } from './lib/motion';
import { TopNav } from './components/layout/top-nav';
import { Sidebar } from './components/layout/sidebar';
import { MobileNav } from './components/layout/mobile-nav';

import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import ItemPage from './pages/ItemPage';
import LoginPage from './pages/LoginPage';
import BecomeMitraPage from './pages/BecomeMitraPage';
import PartnerPage from './pages/PartnerPage';
import MapPage from './pages/MapPage';
import CheckoutPage from './pages/CheckoutPage';
import MitraDashboard from './pages/dashboard/mitra';
import ProfileDashboard from './pages/dashboard/profile';
import ProfileStore from './pages/dashboard/profile/store';
import ProfileEditStore from './pages/dashboard/profile/edit-store';
import ProfileAddresses from './pages/dashboard/profile/addresses';
import ProfileWallet from './pages/dashboard/profile/wallet';
import ProfileSettings from './pages/dashboard/profile/settings';
import MitraAnalytics from './pages/dashboard/mitra/analytics';
import MitraHistory from './pages/dashboard/mitra/history';
import MitraNewListing from './pages/dashboard/mitra/new-listing';
import MitraFood from './pages/dashboard/mitra/food';
import MitraCoupons from './pages/dashboard/mitra/coupons';
import MitraNewCoupon from './pages/dashboard/mitra/new-coupon';

// Animated page content wrapper — only the content fades/slides, NOT the shell
const PageContent = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    variants={pageTransition}
    initial="initial"
    animate="animate"
    exit="exit"
    className="flex-1 flex flex-col min-w-0"
  >
    {children}
  </motion.div>
);

// Persistent layout shell for Mitra dashboard
function MitraLayout() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/10">
      <Sidebar variant="mitra" />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen min-w-0">
        <TopNav variant="mitra" />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageContent><MitraDashboard /></PageContent>} />
            <Route path="/inventory" element={<Navigate to="/dashboard/mitra/food" replace />} />
            <Route path="/analytics" element={<PageContent><MitraAnalytics /></PageContent>} />
            <Route path="/history" element={<PageContent><MitraHistory /></PageContent>} />
            <Route path="/food" element={<PageContent><MitraFood /></PageContent>} />
            <Route path="/coupons" element={<PageContent><MitraCoupons /></PageContent>} />
            <Route path="/new-coupon" element={<PageContent><MitraNewCoupon /></PageContent>} />
            <Route path="/new-listing" element={<PageContent><MitraNewListing /></PageContent>} />
          </Routes>
        </AnimatePresence>
        <MobileNav variant="mitra" />
      </div>
    </div>
  );
}

// Persistent layout shell for Profile dashboard
function ProfileLayout() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen bg-background font-sans text-foreground overflow-x-hidden selection:bg-primary/10">
      <Sidebar variant="profile" />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen min-w-0">
        <TopNav variant="profile" />
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageContent><ProfileDashboard /></PageContent>} />
            <Route path="/store" element={<PageContent><ProfileStore /></PageContent>} />
            <Route path="/store/edit" element={<PageContent><ProfileEditStore /></PageContent>} />
            <Route path="/addresses" element={<PageContent><ProfileAddresses /></PageContent>} />
            <Route path="/wallet" element={<PageContent><ProfileWallet /></PageContent>} />
            <Route path="/settings" element={<PageContent><ProfileSettings /></PageContent>} />
          </Routes>
        </AnimatePresence>
        <MobileNav variant="profile" />
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/mitra" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/become-mitra" element={<BecomeMitraPage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/item/:id" element={<ItemPage />} />
      <Route path="/partner/:id" element={<PartnerPage />} />
      <Route path="/checkout" element={<CheckoutPage />} />
      <Route path="/dashboard/mitra/*" element={<MitraLayout />} />
      <Route path="/dashboard/profile/*" element={<ProfileLayout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <StoreProvider>
        <Router>
          <AppRoutes />
        </Router>
      </StoreProvider>
    </>
  );
}
