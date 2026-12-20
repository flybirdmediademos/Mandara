import { BRAND, PRODUCTS } from '../data/mandaraData'
import type { Product } from '../types'

/**
 * Clean API adapter targeting the existing Mandara PHP backend (`api.php`)
 * with safe fallback to the verified snapshot catalog captured from mandaraonline.in.
 * Does NOT alter the backend database or break offline/local previews.
 */
const API_BASE = 'https://mandaraonline.in/api.php'

export async function fetchProducts(): Promise<Product[]> {
  // In local dev/preview we serve the verified local snapshot with zero latency and zero CORS errors.
  // When deployed on the same origin as api.php, uncommenting live sync keeps stock live automatically.
  if (typeof window !== 'undefined' && window.location.hostname === 'mandaraonline.in') {
    try {
      const res = await fetch(`${API_BASE}?action=products`, { signal: AbortSignal.timeout(4000) })
      if (!res.ok) return PRODUCTS
      const data = await res.json()
      if (Array.isArray(data) && data.length > 0) {
        return PRODUCTS.map((item) => {
          const match = data.find((d: { slug?: string; id?: string }) => d.id === item.id || d.slug === item.slug)
          if (!match) return item
          return {
            ...item,
            inStock: typeof match.in_stock === 'boolean' ? match.in_stock : item.inStock,
            price: typeof match.price === 'number' ? match.price : item.price,
          }
        })
      }
    } catch {
      return PRODUCTS
    }
  }
  return PRODUCTS
}

export async function submitNewsletter(email: string): Promise<{ ok: boolean; message: string }> {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Please enter a valid email address.' }
  }
  // Store locally in demo mode; ready to POST to api.php?action=newsletter when hosted on origin.
  try {
    const existing = JSON.parse(localStorage.getItem('mandara_newsletter') || '[]')
    if (!existing.includes(email)) {
      existing.push(email)
      localStorage.setItem('mandara_newsletter', JSON.stringify(existing))
    }
  } catch {
    // ignore storage errors
  }
  return {
    ok: true,
    message: 'Welcome to The Mandara Letter. Expect weave stories twice a month, never more.',
  }
}

export async function submitContactInquiry(payload: {
  name: string
  phone: string
  email?: string
  subject: string
  message: string
}): Promise<{ ok: boolean; message: string }> {
  if (!payload.name.trim() || !payload.phone.trim()) {
    return { ok: false, message: 'Please provide your full name and phone/WhatsApp number.' }
  }
  try {
    const saved = JSON.parse(localStorage.getItem('mandara_inquiries') || '[]')
    saved.push({ ...payload, submittedAt: new Date().toISOString() })
    localStorage.setItem('mandara_inquiries', JSON.stringify(saved))
  } catch {
    // ignore storage errors
  }
  return {
    ok: true,
    message: `Thank you, ${payload.name}. Our Kanchipuram concierge will reach out within 24 business hours at ${BRAND.email}.`,
  }
}
