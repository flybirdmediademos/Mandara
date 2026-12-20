import React from 'react'
import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { PRODUCTS } from '../data/mandaraData'
import { useStore } from '../context/StoreContext'
import { ProductCard } from '../components/product/ProductCard'

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore()
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id))

  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
          Saved Collection
        </p>
        <h1 className="font-display mt-2 text-5xl font-light text-[#420D1B] sm:text-6xl">
          Your <span className="italic text-[#A66B70]">Wishlist.</span>
        </h1>

        {items.length === 0 ? (
          <div className="mt-14 border border-[#C5A059]/35 bg-[#F3ECDB]/55 py-24 text-center">
            <Heart className="mx-auto h-11 w-11 text-[#C5A059]" strokeWidth={1.1} />
            <h2 className="font-display mt-5 text-3xl font-light text-[#420D1B]">
              Your wishlist is empty
            </h2>
            <p className="mt-2 font-sans-ui text-sm text-[#211613]/65">
              Save weaves you love for later.
            </p>
            <Link
              to="/explore"
              className="zari-sweep mt-8 inline-block bg-[#420D1B] px-9 py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] hover:bg-[#2C0711]"
            >
              Explore Weaves
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
