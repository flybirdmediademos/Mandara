import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { CartItem, OrderRecord, Product, UserProfile } from '../types'

interface ToastItem {
  id: string
  message: string
  variant?: 'gold' | 'maroon' | 'error'
}

interface FlyParticle {
  id: string
  image: string
  startX: number
  startY: number
}

interface StoreContextValue {
  cart: CartItem[]
  cartCount: number
  cartTotal: number
  wishlist: string[]
  isCartOpen: boolean
  isSearchOpen: boolean
  quickViewProduct: Product | null
  user: UserProfile | null
  orders: OrderRecord[]
  toasts: ToastItem[]
  flyParticles: FlyParticle[]
  addToCart: (
    product: Product,
    quantity?: number,
    selectedColor?: string,
    originEvent?: React.MouseEvent | { clientX: number; clientY: number }
  ) => void
  removeFromCart: (productId: string, selectedColor?: string) => void
  updateQuantity: (productId: string, quantity: number, selectedColor?: string) => void
  clearCart: () => void
  toggleWishlist: (product: Product) => void
  isWishlisted: (productId: string) => boolean
  setCartOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
  setQuickViewProduct: (product: Product | null) => void
  showToast: (message: string, variant?: ToastItem['variant']) => void
  dismissToast: (id: string) => void
  signIn: (profile: UserProfile) => void
  signOut: () => void
  placeOrder: (order: Omit<OrderRecord, 'id' | 'date' | 'status'>) => OrderRecord
}

const StoreContext = createContext<StoreContextValue | null>(null)

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => safeRead('mandara_cart', []))
  const [wishlist, setWishlist] = useState<string[]>(() => safeRead('mandara_wishlist', []))
  const [user, setUser] = useState<UserProfile | null>(() => safeRead('mandara_user', null))
  const [orders, setOrders] = useState<OrderRecord[]>(() => safeRead('mandara_orders', []))
  const [isCartOpen, setCartOpen] = useState(false)
  const [isSearchOpen, setSearchOpen] = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [flyParticles, setFlyParticles] = useState<FlyParticle[]>([])

  useEffect(() => {
    try {
      localStorage.setItem('mandara_cart', JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem('mandara_wishlist', JSON.stringify(wishlist))
    } catch {
      // ignore
    }
  }, [wishlist])

  useEffect(() => {
    try {
      if (user) localStorage.setItem('mandara_user', JSON.stringify(user))
      else localStorage.removeItem('mandara_user')
    } catch {
      // ignore
    }
  }, [user])

  useEffect(() => {
    try {
      localStorage.setItem('mandara_orders', JSON.stringify(orders))
    } catch {
      // ignore
    }
  }, [orders])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (message: string, variant: ToastItem['variant'] = 'gold') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }])
      window.setTimeout(() => {
        dismissToast(id)
      }, 3600)
    },
    [dismissToast]
  )

  const addToCart = useCallback(
    (
      product: Product,
      quantity = 1,
      selectedColor?: string,
      originEvent?: React.MouseEvent | { clientX: number; clientY: number }
    ) => {
      if (!product.inStock) {
        showToast('This heirloom weave is currently reserved. Contact our concierge.', 'maroon')
        return
      }
      const color = selectedColor || product.variants?.[0]?.color
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.product.id === product.id && (i.selectedColor || '') === (color || '')
        )
        if (idx >= 0) {
          const next = [...prev]
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
          return next
        }
        return [...prev, { product, quantity, selectedColor: color }]
      })

      if (originEvent && 'clientX' in originEvent && originEvent.clientX > 0) {
        const fid = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
        const chosenImage =
          product.variants?.find((v) => v.color === color)?.image || product.image
        setFlyParticles((prev) => [
          ...prev,
          { id: fid, image: chosenImage, startX: originEvent.clientX, startY: originEvent.clientY },
        ])
        window.setTimeout(() => {
          setFlyParticles((prev) => prev.filter((p) => p.id !== fid))
        }, 900)
      }

      showToast(`${product.name} added to your bag`, 'gold')
    },
    [showToast]
  )

  const removeFromCart = useCallback((productId: string, selectedColor?: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.product.id === productId && (i.selectedColor || '') === (selectedColor || ''))
      )
    )
  }, [])

  const updateQuantity = useCallback(
    (productId: string, quantity: number, selectedColor?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, selectedColor)
        return
      }
      setCart((prev) =>
        prev.map((i) =>
          i.product.id === productId && (i.selectedColor || '') === (selectedColor || '')
            ? { ...i, quantity }
            : i
        )
      )
    },
    [removeFromCart]
  )

  const clearCart = useCallback(() => setCart([]), [])

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id)
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`, 'maroon')
          return prev.filter((id) => id !== product.id)
        }
        showToast(`${product.name} saved to your wishlist`, 'gold')
        return [...prev, product.id]
      })
    },
    [showToast]
  )

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  )

  const signIn = useCallback(
    (profile: UserProfile) => {
      setUser(profile)
      showToast(`Welcome to House of Mandara, ${profile.name}`, 'gold')
    },
    [showToast]
  )

  const signOut = useCallback(() => {
    setUser(null)
    showToast('Signed out gracefully', 'maroon')
  }, [showToast])

  const placeOrder = useCallback(
    (payload: Omit<OrderRecord, 'id' | 'date' | 'status'>): OrderRecord => {
      const order: OrderRecord = {
        ...payload,
        id: `MND-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Confirmed',
      }
      setOrders((prev) => [order, ...prev])
      setCart([])
      return order
    },
    []
  )

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  // Global ESC key closes overlays
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false)
        setQuickViewProduct(null)
        setCartOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartTotal,
        wishlist,
        isCartOpen,
        isSearchOpen,
        quickViewProduct,
        user,
        orders,
        toasts,
        flyParticles,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        setCartOpen,
        setSearchOpen,
        setQuickViewProduct,
        showToast,
        dismissToast,
        signIn,
        signOut,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
