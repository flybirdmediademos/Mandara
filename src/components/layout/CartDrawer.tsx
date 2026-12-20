import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X, ShieldCheck } from 'lucide-react'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../lib/utils'

export const CartDrawer: React.FC = () => {
  const { cart, cartTotal, isCartOpen, setCartOpen, updateQuantity, removeFromCart } = useStore()
  const navigate = useNavigate()

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[215] bg-[#211613]/65 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping bag drawer"
            className="fixed inset-y-0 right-0 z-[220] flex w-full max-w-[440px] flex-col border-l border-[#C5A059]/35 bg-[#FAF5E9] text-[#211613] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#C5A059]/25 px-6 py-5">
              <div>
                <p className="font-sans-ui text-[10px] uppercase tracking-[0.28em] text-[#A66B70]">
                  Mandara Trousseau
                </p>
                <h2 className="font-display text-2xl font-normal text-[#420D1B]">
                  Your Shopping Bag
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/35 text-[#420D1B] transition-colors hover:bg-[#420D1B] hover:text-[#FAF5E9]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag className="h-10 w-10 text-[#C5A059]/70" strokeWidth={1.1} />
                <h3 className="font-display mt-5 text-3xl font-light text-[#420D1B]">
                  Your bag is empty
                </h3>
                <p className="mt-2 font-sans-ui text-sm text-[#211613]/65">
                  Let&apos;s find you a weave to fall for.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false)
                    navigate('/explore')
                  }}
                  className="zari-sweep mt-8 border border-[#420D1B] bg-[#420D1B] px-8 py-3.5 font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#FAF5E9] transition-colors hover:bg-[#2C0711]"
                >
                  Browse Weaves
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 divide-y divide-[#C5A059]/20 overflow-y-auto px-6 py-2">
                  {cart.map((item) => {
                    const img =
                      item.product.variants?.find((v) => v.color === item.selectedColor)?.image ||
                      item.product.image
                    return (
                      <div
                        key={`${item.product.id}-${item.selectedColor || 'std'}`}
                        className="flex gap-4 py-5"
                      >
                        <Link
                          to={`/products/${item.product.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="h-28 w-20 shrink-0 overflow-hidden border border-[#C5A059]/25 bg-[#F3ECDB]"
                        >
                          <img
                            src={img}
                            alt={item.product.name}
                            className="h-full w-full object-cover object-top"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/products/${item.product.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-display text-lg leading-tight text-[#420D1B] hover:underline"
                            >
                              {item.product.name}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                              aria-label={`Remove ${item.product.name}`}
                              className="text-[#211613]/40 transition-colors hover:text-[#420D1B]"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.4} />
                            </button>
                          </div>
                          <p className="font-sans-ui mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#211613]/55">
                            {item.product.collectionLabel}
                            {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center border border-[#C5A059]/40">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity - 1,
                                    item.selectedColor
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="px-2.5 py-1 text-[#420D1B] hover:bg-[#E4D2AC]/30"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-3 font-sans-ui text-xs">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.product.id,
                                    item.quantity + 1,
                                    item.selectedColor
                                  )
                                }
                                aria-label="Increase quantity"
                                className="px-2.5 py-1 text-[#420D1B] hover:bg-[#E4D2AC]/30"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="font-sans-ui text-sm font-medium text-[#420D1B]">
                              {formatINR(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t border-[#C5A059]/30 bg-[#F3ECDB]/75 px-6 py-5">
                  <div className="mb-3 flex items-center gap-2 text-[#420D1B]">
                    <ShieldCheck className="h-4 w-4 text-[#C5A059]" strokeWidth={1.5} />
                    <span className="font-sans-ui text-[10px] uppercase tracking-[0.2em]">
                      Complimentary Insured Shipping Included
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between py-2">
                    <span className="font-sans-ui text-xs uppercase tracking-[0.22em] text-[#211613]/70">
                      Subtotal
                    </span>
                    <span className="font-display text-3xl text-[#420D1B]">
                      {formatINR(cartTotal)}
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false)
                        navigate('/checkout')
                      }}
                      className="zari-sweep w-full bg-[#420D1B] py-3.5 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] transition-colors hover:bg-[#2C0711]"
                    >
                      Proceed to Checkout
                    </button>
                    <Link
                      to="/cart"
                      onClick={() => setCartOpen(false)}
                      className="w-full border border-[#C5A059]/60 py-3 text-center font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#420D1B] transition-colors hover:bg-[#E4D2AC]/30"
                    >
                      View Full Bag
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
