export type CollectionSlug =
  | 'kanchipuram'
  | 'bridal'
  | 'wedding'
  | 'festival'
  | 'handloom'
  | 'daily-wear'

export interface ProductVariant {
  color: string
  hex: string
  image: string
}

export interface Product {
  id: string
  slug: string
  name: string
  price: number
  originalPrice: number | null
  collection: CollectionSlug
  collectionLabel: string
  material: string
  craftsmanship: string
  care: string
  description: string
  image: string
  images: string[]
  badge?: 'BESTSELLER' | 'NEW' | 'HEIRLOOM' | 'LIMITED'
  inStock: boolean
  isRealUpload?: boolean
  featured?: boolean
  trending?: boolean
  gallery?: boolean
  colorHex?: string
  variants?: ProductVariant[]
  blouseIncluded?: boolean
  origin?: string
  length?: string
}

export interface CollectionInfo {
  slug: CollectionSlug
  name: string
  shortName: string
  tagline: string
  description: string
  weaveCountLabel: string
  image: string
  accent: string
  roman: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedColor?: string
}

export interface OrderRecord {
  id: string
  date: string
  items: { name: string; quantity: number; price: number; image: string; color?: string }[]
  total: number
  status: 'Confirmed' | 'Preparing Weave' | 'Dispatched' | 'Delivered'
  paymentMethod: string
  customerName: string
  address: string
}

export interface UserProfile {
  name: string
  email: string
  phone?: string
}

export interface Testimonial {
  id: string
  name: string
  city: string
  quote: string
  rating: number
  occasion: string
}
