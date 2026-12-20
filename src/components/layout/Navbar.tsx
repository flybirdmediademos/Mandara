import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Search, ShoppingBag, User, X, ArrowUpRight } from 'lucide-react'
import { BRAND, COLLECTIONS } from '../../data/mandaraData'
import { useStore } from '../../context/StoreContext'
import { Magnetic } from '../motion/Magnetic'

export const Navbar: React.FC = () => {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const { cartCount, wishlist, setCartOpen, setSearchOpen } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewCol, setPreviewCol] = useState(COLLECTIONS[0])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const useSolidSurface = scrolled || !isHome

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[120] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          useSolidSurface
            ? 'border-b border-[#BFA16A]/35 bg-[#390D1C]/96 shadow-[0_14px_45px_rgba(24,5,11,0.42)] backdrop-blur-md'
            : 'border-b border-[#FAF5EB]/10 bg-gradient-to-b from-[#1C1412]/70 via-[#1C1412]/25 to-transparent'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1480px] items-center justify-between px-5 transition-all duration-500 sm:px-9 lg:px-14 ${
            scrolled ? 'h-[68px]' : 'h-[86px]'
          }`}
        >
          {/* Left: Minimal Luxury Menu Trigger */}
          <div className="flex flex-1 items-center gap-6">
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open full-screen menu"
                className="group inline-flex items-center gap-3 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5EB] transition-colors hover:text-[#E5D5B8]"
              >
                <span className="flex w-6 flex-col gap-1.5">
                  <span className="block h-px w-full bg-[#BFA16A] transition-transform duration-300 group-hover:translate-x-0.5" />
                  <span className="block h-px w-4 bg-[#FAF5EB] transition-all duration-300 group-hover:w-full" />
                </span>
                <span className="hidden sm:inline">Menu</span>
              </button>
            </Magnetic>

            <nav aria-label="Quick links" className="hidden items-center gap-6 lg:flex">
              <Magnetic strength={0.16}>
                <Link
                  to="/collections/kanchipuram"
                  className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#FAF5EB]/85 hover:text-[#E5D5B8]"
                >
                  Kanchipuram
                </Link>
              </Magnetic>
              <Magnetic strength={0.16}>
                <Link
                  to="/collections/bridal"
                  className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#FAF5EB]/85 hover:text-[#E5D5B8]"
                >
                  Bridal
                </Link>
              </Magnetic>
            </nav>
          </div>

          {/* Center Original Brand Identity */}
          <Link
            to="/"
            aria-label="Mandara Home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <img
              src={BRAND.logo}
              alt="Mandara Original Emblem"
              className={`rounded-full bg-[#FAF5EB]/95 object-contain p-0.5 transition-all duration-500 ${
                scrolled ? 'h-8 w-8' : 'h-10 w-10'
              }`}
            />
            <div className="flex flex-col items-start">
              <span
                className={`font-telugu leading-none text-[#E5D5B8] transition-all duration-500 ${
                  scrolled ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'
                }`}
              >
                {BRAND.telugu}
              </span>
              <span
                className={`font-editorial font-normal tracking-[0.2em] text-[#FAF5EB] transition-all duration-500 sm:tracking-[0.28em] ${
                  scrolled ? 'text-[15px] sm:text-[17px]' : 'text-[17px] sm:text-[21px]'
                }`}
              >
                {BRAND.name}
              </span>
            </div>
          </Link>

          {/* Right Utility Actions */}
          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4">
            <Link
              to="/explore"
              className="gold-link mr-2 hidden font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#E5D5B8] xl:inline-flex"
            >
              Archive
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search weaves"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#FAF5EB] transition-colors hover:bg-[#BFA16A]/20 hover:text-[#E5D5B8]"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.45} />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length})`}
              className="relative hidden h-9 w-9 items-center justify-center rounded-full text-[#FAF5EB] transition-colors hover:bg-[#BFA16A]/20 hover:text-[#E5D5B8] sm:inline-flex"
            >
              <Heart className="h-[17px] w-[17px]" strokeWidth={1.45} />
              {wishlist.length > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#BFA16A] px-1 text-[9px] font-medium text-[#1C1412]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Account"
              className="hidden h-9 w-9 items-center justify-center rounded-full text-[#FAF5EB] transition-colors hover:bg-[#BFA16A]/20 hover:text-[#E5D5B8] sm:inline-flex"
            >
              <User className="h-[17px] w-[17px]" strokeWidth={1.45} />
            </Link>

            <button
              id="mandara-bag-target"
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open bag (${cartCount} items)`}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-[#BFA16A]/50 px-3.5 text-[#FAF5EB] transition-colors hover:border-[#BFA16A] hover:bg-[#BFA16A]/22"
            >
              <ShoppingBag className="h-[15px] w-[15px]" strokeWidth={1.45} />
              <span className="font-sans-ui text-[10px] tracking-[0.14em]">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* IMMERSIVE FULL-SCREEN NAVIGATION MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mandara Full Navigation"
            className="fixed inset-0 z-[225] flex flex-col overflow-y-auto bg-[#390D1C] text-[#FAF5EB]"
          >
            {/* Menu Top Bar */}
            <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between border-b border-[#BFA16A]/25 px-6 py-6 sm:px-10 lg:px-14">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="h-9 w-9 rounded-full bg-[#FAF5EB] p-0.5 object-contain"
                />
                <span className="font-editorial text-lg tracking-[0.28em] text-[#FAF5EB]">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.3em] text-[#E5D5B8] transition-colors hover:text-[#FAF5EB]"
              >
                Close <X className="h-5 w-5 text-[#BFA16A]" strokeWidth={1.3} />
              </button>
            </div>

            {/* Menu Body: Oversized Category Links + Hover-Controlled Original Image */}
            <div className="mx-auto grid w-full max-w-[1480px] flex-1 grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:px-14">
              <div className="lg:col-span-7">
                <p className="font-sans-ui mb-5 text-[10px] uppercase tracking-[0.36em] text-[#BFA16A]">
                  The Royal Collection Doors
                </p>
                <div className="divide-y divide-[#FAF5EB]/10">
                  {COLLECTIONS.map((col, idx) => (
                    <motion.div
                      key={col.slug}
                      initial={{ opacity: 0, x: -26 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.14 + idx * 0.055,
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        to={`/collections/${col.slug}`}
                        onMouseEnter={() => setPreviewCol(col)}
                        onFocus={() => setPreviewCol(col)}
                        className="group flex items-baseline justify-between py-3.5 sm:py-4"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span className="font-display text-sm italic text-[#BFA16A]">
                            {col.roman}
                          </span>
                          <span className="font-editorial text-3xl font-normal tracking-[0.02em] text-[#FAF5EB] transition-all duration-400 group-hover:translate-x-3 group-hover:italic group-hover:text-[#E5D5B8] sm:text-5xl">
                            {col.name}
                          </span>
                        </div>
                        <span className="hidden items-center gap-1.5 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#E5D5B8]/60 transition-colors group-hover:text-[#BFA16A] sm:inline-flex">
                          {col.weaveCountLabel} <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Secondary Navigation Row */}
                <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-t border-[#BFA16A]/25 pt-6 font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#E5D5B8]/85">
                  <Link to="/explore" className="gold-link hover:text-[#FAF5EB]">Explore All</Link>
                  <Link to="/about" className="gold-link hover:text-[#FAF5EB]">Heritage</Link>
                  <Link to="/contact" className="gold-link hover:text-[#FAF5EB]">Studio Contact</Link>
                  <Link to="/wishlist" className="gold-link hover:text-[#FAF5EB]">Wishlist ({wishlist.length})</Link>
                  <Link to="/account" className="gold-link hover:text-[#FAF5EB]">Member Access</Link>
                  <Link to="/cart" className="gold-link hover:text-[#FAF5EB]">Bag ({cartCount})</Link>
                </div>
              </div>

              {/* Right Hover-Controlled Original Category Photograph */}
              <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center">
                <div className="arch-frame-double relative aspect-[3/4] w-full max-w-[380px] overflow-hidden border border-[#BFA16A]/45 bg-[#240711]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={previewCol.slug}
                      src={previewCol.image}
                      alt={previewCol.name}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="arch-frame h-full w-full object-cover object-top"
                    />
                  </AnimatePresence>
                  <div className="arch-frame pointer-events-none absolute inset-0 bg-gradient-to-t from-[#390D1C]/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-6 bottom-6 text-center">
                    <p className="font-sans-ui text-[9px] uppercase tracking-[0.3em] text-[#BFA16A]">
                      {previewCol.tagline}
                    </p>
                    <p className="font-display mt-1 text-2xl italic text-[#FAF5EB]">
                      {previewCol.name}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Studio Line */}
            <div className="mx-auto flex w-full max-w-[1480px] flex-wrap items-center justify-between gap-4 border-t border-[#BFA16A]/20 px-6 py-5 text-[10px] uppercase tracking-[0.26em] text-[#E5D5B8]/65 sm:px-10 lg:px-14">
              <span>{BRAND.addressShort} · {BRAND.hours}</span>
              <span>{BRAND.phone} · {BRAND.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
