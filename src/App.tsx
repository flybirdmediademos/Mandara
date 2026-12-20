import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { StoreProvider } from './context/StoreContext'
import { SmoothScroll } from './components/motion/SmoothScroll'
import { GlobalSilkWorld } from './components/motion/GlobalSilkWorld'
import { CustomCursor } from './components/motion/CustomCursor'
import { BackToTop } from './components/motion/BackToTop'
import { OpeningCurtain } from './components/layout/OpeningCurtain'
import { Navbar } from './components/layout/Navbar'
import { SearchOverlay } from './components/layout/SearchOverlay'
import { CartDrawer } from './components/layout/CartDrawer'
import { QuickViewModal } from './components/layout/QuickViewModal'
import { GlobalFeedback } from './components/layout/GlobalFeedback'
import { Footer } from './components/layout/Footer'

import { HomePage } from './pages/HomePage'
import { ExplorePage } from './pages/ExplorePage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { WishlistPage } from './pages/WishlistPage'
import { AccountPage } from './pages/AccountPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { PolicyPage } from './pages/PolicyPage'

const AppShell: React.FC = () => {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <SmoothScroll>
      {/* Keep a single high-performance WebGL context per route:
          Homepage runs the full-screen 3D Mandara Palace; inner pages run the subtle 3D Silk World */}
      {!isHome && (
        <>
          <div className="fixed inset-0 z-0 bg-[#240711]" aria-hidden="true" />
          <GlobalSilkWorld />
        </>
      )}
      <div className="film-grain" aria-hidden="true" />
      <OpeningCurtain />
      <CustomCursor />
      <GlobalFeedback />
      <Navbar />
      <SearchOverlay />
      <CartDrawer />
      <QuickViewModal />
      <BackToTop />

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-[2]"
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/collections/:slug" element={<ExplorePage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/policies/:type" element={<PolicyPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-[12]">
        <Footer />
      </div>
    </SmoothScroll>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  )
}

export default App
