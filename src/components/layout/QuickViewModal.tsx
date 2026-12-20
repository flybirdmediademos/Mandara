import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, ShoppingBag, X, ArrowUpRight, Sparkles } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR, getDiscountPercent } from '../../lib/utils'

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore()
  const [activeImage, setActiveImage] = useState('')
  const [selectedColor, setSelectedColor] = useState<string | undefined>()

  useEffect(() => {
    if (product) {
      setActiveImage(product.image)
      setSelectedColor(product.variants?.[0]?.color)
    }
  }, [product])

  if (!product) return null
  const discount = getDiscountPercent(product.price, product.originalPrice)
  const wishlisted = isWishlisted(product.id)

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[230] flex items-center justify-center p-4 sm:p-8"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="absolute inset-0 bg-[#211613]/72 backdrop-blur-[3px]"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto border border-[#C5A059]/45 bg-[#FAF5E9] shadow-2xl md:grid-cols-2 md:overflow-hidden"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/45 bg-[#FAF5E9]/90 text-[#420D1B] transition-colors hover:bg-[#420D1B] hover:text-[#FAF5E9]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>

          {/* Left Visual */}
          <div className="relative flex flex-col bg-[#F3ECDB]">
            <div className="relative aspect-[3/4] w-full overflow-hidden md:h-full md:aspect-auto">
              <img
                src={activeImage || product.image}
                alt={product.name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute left-4 top-4 flex flex-col gap-1.5">
                {product.badge && (
                  <span className="bg-[#420D1B] px-3 py-1 font-sans-ui text-[9px] uppercase tracking-[0.24em] text-[#E4D2AC]">
                    {product.badge}
                  </span>
                )}
                {discount && (
                  <span className="bg-[#C5A059] px-3 py-1 font-sans-ui text-[9px] font-medium uppercase tracking-[0.2em] text-[#211613]">
                    Save {discount}%
                  </span>
                )}
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 border-t border-[#C5A059]/20 p-3">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`h-14 w-11 overflow-hidden border transition-all ${
                      activeImage === img
                        ? 'border-[#420D1B] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="h-full w-full object-cover object-top" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="font-sans-ui text-[10px] uppercase tracking-[0.3em] text-[#A66B70]">
                {product.collectionLabel} Weave
              </p>
              <h2 className="font-display mt-2 text-3xl font-normal leading-tight text-[#420D1B] sm:text-4xl">
                {product.name}
              </h2>

              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-3xl text-[#420D1B]">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="font-sans-ui text-sm text-[#211613]/45 line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="mt-4 font-sans-ui text-sm leading-relaxed text-[#211613]/75">
                {product.description}
              </p>

              <div className="mt-5 space-y-2 border-y border-[#C5A059]/25 py-4 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="font-sans-ui uppercase tracking-[0.18em] text-[#211613]/55">
                    Material
                  </span>
                  <span className="text-right font-medium text-[#420D1B]">{product.material}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-sans-ui uppercase tracking-[0.18em] text-[#211613]/55">
                    Availability
                  </span>
                  <span className={`font-medium ${product.inStock ? 'text-[#234232]' : 'text-[#A66B70]'}`}>
                    {product.inStock ? 'In Stock · Ready in 24 hrs' : 'Currently Reserved'}
                  </span>
                </div>
              </div>

              {product.variants && product.variants.length > 0 && (
                <div className="mt-5">
                  <p className="font-sans-ui mb-2 text-[10px] uppercase tracking-[0.22em] text-[#211613]/60">
                    Shade: <span className="text-[#420D1B]">{selectedColor}</span>
                  </p>
                  <div className="flex gap-2.5">
                    {product.variants.map((v) => (
                      <button
                        key={v.color}
                        type="button"
                        onClick={() => {
                          setSelectedColor(v.color)
                          setActiveImage(v.image)
                        }}
                        className={`flex items-center gap-2 border px-3 py-1.5 font-sans-ui text-xs transition-all ${
                          selectedColor === v.color
                            ? 'border-[#420D1B] bg-[#420D1B] text-[#FAF5E9]'
                            : 'border-[#C5A059]/45 text-[#420D1B]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-white/50"
                          style={{ backgroundColor: v.hex }}
                        />
                        {v.color}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 space-y-3">
              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={!product.inStock}
                  onClick={(e) => {
                    addToCart(product, 1, selectedColor, e)
                    setQuickViewProduct(null)
                  }}
                  className={`zari-sweep flex flex-1 items-center justify-center gap-2 py-3.5 font-sans-ui text-[11px] uppercase tracking-[0.24em] transition-colors ${
                    product.inStock
                      ? 'bg-[#420D1B] text-[#FAF5E9] hover:bg-[#2C0711]'
                      : 'cursor-not-allowed bg-[#E4D2AC]/50 text-[#211613]/50'
                  }`}
                >
                  {product.inStock ? (
                    <>
                      <ShoppingBag className="h-4 w-4" strokeWidth={1.4} /> Add to Bag
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" strokeWidth={1.4} /> Reserved Heirloom
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                  className={`flex h-[48px] w-[48px] items-center justify-center border transition-colors ${
                    wishlisted
                      ? 'border-[#420D1B] bg-[#420D1B] text-[#E4D2AC]'
                      : 'border-[#C5A059]/55 text-[#420D1B] hover:border-[#420D1B]'
                  }`}
                >
                  <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
                </button>
              </div>
              <Link
                to={`/products/${product.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="flex w-full items-center justify-center gap-1.5 border border-[#C5A059]/55 py-2.5 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#420D1B] transition-colors hover:bg-[#E4D2AC]/25"
              >
                Explore Full Editorial View <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
