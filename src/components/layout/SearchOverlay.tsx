import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X, ArrowUpRight } from 'lucide-react'
import { PRODUCTS } from '../../data/mandaraData'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../lib/utils'

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setSearchOpen } = useStore()
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PRODUCTS.filter((p) => p.isRealUpload || p.trending).slice(0, 6)
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collectionLabel.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        (p.origin || '').toLowerCase().includes(q)
    ).slice(0, 8)
  }, [query])

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[210] overflow-y-auto bg-[#2C0711]/95 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Search Mandara weaves"
        >
          <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-16">
            <div className="flex items-center justify-between">
              <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">
                Search the Silk Archive
              </p>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="inline-flex items-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#E4D2AC] transition-colors hover:text-[#FAF5E9]"
              >
                ESC to Close <X className="h-4 w-4" strokeWidth={1.4} />
              </button>
            </div>

            <div className="relative mt-8 border-b border-[#C5A059]/60 pb-4">
              <Search
                className="absolute left-0 top-1/2 h-6 w-6 -translate-y-1/2 text-[#C5A059]"
                strokeWidth={1.3}
              />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Mandara silks, bridal zari, handlooms..."
                className="font-display w-full bg-transparent pl-10 pr-4 text-3xl font-light text-[#FAF5E9] placeholder-[#E4D2AC]/40 focus:outline-none sm:text-5xl"
              />
            </div>

            <div className="mt-10 flex items-center justify-between">
              <p className="font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#E4D2AC]/75">
                {query.trim()
                  ? `${results.length} matching weave${results.length === 1 ? '' : 's'}`
                  : 'Trending & Popular Weaves'}
              </p>
              <Link
                to="/explore"
                onClick={() => setSearchOpen(false)}
                className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.25em] text-[#C5A059]"
              >
                Explore All Weaves <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {results.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-display text-3xl font-light text-[#FAF5E9]">
                  No weaves matched “{query}”
                </p>
                <p className="mt-2 font-sans-ui text-sm text-[#E4D2AC]/70">
                  Try searching for Kanchipuram, Bridal, Tissue, Kalamkari, or Handloom.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {results.map((product, idx) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.35 }}
                  >
                    <Link
                      to={`/products/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="group block"
                    >
                      <div className="aspect-[3/4] overflow-hidden border border-[#C5A059]/25 bg-[#420D1B]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <p className="font-sans-ui mt-3 text-[9px] uppercase tracking-[0.24em] text-[#C5A059]">
                        {product.collectionLabel}
                      </p>
                      <h4 className="font-display mt-0.5 text-lg leading-snug text-[#FAF5E9] group-hover:text-[#E4D2AC]">
                        {product.name}
                      </h4>
                      <p className="font-sans-ui text-xs text-[#E4D2AC]/80">
                        {formatINR(product.price)}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
