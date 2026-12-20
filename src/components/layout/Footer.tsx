import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { BRAND, COLLECTIONS } from '../../data/mandaraData'
import { submitNewsletter } from '../../services/api'
import { useStore } from '../../context/StoreContext'
import { CornerFiligree, MandalaOrnament, SilkDivider } from '../motion/OrnamentalSVGs'

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'done'>('idle')
  const { showToast } = useStore()

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await submitNewsletter(email.trim())
    if (res.ok) {
      setStatus('done')
      setEmail('')
      showToast(res.message, 'gold')
    } else {
      showToast(res.message, 'maroon')
    }
  }

  return (
    <footer
      aria-label="Chapter 09 — The Final Curtain"
      className="relative overflow-hidden bg-[#2E0916]/96 text-[#FAF5EB]"
    >
      {/* Subtle rotating ornamental mandala backdrop */}
      <MandalaOrnament className="animate-slow-spin pointer-events-none absolute -right-40 -top-36 h-[540px] w-[540px] text-[#BFA16A]/10" />

      {/* Animated golden silk thread across the curtain */}
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-24 h-48 w-full opacity-25"
        aria-hidden="true"
      >
        <motion.path
          d="M-40 160 C 280 40, 560 220, 820 110 C 1080 10, 1280 190, 1480 80"
          stroke="#BFA16A"
          strokeWidth="1.1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M-40 190 C 320 90, 620 230, 920 130 C 1180 50, 1340 200, 1480 140"
          stroke="#E5D5B8"
          strokeWidth="0.65"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 2.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Ornamental top-corner filigree */}
      <CornerFiligree className="pointer-events-none absolute left-6 top-6 hidden h-11 w-11 text-[#BFA16A]/35 sm:block" />
      <CornerFiligree flip="tr" className="pointer-events-none absolute right-6 top-6 hidden h-11 w-11 text-[#BFA16A]/35 sm:block" />

      {/* The Mandara Letter — Newsletter Strip */}
      <div className="relative border-y border-[#BFA16A]/25 bg-[#240711]/70">
        <div className="mx-auto grid max-w-[1480px] grid-cols-1 items-center gap-8 px-6 py-16 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-20">
          <div className="lg:col-span-6">
            <p className="font-sans-ui text-[10px] uppercase tracking-[0.38em] text-[#BFA16A]">
              Chapter 09 · The Final Curtain
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-normal leading-tight text-[#FAF5EB] sm:text-5xl">
              Whispers of the loom, <span className="font-display italic text-[#E5D5B8]">in your inbox.</span>
            </h2>
            <p className="mt-3 max-w-lg font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/78">
              Weave stories, festival lookbooks, and quiet previews of new arrivals. Twice a month,
              never more.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-12">
            {status === 'done' ? (
              <div className="border border-[#BFA16A]/50 bg-[#390D1C]/80 px-6 py-5 text-center sm:text-left">
                <p className="font-display text-2xl italic text-[#E5D5B8]">
                  You&apos;re gracefully enrolled.
                </p>
                <p className="mt-1 font-sans-ui text-xs text-[#FAF5EB]/72">
                  Our next weave letter arrives soon from Kanchipuram.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3 sm:flex-row sm:items-stretch"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  aria-label="Email address for The Mandara Letter"
                  className="flex-1 border border-[#BFA16A]/45 bg-[#390D1C]/75 px-5 py-4 font-sans-ui text-sm text-[#FAF5EB] placeholder-[#E5D5B8]/45 transition-colors focus:border-[#BFA16A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="zari-sweep inline-flex items-center justify-center gap-2 bg-[#BFA16A] px-8 py-4 font-sans-ui text-[11px] font-medium uppercase tracking-[0.26em] text-[#1C1412] transition-colors hover:bg-[#E5D5B8]"
                >
                  Subscribe <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative mx-auto max-w-[1480px] px-6 py-16 sm:px-10 lg:px-14 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="h-12 w-12 rounded-full bg-[#FAF5EB] p-1 object-contain"
              />
              <div>
                <p className="font-telugu text-lg leading-none text-[#E5D5B8]">{BRAND.telugu}</p>
                <p className="font-sans-ui mt-1 text-[9px] tracking-[0.28em] text-[#BFA16A]">
                  {BRAND.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm font-sans-ui text-sm font-light leading-relaxed text-[#E5D5B8]/78">
              {BRAND.footerNote}
            </p>
            <div className="mt-6 space-y-2.5 text-xs text-[#FAF5EB]/82">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#BFA16A]" strokeWidth={1.4} />
                <span>{BRAND.address}</span>
              </p>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#E5D5B8]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#BFA16A]" strokeWidth={1.4} />
                <span>{BRAND.phone} · WhatsApp Concierge</span>
              </a>
              <a
                href={BRAND.emailHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#E5D5B8]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#BFA16A]" strokeWidth={1.4} />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-sans-ui text-[10px] uppercase tracking-[0.32em] text-[#BFA16A]">
              Shop
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FAF5EB]/80">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link to={`/collections/${col.slug}`} className="gold-link hover:text-[#E5D5B8]">
                    {col.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/explore" className="gold-link text-[#E5D5B8]">
                  Explore All Weaves
                </Link>
              </li>
            </ul>
          </div>

          {/* House of Mandara */}
          <div className="lg:col-span-3">
            <h3 className="font-sans-ui text-[10px] uppercase tracking-[0.32em] text-[#BFA16A]">
              House of Mandara
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FAF5EB]/80">
              <li><Link to="/about#our-story" className="gold-link hover:text-[#E5D5B8]">Our Story</Link></li>
              <li><Link to="/about#the-weavers" className="gold-link hover:text-[#E5D5B8]">The Weavers</Link></li>
              <li><Link to="/about#craftsmanship" className="gold-link hover:text-[#E5D5B8]">Craftsmanship</Link></li>
              <li><Link to="/about#journal" className="gold-link hover:text-[#E5D5B8]">Journal</Link></li>
              <li><Link to="/about#press" className="gold-link hover:text-[#E5D5B8]">Press</Link></li>
              <li><Link to="/about#careers" className="gold-link hover:text-[#E5D5B8]">Careers</Link></li>
            </ul>
          </div>

          {/* Assistance */}
          <div className="lg:col-span-2">
            <h3 className="font-sans-ui text-[10px] uppercase tracking-[0.32em] text-[#BFA16A]">
              Assistance
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#FAF5EB]/80">
              <li><Link to="/contact" className="gold-link hover:text-[#E5D5B8]">Contact Studio</Link></li>
              <li><Link to="/policies/shipping" className="gold-link hover:text-[#E5D5B8]">Shipping Policy</Link></li>
              <li><Link to="/policies/returns" className="gold-link hover:text-[#E5D5B8]">Returns &amp; Exchange</Link></li>
              <li><Link to="/policies/refund" className="gold-link hover:text-[#E5D5B8]">Refund Policy</Link></li>
              <li><Link to="/policies/care" className="gold-link hover:text-[#E5D5B8]">Care Guide</Link></li>
            </ul>
          </div>
        </div>

        {/* Final Cinematic Original Logo + Oversized Typography Reveal */}
        <div className="mt-16 overflow-hidden pt-6">
          <SilkDivider dark className="mb-10" />
          <motion.div
            initial={{ opacity: 0.25, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <motion.img
              src={BRAND.logo}
              alt="Mandara Original Mark"
              initial={{ scale: 0.72, opacity: 0, rotate: -14 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 h-16 w-16 rounded-full border border-[#BFA16A]/65 bg-[#FAF5EB] p-1.5 object-contain shadow-xl sm:h-20 sm:w-20"
            />
            <p className="font-editorial zari-shimmer-text select-none text-[clamp(3.4rem,13.5vw,12rem)] font-medium leading-[0.88] tracking-[0.22em]">
              MANDARA
            </p>
            <p className="font-sans-ui mt-4 text-[10px] font-medium uppercase tracking-[0.42em] text-[#F0D9A3]">
              The Timeless Silk Symphony · Est. {BRAND.established} · {BRAND.founders}
            </p>
          </motion.div>
        </div>

        {/* Bottom Legal & Payment Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#BFA16A]/22 pt-8 text-xs text-[#E5D5B8]/68 md:flex-row">
          <p>{BRAND.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {['UPI', 'Razorpay', 'Visa', 'Mastercard', 'RuPay', 'COD'].map((method) => (
              <span
                key={method}
                className="border border-[#BFA16A]/35 px-2.5 py-1 font-sans-ui text-[9px] uppercase tracking-[0.18em] text-[#E5D5B8]/82"
              >
                {method}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <Link to="/policies/privacy" className="hover:text-[#FAF5EB]">Privacy Policy</Link>
            <Link to="/policies/terms" className="hover:text-[#FAF5EB]">Terms of Service</Link>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#FAF5EB]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
