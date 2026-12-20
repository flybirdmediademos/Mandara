import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import type { Product } from '../../types'
import { useStore } from '../../context/StoreContext'
import { formatINR, getDiscountPercent, isTouchDevice } from '../../lib/utils'

interface ProductCardProps {
  product: Product
  aspect?: string
  dark?: boolean
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  aspect = 'aspect-[3/4]',
  dark = false,
}) => {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore()
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [hovered, setHovered] = useState(false)

  const wishlisted = isWishlisted(product.id)
  const discount = getDiscountPercent(product.price, product.originalPrice)
  const altImage = product.images.length > 1 ? product.images[1] : null

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isTouchDevice()) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 5.5, ry: px * 5.5 })
  }

  const onLeave = () => {
    setHovered(false)
    setTilt({ rx: 0, ry: 0 })
  }

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="gold-trace-card group flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: hovered
          ? `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
    >
      {/* Image Frame */}
      <div
        className={`relative overflow-hidden ${aspect} ${
          dark
            ? 'border border-[#C5A059]/25 bg-[#2C0711]'
            : 'border border-[#C5A059]/25 bg-[#F3ECDB]'
        }`}
      >
        <div className="trace-border" />

        <Link
          to={`/products/${product.slug}`}
          data-cursor="VIEW"
          className="block h-full w-full"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              hovered && altImage
                ? 'scale-105 opacity-0'
                : 'scale-100 opacity-100 group-hover:scale-106'
            }`}
          />
          {altImage && (
            <img
              src={altImage}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hovered ? 'scale-105 opacity-100' : 'scale-100 opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col gap-1.5">
          {!product.inStock ? (
            <span className="bg-[#211613]/85 px-2.5 py-1 font-sans-ui text-[9px] uppercase tracking-[0.22em] text-[#E4D2AC]">
              Reserved
            </span>
          ) : (
            product.badge && (
              <span className="bg-[#420D1B] px-2.5 py-1 font-sans-ui text-[9px] uppercase tracking-[0.22em] text-[#E4D2AC]">
                {product.badge}
              </span>
            )
          )}
          {discount && product.inStock && (
            <span className="bg-[#C5A059] px-2.5 py-1 font-sans-ui text-[9px] font-medium uppercase tracking-[0.18em] text-[#211613]">
              −{discount}%
            </span>
          )}
        </div>

        {/* Floating Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-300 ${
            wishlisted
              ? 'scale-105 border-[#C5A059] bg-[#420D1B] text-[#E4D2AC]'
              : 'border-[#FAF5E9]/60 bg-[#FAF5E9]/80 text-[#420D1B] hover:border-[#420D1B] hover:bg-[#420D1B] hover:text-[#FAF5E9]'
          }`}
        >
          <Heart className="h-4 w-4" fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
        </button>

        {/* Hover Action Dock */}
        <div className="absolute inset-x-3 bottom-3 z-10 flex translate-y-2 gap-2 opacity-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            disabled={!product.inStock}
            onClick={(e) => addToCart(product, 1, undefined, e)}
            className={`zari-sweep flex flex-1 items-center justify-center gap-1.5 py-2.5 font-sans-ui text-[10px] uppercase tracking-[0.2em] backdrop-blur-md transition-colors ${
              product.inStock
                ? 'bg-[#420D1B]/95 text-[#FAF5E9] hover:bg-[#2C0711]'
                : 'cursor-not-allowed bg-[#211613]/75 text-[#E4D2AC]/70'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.4} />
            {product.inStock ? 'Add to Bag' : 'Reserved'}
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-[36px] w-[38px] items-center justify-center border border-[#C5A059]/65 bg-[#FAF5E9]/95 text-[#420D1B] transition-colors hover:bg-[#C5A059] hover:text-[#211613]"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-sans-ui text-[9px] uppercase tracking-[0.26em] ${
              dark ? 'text-[#C5A059]' : 'text-[#A66B70]'
            }`}
          >
            {product.collectionLabel}
          </span>
          {product.colorHex && (
            <span className="flex items-center gap-1">
              {product.variants ? (
                product.variants.map((v) => (
                  <span
                    key={v.color}
                    title={v.color}
                    className="h-2.5 w-2.5 rounded-full border border-[#C5A059]/60"
                    style={{ backgroundColor: v.hex }}
                  />
                ))
              ) : (
                <span
                  className="h-2.5 w-2.5 rounded-full border border-[#C5A059]/50"
                  style={{ backgroundColor: product.colorHex }}
                />
              )}
            </span>
          )}
        </div>

        <Link
          to={`/products/${product.slug}`}
          className={`font-display mt-1.5 text-xl font-normal leading-snug transition-colors ${
            dark
              ? 'text-[#FAF5E9] hover:text-[#E4D2AC]'
              : 'text-[#420D1B] hover:text-[#A66B70]'
          }`}
        >
          {product.name}
        </Link>

        <p
          className={`font-sans-ui mt-0.5 text-[11px] ${
            dark ? 'text-[#E4D2AC]/60' : 'text-[#211613]/55'
          }`}
        >
          {product.material}
        </p>

        <div className="mt-2.5 flex items-baseline gap-2.5">
          <span
            className={`font-sans-ui text-sm font-medium tracking-[0.04em] ${
              dark ? 'text-[#E4D2AC]' : 'text-[#420D1B]'
            }`}
          >
            {formatINR(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span
              className={`font-sans-ui text-xs line-through ${
                dark ? 'text-[#FAF5E9]/40' : 'text-[#211613]/40'
              }`}
            >
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
