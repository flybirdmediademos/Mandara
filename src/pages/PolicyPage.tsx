import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { BRAND, POLICY_CONTENT } from '../data/mandaraData'
import { SilkDivider } from '../components/motion/OrnamentalSVGs'

export const PolicyPage: React.FC = () => {
  const { type } = useParams<{ type: string }>()
  const doc = POLICY_CONTENT[type || 'shipping'] || POLICY_CONTENT.shipping

  return (
    <main className="min-h-screen bg-[#FAF5E9] pt-[86px] text-[#211613]">
      <section className="bg-[#420D1B] py-16 text-[#FAF5E9] sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <p className="font-sans-ui text-[10px] uppercase tracking-[0.34em] text-[#C5A059]">
            House of Mandara · Policy
          </p>
          <h1 className="font-display mt-2 text-5xl font-light sm:text-6xl">{doc.title}</h1>
          <p className="mt-3 font-sans-ui text-sm font-light text-[#E4D2AC]/82">{doc.subtitle}</p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-20">
        <div className="space-y-10">
          {doc.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-3xl font-light text-[#420D1B]">{s.heading}</h2>
              <p className="mt-3 font-sans-ui text-base font-light leading-relaxed text-[#211613]/78">
                {s.body}
              </p>
            </section>
          ))}
        </div>

        <SilkDivider className="my-14" />

        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#211613]/70">
          <p>
            Questions? Reach{' '}
            <a href={BRAND.emailHref} className="text-[#420D1B] underline decoration-[#C5A059]">
              {BRAND.email}
            </a>{' '}
            or {BRAND.phone}.
          </p>
          <Link
            to="/contact"
            className="gold-link font-sans-ui text-[10px] uppercase tracking-[0.26em] text-[#420D1B]"
          >
            Contact Concierge →
          </Link>
        </div>
      </article>
    </main>
  )
}
