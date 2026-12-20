import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Award,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
  MessageCircle,
} from 'lucide-react'
import { BRAND, getProductBySlug, getRelatedProducts } from '../data/mandaraData'
import { useStore } from '../context/StoreContext'
import { formatINR, getDiscountPercent, isTouchDevice } from '../lib/utils'
import { ProductCard } from '../components/product/ProductCard'
import { SilkDivider } from '../components/motion/OrnamentalSVGs'

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore()

  const [activeIdx, setActiveIdx] = useState(0)
  const [selectedColor, setSelectedColor] = useState<string | undefined>()
  const [quantity, setQuantity] = useState(1)
  const [openAcc, setOpenAcc] = useState<string>('craft')
  const [zoom, setZoom] = useState({ x: 50, y: 50, active: false })

  useEffect(() => {
    if (product) {
      setActiveIdx(0)
      setQuantity(1)
      setSelectedColor(product.variants?.[0]?.color)
    }
  }, [product])

  if (!product) {
    return (
      <main className="flex min-h-[75vh] flex-col items-center justify-center bg-[#FAF5E9] px-6 pt-28 text-center">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
          Archive Notice
        </p>
        <h1 className="font-display mt-2 text-5xl font-light text-[#420D1B]">
          Weave not found
        </h1>
        <p className="mt-3 max-w-md font-sans-ui text-sm text-[#211613]/65">
          This piece may have moved in our heritage archive. Explore our full collection below.
        </p>
        <Link
          to="/explore"
          className="mt-8 bg-[#420D1B] px-8 py-3.5 font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#FAF5E9]"
        >
          Browse All Weaves
        </Link>
      </main>
    )
  }

  const gallery = product.images.length > 0 ? product.images : [product.image]
  const currentImg = gallery[activeIdx] || product.image
  const wishlisted = isWishlisted(product.id)
  const discount = getDiscountPercent(product.price, product.originalPrice)
  const related = getRelatedProducts(product, 4)

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      showToast('Product link copied gracefully', 'gold')
    } catch {
      showToast('Share link ready in your address bar', 'maroon')
    }
  }

  const onZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice()) return
    const rect = e.currentTarget.getBoundingClientRect()
    setZoom({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  const accordions = [
    {
      id: 'craft',
      title: 'Material & Craftsmanship',
      body: `${product.material}. ${product.craftsmanship}`,
    },
    {
      id: 'care',
      title: 'Care Instructions',
      body: product.care,
    },
    {
      id: 'delivery',
      title: 'Shipping & 7-Day Returns',
      body: 'Complimentary insured shipping across India. Dispatched in 24–48 business hours from Kanchipuram. Backed by our 7-day drape-and-decide return promise.',
    },
  ]

  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      <div className="mx-auto max-w-[1440px] px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#211613]/55"
        >
          <Link to="/" className="hover:text-[#420D1B]">Home</Link>
          <span>/</span>
          <Link to={`/collections/${product.collection}`} className="hover:text-[#420D1B]">
            {product.collectionLabel}
          </Link>
          <span>/</span>
          <span className="text-[#420D1B]">{product.name}</span>
        </nav>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: High-Res Magazine Gallery + Zoom Loupe */}
          <div className="lg:col-span-7">
            <div className="flex flex-col-reverse gap-4 sm:flex-row">
              {gallery.length > 1 && (
                <div className="flex gap-3 sm:w-20 sm:flex-col">
                  {gallery.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden border transition-all sm:w-full ${
                        i === activeIdx
                          ? 'border-[#420D1B] opacity-100'
                          : 'border-[#C5A059]/25 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`${product.name} angle ${i + 1}`} className="h-full w-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              )}

              <div
                onMouseMove={onZoomMove}
                onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
                data-cursor="ZOOM"
                className="relative flex-1 overflow-hidden border border-[#C5A059]/35 bg-[#F3ECDB]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImg}
                      src={currentImg}
                      alt={product.name}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45 }}
                      className="h-full w-full object-cover object-top transition-transform duration-300"
                      style={
                        zoom.active
                          ? {
                              transform: 'scale(2.1)',
                              transformOrigin: `${zoom.x}% ${zoom.y}%`,
                            }
                          : undefined
                      }
                    />
                  </AnimatePresence>
                </div>

                {/* Badges */}
                <div className="pointer-events-none absolute left-4 top-4 flex flex-col gap-2">
                  <span className="bg-[#420D1B] px-3 py-1 font-sans-ui text-[9px] uppercase tracking-[0.26em] text-[#E4D2AC]">
                    Handwoven
                  </span>
                  {discount && product.inStock && (
                    <span className="bg-[#C5A059] px-3 py-1 font-sans-ui text-[9px] font-medium uppercase tracking-[0.22em] text-[#211613]">
                      Save {discount}%
                    </span>
                  )}
                </div>
                <span className="pointer-events-none absolute bottom-4 right-4 bg-[#2C0711]/75 px-3 py-1 font-sans-ui text-[9px] uppercase tracking-[0.24em] text-[#E4D2AC]">
                  {activeIdx + 1} / {gallery.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Sticky Editorial Information Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[110px]">
              <div className="flex items-center justify-between gap-4">
                <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
                  {product.collectionLabel} Weave
                </p>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share product"
                  className="inline-flex items-center gap-1.5 font-sans-ui text-[10px] uppercase tracking-[0.2em] text-[#420D1B]/75 hover:text-[#420D1B]"
                >
                  <Share2 className="h-3.5 w-3.5 text-[#C5A059]" /> Share
                </button>
              </div>

              <h1 className="font-display mt-3 text-4xl font-light leading-tight text-[#420D1B] sm:text-5xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-4xl text-[#420D1B]">
                  {formatINR(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="font-sans-ui text-base text-[#211613]/45 line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                <span className="font-sans-ui text-[10px] uppercase tracking-[0.2em] text-[#211613]/55">
                  Incl. taxes
                </span>
              </div>

              <p className="mt-6 font-sans-ui text-sm font-light leading-relaxed text-[#211613]/78">
                {product.description}
              </p>

              {/* Color Variant Swatches */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-7 border-t border-[#C5A059]/25 pt-6">
                  <p className="font-sans-ui mb-3 text-[10px] uppercase tracking-[0.26em] text-[#420D1B]/70">
                    Available Shades &amp; Zari Tones: <span className="text-[#420D1B]">{selectedColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map((v, idx) => (
                      <button
                        key={v.color}
                        type="button"
                        onClick={() => {
                          setSelectedColor(v.color)
                          setActiveIdx(idx < gallery.length ? idx : 0)
                        }}
                        className={`flex items-center gap-2.5 border px-4 py-2.5 font-sans-ui text-xs uppercase tracking-[0.18em] transition-all ${
                          selectedColor === v.color
                            ? 'border-[#420D1B] bg-[#420D1B] text-[#FAF5E9]'
                            : 'border-[#C5A059]/45 text-[#420D1B] hover:border-[#420D1B]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/60"
                          style={{ backgroundColor: v.hex }}
                        />
                        {v.color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Availability */}
              <div className="mt-7 border-t border-[#C5A059]/25 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center border border-[#C5A059]/55">
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="px-3.5 py-2.5 text-[#420D1B] hover:bg-[#E4D2AC]/30 disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-5 font-sans-ui text-xs">{quantity}</span>
                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="px-3.5 py-2.5 text-[#420D1B] hover:bg-[#E4D2AC]/30 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span
                    className={`font-sans-ui text-[10px] uppercase tracking-[0.22em] ${
                      product.inStock ? 'text-[#234232]' : 'text-[#A66B70]'
                    }`}
                  >
                    {product.inStock
                      ? 'In Stock · Ready to dispatch in 24 hrs'
                      : 'Currently Reserved · Ask Concierge'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                {product.inStock ? (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        addToCart(product, quantity, selectedColor, e)
                        navigate('/checkout')
                      }}
                      className="zari-sweep w-full bg-[#C5A059] py-4 font-sans-ui text-[11px] font-medium uppercase tracking-[0.26em] text-[#211613] transition-colors hover:bg-[#E4D2AC]"
                    >
                      Buy Now · {formatINR(product.price * quantity)}
                    </button>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={(e) => addToCart(product, quantity, selectedColor, e)}
                        className="zari-sweep flex flex-1 items-center justify-center gap-2 bg-[#420D1B] py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] transition-colors hover:bg-[#2C0711]"
                      >
                        <ShoppingBag className="h-4 w-4" strokeWidth={1.4} />
                        Add to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label="Toggle wishlist"
                        className={`flex w-14 items-center justify-center border transition-colors ${
                          wishlisted
                            ? 'border-[#420D1B] bg-[#420D1B] text-[#E4D2AC]'
                            : 'border-[#C5A059]/60 text-[#420D1B] hover:border-[#420D1B]'
                        }`}
                      >
                        <Heart className="h-5 w-5" fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.4} />
                      </button>
                    </div>
                  </>
                ) : (
                  <a
                    href={`${BRAND.whatsappHref}?text=${encodeURIComponent(`Namaste Mandara! I would love to inquire about availability for ${product.name} (${product.id}).`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2.5 bg-[#420D1B] py-4 font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#FAF5E9] transition-colors hover:bg-[#2C0711]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C5A059]" />
                    Inquire via WhatsApp Concierge
                  </a>
                )}
              </div>

              {/* Specifications Quick Table */}
              <dl className="mt-8 grid grid-cols-2 gap-y-3 border-y border-[#C5A059]/25 py-5 text-xs">
                <dt className="font-sans-ui uppercase tracking-[0.2em] text-[#211613]/55">Origin</dt>
                <dd className="text-right font-medium text-[#420D1B]">{product.origin || 'South India'}</dd>
                <dt className="font-sans-ui uppercase tracking-[0.2em] text-[#211613]/55">Length</dt>
                <dd className="text-right font-medium text-[#420D1B]">{product.length || '6.3 m incl. blouse'}</dd>
                <dt className="font-sans-ui uppercase tracking-[0.2em] text-[#211613]/55">SKU</dt>
                <dd className="text-right font-medium text-[#420D1B]">{product.id}</dd>
              </dl>

              {/* Trust Badges */}
              <div className="mt-6 grid grid-cols-2 gap-3 text-[10px] uppercase tracking-[0.16em] text-[#420D1B]">
                <span className="flex items-center gap-2"><Award className="h-4 w-4 text-[#C5A059]" /> Handloom Certified</span>
                <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#C5A059]" /> Tested Pure Zari</span>
                <span className="flex items-center gap-2"><Truck className="h-4 w-4 text-[#C5A059]" /> Free Express Shipping</span>
                <span className="flex items-center gap-2"><RotateCcw className="h-4 w-4 text-[#C5A059]" /> 7-Day Easy Returns</span>
              </div>

              {/* Accordions */}
              <div className="mt-8 divide-y divide-[#C5A059]/25 border-y border-[#C5A059]/25">
                {accordions.map((acc) => {
                  const isOpen = openAcc === acc.id
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        onClick={() => setOpenAcc(isOpen ? '' : acc.id)}
                        className="flex w-full items-center justify-between py-4 text-left font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#420D1B]"
                      >
                        {acc.title}
                        <ChevronDown
                          className={`h-4 w-4 text-[#C5A059] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 font-sans-ui text-sm font-light leading-relaxed text-[#211613]/75">
                              {acc.body}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Related Weaves */}
        <div className="mt-24">
          <SilkDivider className="mb-12" />
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
                Curated Pairings
              </p>
              <h2 className="font-display mt-1 text-4xl font-light text-[#420D1B] sm:text-5xl">
                You may also <span className="italic text-[#A66B70]">fall for.</span>
              </h2>
            </div>
            <Link to="/explore" className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#420D1B]">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
