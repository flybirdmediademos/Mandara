import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, ShieldCheck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../lib/utils'
import type { OrderRecord } from '../types'
import { MandalaOrnament } from '../components/motion/OrnamentalSVGs'

const STEPS = ['Delivery', 'Payment', 'Review'] as const

export const CheckoutPage: React.FC = () => {
  const { cart, cartTotal, user, placeOrder, showToast } = useStore()
  const [step, setStep] = useState(0)
  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [email, setEmail] = useState(user?.email || '')
  const [address, setAddress] = useState('')
  const [city, setCity] = useState('')
  const [stateName, setStateName] = useState('Tamil Nadu')
  const [pincode, setPincode] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<
    'UPI / Razorpay' | 'Card / Netbanking' | 'Cash on Delivery'
  >('UPI / Razorpay')
  const [confirmed, setConfirmed] = useState<OrderRecord | null>(null)

  const goNext = () => {
    if (step === 0) {
      if (!name.trim() || !phone.trim() || !address.trim() || !city.trim() || !pincode.trim()) {
        showToast('Please complete all required delivery details.', 'maroon')
        return
      }
    }
    setStep((s) => Math.min(2, s + 1))
  }

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim() || !address.trim() || !pincode.trim()) {
      setStep(0)
      showToast('Please complete all required delivery details.', 'maroon')
      return
    }
    const order = placeOrder({
      items: cart.map((i) => ({
        name: i.product.name,
        quantity: i.quantity,
        price: i.product.price,
        image: i.product.image,
        color: i.selectedColor,
      })),
      total: cartTotal,
      paymentMethod,
      customerName: name.trim(),
      address: `${address.trim()}, ${city.trim()}, ${stateName} — ${pincode.trim()}`,
    })
    setConfirmed(order)
  }

  if (confirmed) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#390D1C] px-6 py-32 text-[#FAF5EB]">
        <MandalaOrnament className="animate-slow-spin pointer-events-none absolute h-[520px] w-[520px] text-[#BFA16A]/12" />
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-xl border border-[#BFA16A]/55 bg-[#240711]/92 p-10 text-center shadow-2xl sm:p-14"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.18, type: 'spring', stiffness: 200 }}
          >
            <CheckCircle2 className="mx-auto h-14 w-14 text-[#BFA16A]" strokeWidth={1.2} />
          </motion.div>
          <p className="font-sans-ui mt-6 text-[10px] uppercase tracking-[0.36em] text-[#BFA16A]">
            Order Confirmed · {confirmed.id}
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-normal sm:text-5xl">
            Thank you, <span className="font-display italic text-[#E5D5B8]">{confirmed.customerName}.</span>
          </h1>
          <p className="mt-4 font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/82">
            Your Mandara weave request has been recorded in preview mode. No real payment was
            charged. When connected to the live payment gateway, your heirloom ships insured from
            Kanchipuram within 24–48 hours.
          </p>
          <div className="mt-8 border-y border-[#BFA16A]/25 py-4 text-xs text-[#FAF5EB]/85">
            <div className="flex justify-between py-1">
              <span className="text-[#E5D5B8]/70">Payment Method</span>
              <span>{confirmed.paymentMethod}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#E5D5B8]/70">Order Total</span>
              <span className="font-medium text-[#E5D5B8]">{formatINR(confirmed.total)}</span>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/account"
              className="border border-[#BFA16A] px-7 py-3 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#E5D5B8] hover:bg-[#BFA16A]/15"
            >
              View Order History
            </Link>
            <Link
              to="/explore"
              className="bg-[#BFA16A] px-7 py-3 font-sans-ui text-[10px] font-medium uppercase tracking-[0.24em] text-[#1C1412] hover:bg-[#E5D5B8]"
            >
              Continue Exploring
            </Link>
          </div>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#FAF5EB] pt-[86px] text-[#1C1412]">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 lg:py-24">
        <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#581C2D]">
          Secure Checkout
        </p>
        <h1 className="font-editorial mt-2 text-5xl font-normal text-[#390D1C]">
          Complete your <span className="font-display italic text-[#581C2D]">Order.</span>
        </h1>

        {cart.length === 0 ? (
          <div className="mt-12 border border-[#BFA16A]/35 bg-[#F2EADD]/55 p-16 text-center">
            <p className="font-display text-3xl text-[#390D1C]">Your bag is currently empty.</p>
            <Link
              to="/explore"
              className="mt-6 inline-block bg-[#390D1C] px-8 py-3.5 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#FAF5EB]"
            >
              Browse Weaves
            </Link>
          </div>
        ) : (
          <>
            {/* Clean Multi-Step Progress Indicator */}
            <div className="mt-10 flex items-center gap-4 border-b border-[#BFA16A]/30 pb-6">
              {STEPS.map((label, idx) => (
                <React.Fragment key={label}>
                  <button
                    type="button"
                    onClick={() => idx <= step && setStep(idx)}
                    className={`flex items-center gap-2.5 font-sans-ui text-[11px] uppercase tracking-[0.24em] transition-colors ${
                      idx === step
                        ? 'font-medium text-[#390D1C]'
                        : idx < step
                          ? 'text-[#BFA16A]'
                          : 'text-[#1C1412]/35'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] ${
                        idx <= step
                          ? 'border-[#390D1C] bg-[#390D1C] text-[#FAF5EB]'
                          : 'border-[#BFA16A]/45 text-[#1C1412]/45'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                  {idx < STEPS.length - 1 && (
                    <span className="h-px flex-1 bg-[#BFA16A]/30">
                      <span
                        className="block h-full origin-left bg-[#390D1C] transition-transform duration-300"
                        style={{ transform: `scaleX(${idx < step ? 1 : 0})` }}
                      />
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <form onSubmit={handleConfirm} className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="border border-[#BFA16A]/38 bg-[#F2EADD]/45 p-7"
                    >
                      <h2 className="font-editorial text-2xl text-[#390D1C]">Delivery Details</h2>
                      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                            Full Name *
                          </label>
                          <input
                            required
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                            Phone / WhatsApp *
                          </label>
                          <input
                            required
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                            Email (for tracking &amp; receipt)
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                            Street Address *
                          </label>
                          <input
                            required
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                            City *
                          </label>
                          <input
                            required
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-4 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                              State
                            </label>
                            <input
                              type="text"
                              value={stateName}
                              onChange={(e) => setStateName(e.target.value)}
                              className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-3 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]/75">
                              PIN Code *
                            </label>
                            <input
                              required
                              type="text"
                              maxLength={6}
                              value={pincode}
                              onChange={(e) => setPincode(e.target.value)}
                              className="mt-1.5 w-full border border-[#BFA16A]/45 bg-[#FAF5EB] px-3 py-3 text-sm focus:border-[#390D1C] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="mt-7 flex justify-end">
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center gap-2 bg-[#390D1C] px-7 py-3.5 font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#FAF5EB] hover:bg-[#240711]"
                        >
                          Continue to Payment <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="border border-[#BFA16A]/38 bg-[#F2EADD]/45 p-7"
                    >
                      <h2 className="font-editorial text-2xl text-[#390D1C]">Payment Preference</h2>
                      <p className="mt-1 font-sans-ui text-xs text-[#1C1412]/60">
                        Interactive preview — connects directly to Razorpay, PhonePe &amp; UPI in production.
                      </p>
                      <div className="mt-6 space-y-3">
                        {(['UPI / Razorpay', 'Card / Netbanking', 'Cash on Delivery'] as const).map(
                          (method) => (
                            <label
                              key={method}
                              className={`flex cursor-pointer items-center justify-between border px-5 py-4 transition-all ${
                                paymentMethod === method
                                  ? 'border-[#390D1C] bg-[#390D1C] text-[#FAF5EB]'
                                  : 'border-[#BFA16A]/45 bg-[#FAF5EB] text-[#390D1C]'
                              }`}
                            >
                              <span className="font-sans-ui text-xs uppercase tracking-[0.2em]">
                                {method}
                              </span>
                              <input
                                type="radio"
                                name="payment"
                                checked={paymentMethod === method}
                                onChange={() => setPaymentMethod(method)}
                                className="accent-[#BFA16A]"
                              />
                            </label>
                          )
                        )}
                      </div>
                      <div className="mt-7 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setStep(0)}
                          className="inline-flex items-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" /> Back
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="inline-flex items-center gap-2 bg-[#390D1C] px-7 py-3.5 font-sans-ui text-[11px] uppercase tracking-[0.24em] text-[#FAF5EB] hover:bg-[#240711]"
                        >
                          Review Order <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.25 }}
                      className="border border-[#BFA16A]/38 bg-[#F2EADD]/45 p-7"
                    >
                      <h2 className="font-editorial text-2xl text-[#390D1C]">Review &amp; Confirm</h2>
                      <div className="mt-6 space-y-4 text-sm">
                        <div className="border-b border-[#BFA16A]/25 pb-4">
                          <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#581C2D]">
                            Shipping To
                          </p>
                          <p className="mt-1 font-medium text-[#390D1C]">{name} · {phone}</p>
                          <p className="text-[#1C1412]/75">
                            {address}, {city}, {stateName} — {pincode}
                          </p>
                        </div>
                        <div className="border-b border-[#BFA16A]/25 pb-4">
                          <p className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#581C2D]">
                            Payment Method
                          </p>
                          <p className="mt-1 font-medium text-[#390D1C]">{paymentMethod}</p>
                        </div>
                      </div>
                      <div className="mt-7 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-2 font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#390D1C]"
                        >
                          <ArrowLeft className="h-3.5 w-3.5" /> Back
                        </button>
                        <button
                          type="submit"
                          className="zari-sweep inline-flex items-center gap-2 bg-[#390D1C] px-8 py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5EB] hover:bg-[#240711]"
                        >
                          <Lock className="h-3.5 w-3.5 text-[#BFA16A]" />
                          Confirm Order · {formatINR(cartTotal)}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-5">
                <div className="sticky top-[110px] border border-[#BFA16A]/45 bg-[#F2EADD]/75 p-7">
                  <h2 className="font-editorial text-2xl text-[#390D1C]">In Your Trousseau</h2>
                  <div className="mt-5 max-h-72 divide-y divide-[#BFA16A]/20 overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.selectedColor || 'std'}`}
                        className="flex items-center gap-3 py-3"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="h-16 w-12 border border-[#BFA16A]/35 object-cover object-top"
                        />
                        <div className="flex-1">
                          <p className="font-display text-lg leading-tight text-[#390D1C]">
                            {item.product.name}
                          </p>
                          <p className="font-sans-ui text-[10px] uppercase tracking-[0.18em] text-[#1C1412]/55">
                            Qty {item.quantity}
                            {item.selectedColor ? ` · ${item.selectedColor}` : ''}
                          </p>
                        </div>
                        <span className="font-sans-ui text-xs text-[#390D1C]">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 space-y-2 border-t border-[#BFA16A]/30 pt-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#1C1412]/65">Insured Shipping</span>
                      <span className="text-[#234232]">Complimentary</span>
                    </div>
                    <div className="flex items-baseline justify-between pt-2">
                      <span className="font-sans-ui text-xs uppercase tracking-[0.22em] text-[#390D1C]">
                        Total Payable
                      </span>
                      <span className="font-editorial text-3xl text-[#390D1C]">
                        {formatINR(cartTotal)}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 flex items-center justify-center gap-1.5 font-sans-ui text-[10px] text-[#390D1C]/65">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#BFA16A]" /> Insured Kanchipuram dispatch
                  </p>
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </main>
  )
}
