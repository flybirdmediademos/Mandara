import React, { useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND } from '../data/mandaraData'
import { submitContactInquiry } from '../services/api'
import { useStore } from '../context/StoreContext'

const SUBJECTS = [
  'Bridal Styling Consultation',
  'Order Status & Shipping Inquiry',
  'Custom Weave / Bulk Customization',
  'General Question / Feedback',
]

export const ContactPage: React.FC = () => {
  const { showToast } = useStore()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(SUBJECTS[0])
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const res = await submitContactInquiry({ name, phone, email, subject, message })
    if (res.ok) {
      setSent(true)
      showToast(res.message, 'gold')
    } else {
      showToast(res.message, 'maroon')
    }
  }

  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      <section className="bg-[#420D1B] py-20 text-[#FAF5E9] sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.36em] text-[#C5A059]">
            Concierge &amp; Studio
          </p>
          <h1 className="font-display mt-3 text-5xl font-light sm:text-7xl">
            Visit &amp; <span className="italic text-[#E4D2AC]">Connect.</span>
          </h1>
          <p className="mt-4 max-w-2xl font-sans-ui text-sm font-light text-[#E4D2AC]/82">
            Private bridal consultations at our Kanchipuram Heritage Studio are hosted by prior
            appointment only.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-14">
        {/* Studio Details */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border-t border-[#C5A059]/45 pt-6">
            <MapPin className="h-5 w-5 text-[#C5A059]" strokeWidth={1.4} />
            <h2 className="font-display mt-3 text-2xl text-[#420D1B]">Heritage Studio</h2>
            <p className="mt-2 font-sans-ui text-sm leading-relaxed text-[#211613]/75">
              {BRAND.address}
            </p>
            <p className="mt-1 font-sans-ui text-xs italic text-[#A66B70]">
              By prior appointment only for bridal consultations.
            </p>
          </div>

          <div className="border-t border-[#C5A059]/45 pt-6">
            <Phone className="h-5 w-5 text-[#C5A059]" strokeWidth={1.4} />
            <h2 className="font-display mt-3 text-2xl text-[#420D1B]">Phone &amp; WhatsApp</h2>
            <a href={BRAND.phoneHref} className="mt-2 block font-sans-ui text-base text-[#420D1B] hover:underline">
              {BRAND.phone}
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-[#420D1B] px-6 py-3 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#FAF5E9] hover:bg-[#2C0711]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#C5A059]" /> Message on WhatsApp
            </a>
          </div>

          <div className="border-t border-[#C5A059]/45 pt-6">
            <Mail className="h-5 w-5 text-[#C5A059]" strokeWidth={1.4} />
            <h2 className="font-display mt-3 text-2xl text-[#420D1B]">Email Concierge</h2>
            <a href={BRAND.emailHref} className="mt-2 block font-sans-ui text-sm text-[#420D1B] hover:underline">
              {BRAND.email}
            </a>
            <p className="mt-2 flex items-center gap-2 font-sans-ui text-xs text-[#211613]/65">
              <Clock className="h-3.5 w-3.5 text-[#C5A059]" /> {BRAND.hours}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="border border-[#C5A059]/40 bg-[#F3ECDB]/55 p-8 sm:p-10">
            <h2 className="font-display text-3xl font-light text-[#420D1B]">Send an Inquiry</h2>
            <p className="mt-1 font-sans-ui text-xs text-[#211613]/60">
              Our studio typically replies within 24 business hours.
            </p>

            {sent ? (
              <div className="mt-8 border border-[#C5A059]/50 bg-[#FAF5E9] p-8 text-center">
                <p className="font-display text-3xl italic text-[#420D1B]">
                  Thank you for writing to Mandara.
                </p>
                <p className="mt-2 font-sans-ui text-sm text-[#211613]/70">
                  Our Kanchipuram concierge will connect with you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false)
                    setName('')
                    setPhone('')
                    setEmail('')
                    setMessage('')
                  }}
                  className="mt-6 border border-[#420D1B] px-6 py-2.5 font-sans-ui text-[10px] uppercase tracking-[0.24em] text-[#420D1B]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-sans-ui text-[10px] uppercase tracking-[0.22em] text-[#420D1B]/75">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your occasion, preferred weave, or inquiry..."
                    className="mt-1.5 w-full border border-[#C5A059]/45 bg-[#FAF5E9] px-4 py-3 text-sm focus:border-[#420D1B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="zari-sweep w-full bg-[#420D1B] py-4 font-sans-ui text-[11px] uppercase tracking-[0.26em] text-[#FAF5E9] hover:bg-[#2C0711]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
