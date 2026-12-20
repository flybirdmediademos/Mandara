import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, Heart, LayoutGrid, Rows3, ShoppingBag, ArrowRight } from 'lucide-react'
import { PRODUCTS } from '../../data/mandaraData'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../lib/utils'
import { ProductCard } from '../product/ProductCard'
import { RevealMask } from '../motion/RevealText'

export const Chapter05FloatingGallery: React.FC = () => {
  const [viewMode, setViewMode] = useState<'editorial' | 'grid'>('editorial')
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore()

  // Showcase authentic uploaded Mandara sarees first + curated icons (all in-stock)
  const items = [
    ...PRODUCTS.filter((p) => p.isRealUpload && p.inStock).slice(0, 5),
    ...PRODUCTS.filter((p) => !p.isRealUpload && p.inStock && p.featured).slice(0, 3),
  ]

  // Asymmetric magazine layout spans for editorial mode
  const layoutClasses = [
    'lg:col-span-6 lg:col-start-1',
    'lg:col-span-4 lg:col-start-9 lg:mt-28',
    'lg:col-span-4 lg:col-start-2 lg:mt-20',
    'lg:col-span-5 lg:col-start-7 lg:-mt-16',
    'lg:col-span-5 lg:col-start-1 lg:mt-24',
    'lg:col-span-5 lg:col-start-8 lg:mt-6',
    'lg:col-span-4 lg:col-start-3 lg:mt-20',
    'lg:col-span-4 lg:col-start-9 lg:-mt-10',
  ]

  return (
    <section
      aria-label="The Floating Product Gallery"
      className="relative overflow-hidden bg-[#FAF5EB]/90 py-24 text-[#1C1412] sm:py-32"
    >
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
        {/* Header & View Mode Toggle */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#BFA16A]/35 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans-ui mb-2 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.36em] text-[#581C2D]">
              <span className="h-px w-8 bg-[#BFA16A]" />
              Chapter 05 · Magazine Exhibition
            </p>
            <RevealMask>
              <h2 className="font-editorial text-4xl font-normal leading-tight text-[#390D1C] sm:text-6xl">
                The Floating <span className="font-display italic text-[#581C2D]">Gallery.</span>
              </h2>
            </RevealMask>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex border border-[#BFA16A]/55 bg-[#F2EADD] p-1">
              <button
                type="button"
                onClick={() => setViewMode('editorial')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 font-sans-ui text-[10px] uppercase tracking-[0.2em] transition-all ${
                  viewMode === 'editorial'
                    ? 'bg-[#390D1C] text-[#FAF5EB]'
                    : 'text-[#390D1C]/70 hover:text-[#390D1C]'
                }`}
              >
                <Rows3 className="h-3.5 w-3.5" /> Editorial
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 font-sans-ui text-[10px] uppercase tracking-[0.2em] transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#390D1C] text-[#FAF5EB]'
                    : 'text-[#390D1C]/70 hover:text-[#390D1C]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Grid
              </button>
            </div>
            <Link
              to="/explore"
              className="gold-link ml-2 font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#390D1C]"
            >
              Full Archive <ArrowRight className="h-3.5 w-3.5 text-[#BFA16A]" />
            </Link>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'editorial' ? (
            <motion.div
              key="editorial"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="mt-16 grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-x-10 lg:grid-cols-12 lg:gap-y-0"
            >
              {items.map((product, idx) => {
                const wishlisted = isWishlisted(product.id)
                const isLarge = idx === 0 || idx === 3 || idx === 4
                return (
                  <motion.article
                    key={product.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className={`gold-trace-card group relative ${layoutClasses[idx] || 'lg:col-span-4'}`}
                  >
                    <div className="relative">
                      <span className="font-editorial pointer-events-none absolute -top-7 left-0 z-0 text-5xl text-[#E5D5B8] lg:-left-6 lg:-top-9 lg:text-6xl">
                        0{idx + 1}
                      </span>

                      <div
                        className={`relative z-10 overflow-hidden border border-[#BFA16A]/40 bg-[#F2EADD] ${
                          isLarge ? 'aspect-[4/4.6]' : 'aspect-[3/4]'
                        }`}
                      >
                        <div className="trace-border" />
                        <Link to={`/products/${product.slug}`} data-cursor="VIEW" className="block h-full w-full">
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106"
                          />
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          aria-label="Toggle wishlist"
                          className={`absolute right-3.5 top-3.5 z-20 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all ${
                            wishlisted
                              ? 'border-[#BFA16A] bg-[#390D1C] text-[#E5D5B8]'
                              : 'border-[#FAF5EB]/70 bg-[#FAF5EB]/85 text-[#390D1C] hover:bg-[#390D1C] hover:text-[#FAF5EB]'
                          }`}
                        >
                          <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.4} />
                        </button>
                      </div>

                      {/* Floating Editorial Plaque */}
                      <div className="relative z-20 -mt-10 ml-auto w-[88%] border border-[#BFA16A]/45 bg-[#FAF5EB]/98 p-5 shadow-[0_18px_50px_rgba(28,20,18,0.1)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-sans-ui text-[9px] uppercase tracking-[0.28em] text-[#581C2D]">
                            {product.collectionLabel}
                          </span>
                          <span className="font-sans-ui text-[10px] text-[#390D1C]/60">
                            {product.material}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-baseline justify-between gap-4">
                          <Link
                            to={`/products/${product.slug}`}
                            className="font-editorial text-xl leading-snug text-[#390D1C] hover:underline sm:text-2xl"
                          >
                            {product.name}
                          </Link>
                          <span className="font-sans-ui shrink-0 text-sm font-medium text-[#390D1C]">
                            {formatINR(product.price)}
                          </span>
                        </div>
                        <div className="mt-4 flex items-center gap-4 border-t border-[#BFA16A]/25 pt-3">
                          <button
                            type="button"
                            onClick={(e) => addToCart(product, 1, undefined, e)}
                            className="inline-flex items-center gap-1.5 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C] hover:text-[#581C2D]"
                          >
                            <ShoppingBag className="h-3.5 w-3.5 text-[#BFA16A]" strokeWidth={1.5} />
                            Add to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => setQuickViewProduct(product)}
                            className="inline-flex items-center gap-1.5 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#1C1412]/60 hover:text-[#390D1C]"
                          >
                            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                            Quick View
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4"
            >
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
