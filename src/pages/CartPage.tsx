import React from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, ShieldCheck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../lib/utils'

export const CartPage: React.FC = () => {
  const { cart, cartTotal, updateQuantity, removeFromCart } = useStore()

  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#A66B70]">
          Mandara Trousseau
        </p>
        <h1 className="font-display mt-2 text-5xl font-light text-[#420D1B] sm:text-6xl">
          Your Shopping <span className="italic text-[#A66B70]">Bag.</span>
        </h1>

        {cart.length === 0 ? (
          <div className="mt-14 border border-[#C5A059]/35 bg-[#F3ECDB]/55 py-24 text-center">
            <ShoppingBag className="mx-auto h-11 w-11 text-[#C5A059]" strokeWidth={1.1} />
            <h2 className="font-display mt-5 text-3xl font-light text-[#420D1B]">
              Your bag is empty
            </h2>
            <p className="mt-2 font-sans-ui text-sm text-[#211613]/65">
              Let&apos;s find you a weave to fall for.
            </p>
            <Link
              to="/explore"
              className="zari-sweep mt-8 inline-block bg-[#420D1B] px-9 py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] hover:bg-[#2C0711]"
            >
              Browse Weaves
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="divide-y divide-[#C5A059]/25 border-y border-[#C5A059]/25 lg:col-span-8">
              {cart.map((item) => {
                const img =
                  item.product.variants?.find((v) => v.color === item.selectedColor)?.image ||
                  item.product.image
                return (
                  <div
                    key={`${item.product.id}-${item.selectedColor || 'std'}`}
                    className="flex gap-5 py-7"
                  >
                    <Link
                      to={`/products/${item.product.slug}`}
                      className="h-36 w-28 shrink-0 overflow-hidden border border-[#C5A059]/30 bg-[#F3ECDB]"
                    >
                      <img src={img} alt={item.product.name} className="h-full w-full object-cover object-top" />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-sans-ui text-[9px] uppercase tracking-[0.24em] text-[#A66B70]">
                            {item.product.collectionLabel}
                          </p>
                          <Link
                            to={`/products/${item.product.slug}`}
                            className="font-display text-2xl text-[#420D1B] hover:underline"
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-0.5 font-sans-ui text-xs text-[#211613]/60">
                            {item.product.material}
                            {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                          aria-label="Remove item"
                          className="text-[#211613]/40 hover:text-[#420D1B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-5">
                        <div className="flex items-center border border-[#C5A059]/50">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1, item.selectedColor)
                            }
                            className="px-3 py-1.5 text-[#420D1B]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-4 font-sans-ui text-xs">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1, item.selectedColor)
                            }
                            className="px-3 py-1.5 text-[#420D1B]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-2xl text-[#420D1B]">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="lg:col-span-4">
              <div className="border border-[#C5A059]/40 bg-[#F3ECDB]/75 p-7">
                <h2 className="font-display text-2xl text-[#420D1B]">Order Summary</h2>
                <div className="mt-6 space-y-3 border-b border-[#C5A059]/25 pb-5 font-sans-ui text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#211613]/65">Subtotal</span>
                    <span className="text-[#420D1B]">{formatINR(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#211613]/65">Insured Shipping</span>
                    <span className="text-[#234232]">Complimentary</span>
                  </div>
                </div>
                <div className="flex items-baseline justify-between py-5">
                  <span className="font-sans-ui text-xs uppercase tracking-[0.22em] text-[#420D1B]">
                    Total
                  </span>
                  <span className="font-display text-3xl text-[#420D1B]">
                    {formatINR(cartTotal)}
                  </span>
                </div>
                <Link
                  to="/checkout"
                  className="zari-sweep block w-full bg-[#420D1B] py-4 text-center font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] hover:bg-[#2C0711]"
                >
                  Proceed to Checkout
                </Link>
                <p className="mt-4 flex items-center justify-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.18em] text-[#420D1B]/70">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C5A059]" /> 100% Authentic Handloom
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
