import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, Rows3, SlidersHorizontal, X } from 'lucide-react'
import { COLLECTIONS, PRODUCTS, getCollectionBySlug } from '../data/mandaraData'
import { ProductCard } from '../components/product/ProductCard'
import { SilkDivider } from '../components/motion/OrnamentalSVGs'

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name'

export const ExplorePage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>()
  const activeCollection = slug ? getCollectionBySlug(slug) : undefined

  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [inStockOnly, setInStockOnly] = useState(false)
  const [maxPrice, setMaxPrice] = useState<number>(60000)
  const [viewMode, setViewMode] = useState<'editorial' | 'grid'>('grid')
  const [filterOpen, setFilterOpen] = useState(false)

  const filtered = useMemo(() => {
    let list = activeCollection
      ? PRODUCTS.filter((p) => p.collection === activeCollection.slug)
      : [...PRODUCTS]

    if (inStockOnly) list = list.filter((p) => p.inStock)
    list = list.filter((p) => p.price <= maxPrice)

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list.sort((a, b) => b.price - a.price)
        break
      case 'name':
        list.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        list.sort((a, b) => {
          if (a.isRealUpload && !b.isRealUpload) return -1
          if (!a.isRealUpload && b.isRealUpload) return 1
          if (a.inStock && !b.inStock) return -1
          if (!a.inStock && b.inStock) return 1
          return 0
        })
    }
    return list
  }, [activeCollection, sortBy, inStockOnly, maxPrice])

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-[86px] text-[#1C1412]">
      {/* Cinematic Category Introduction */}
      <section className="relative overflow-hidden bg-[#390D1C] py-16 text-[#FAF5EB] sm:py-24">
        {activeCollection && (
          <img
            src={activeCollection.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-top opacity-24"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#390D1C] via-[#390D1C]/82 to-transparent"
        />
        <div className="relative z-10 mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-14">
          <nav aria-label="Breadcrumb" className="mb-4 font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#E5D5B8]/75">
            <Link to="/" className="hover:text-[#FAF5EB]">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/explore" className="hover:text-[#FAF5EB]">Weaves</Link>
            {activeCollection && (
              <>
                <span className="mx-2">/</span>
                <span className="text-[#FAF5EB]">{activeCollection.name}</span>
              </>
            )}
          </nav>

          <p className="font-sans-ui text-[10px] uppercase tracking-[0.36em] text-[#BFA16A]">
            {activeCollection ? `${activeCollection.roman} · ${activeCollection.weaveCountLabel}` : 'The Mandara Archive'}
          </p>
          <h1 className="font-editorial mt-2 text-5xl font-normal leading-tight sm:text-7xl">
            {activeCollection ? activeCollection.name : 'All Handwoven'}{' '}
            {!activeCollection && <span className="font-display italic text-[#E5D5B8]">Weaves.</span>}
          </h1>
          <p className="mt-4 max-w-2xl font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/86 sm:text-base">
            {activeCollection
              ? activeCollection.description
              : 'Every saree curated across Kanchipuram, Uppada, Gadwal, Mangalagiri, Pochampally, and Chettinad — ready to unfold and treasure.'}
          </p>
        </div>
      </section>

      {/* Filter & View Controls Ribbon */}
      <section className="sticky top-[68px] z-40 border-b border-[#BFA16A]/35 bg-[#FAF5EB]/96 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-14">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            <Link
              to="/explore"
              className={`shrink-0 border px-4 py-2 font-sans-ui text-[10px] uppercase tracking-[0.22em] transition-all ${
                !activeCollection
                  ? 'border-[#390D1C] bg-[#390D1C] text-[#FAF5EB]'
                  : 'border-[#BFA16A]/45 text-[#390D1C] hover:border-[#390D1C]'
              }`}
            >
              All Weaves
            </Link>
            {COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                className={`shrink-0 border px-4 py-2 font-sans-ui text-[10px] uppercase tracking-[0.22em] transition-all ${
                  activeCollection?.slug === col.slug
                    ? 'border-[#390D1C] bg-[#390D1C] text-[#FAF5EB]'
                    : 'border-[#BFA16A]/45 text-[#390D1C] hover:border-[#390D1C]'
                }`}
              >
                {col.shortName}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#1C1412]/55 md:inline">
              {filtered.length} Weaves
            </span>

            <div className="hidden border border-[#BFA16A]/50 bg-[#F2EADD] p-0.5 sm:inline-flex">
              <button
                type="button"
                onClick={() => setViewMode('editorial')}
                aria-label="Editorial staggered view"
                className={`p-1.5 transition-colors ${viewMode === 'editorial' ? 'bg-[#390D1C] text-[#FAF5EB]' : 'text-[#390D1C]/65'}`}
              >
                <Rows3 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Standard grid view"
                className={`p-1.5 transition-colors ${viewMode === 'grid' ? 'bg-[#390D1C] text-[#FAF5EB]' : 'text-[#390D1C]/65'}`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFilterOpen(true)}
              className="inline-flex items-center gap-2 border border-[#BFA16A]/60 px-3.5 py-2 font-sans-ui text-[10px] uppercase tracking-[0.2em] text-[#390D1C] hover:bg-[#E5D5B8]/35"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#BFA16A]" />
              Filter
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="border border-[#BFA16A]/60 bg-[#FAF5EB] px-3 py-2 font-sans-ui text-[10px] uppercase tracking-[0.18em] text-[#390D1C] focus:border-[#390D1C] focus:outline-none"
            >
              <option value="featured">Curated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid / Editorial Asymmetrical View */}
      <section className="mx-auto max-w-[1480px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        {filtered.length === 0 ? (
          <div className="border border-[#BFA16A]/40 bg-[#F2EADD]/55 py-24 text-center">
            <p className="font-display text-3xl font-light text-[#390D1C]">
              No weaves match these filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setInStockOnly(false)
                setMaxPrice(60000)
              }}
              className="mt-6 border border-[#390D1C] px-7 py-3 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#390D1C] hover:bg-[#390D1C] hover:text-[#FAF5EB]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className={
              viewMode === 'editorial'
                ? 'grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3'
                : 'grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            }
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product, idx) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={viewMode === 'editorial' && idx % 3 === 1 ? 'lg:mt-14' : ''}
                >
                  <ProductCard
                    product={product}
                    aspect={viewMode === 'editorial' && idx % 3 === 0 ? 'aspect-[4/4.8]' : 'aspect-[3/4]'}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <SilkDivider className="mt-20" />
      </section>

      {/* Animated Filter Drawer */}
      <AnimatePresence>
        {filterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFilterOpen(false)}
              className="fixed inset-0 z-[210] bg-[#1C1412]/62"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[215] flex w-full max-w-sm flex-col border-l border-[#BFA16A]/35 bg-[#FAF5EB] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#BFA16A]/30 pb-4">
                <h2 className="font-editorial text-2xl text-[#390D1C]">Refine Weaves</h2>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  aria-label="Close filters"
                  className="text-[#390D1C]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-8 space-y-8">
                <div>
                  <label className="font-sans-ui mb-3 block text-[10px] uppercase tracking-[0.26em] text-[#581C2D]">
                    Maximum Price: ₹{maxPrice.toLocaleString('en-IN')}
                  </label>
                  <input
                    type="range"
                    min={2000}
                    max={60000}
                    step={1000}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-[#390D1C]"
                  />
                  <div className="mt-1 flex justify-between font-sans-ui text-[10px] text-[#1C1412]/55">
                    <span>₹2,000</span>
                    <span>₹60,000</span>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between border-y border-[#BFA16A]/25 py-4">
                  <span className="font-sans-ui text-xs uppercase tracking-[0.2em] text-[#390D1C]">
                    In Stock Only
                  </span>
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="h-4 w-4 accent-[#390D1C]"
                  />
                </label>
              </div>

              <div className="mt-auto flex gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setInStockOnly(false)
                    setMaxPrice(60000)
                  }}
                  className="flex-1 border border-[#BFA16A]/60 py-3 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  className="flex-1 bg-[#390D1C] py-3 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#FAF5EB]"
                >
                  Apply ({filtered.length})
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  )
}
