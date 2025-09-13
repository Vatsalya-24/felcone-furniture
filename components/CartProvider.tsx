'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { addToCart as svcAddToCart, fetchCartItems, getOrCreateCart, updateCartItem, removeCartItem } from '@/services/cart'

type CartItem = {
  id?: string
  product_id: string
  name: string
  price: number
  quantity: number
  metadata?: any
}

type CartContextValue = {
  items: CartItem[]
  count: number
  loading: boolean
  addToCart: (item: Omit<CartItem, 'id'>) => Promise<void>
  clearLocal: () => void
  setQuantity: (itemId: string, quantity: number) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
}

const CartContext = createContext<CartContextValue>({ 
  items: [], 
  count: 0, 
  loading: true, 
  addToCart: async () => {}, 
  clearLocal: () => {},
  setQuantity: async () => {},
  removeItem: async () => {}
})

export function useCart() { return useContext(CartContext) }

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [items, setItems] = useState<CartItem[]>([])
  const [cartId, setCartId] = useState<string | null>(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      if (!user) {
        setItems([])
        setCartId(null)
        setLoading(false)
        return
      }
      const cart = await getOrCreateCart(user.id)
      setCartId(cart.id)
      const rows = await fetchCartItems(cart.id)
      setItems(rows.map(r => ({ id: r.id, product_id: r.product_id, name: r.name, price: r.price, quantity: r.quantity, metadata: r.metadata })))
      setLoading(false)
    }
    load()
  }, [user])

  const addToCart = async (item: Omit<CartItem, 'id'>) => {
    if (!user || !cartId) return
    const row = await svcAddToCart(cartId, item)
    setItems(prev => [...prev, { id: row.id, product_id: row.product_id, name: row.name, price: row.price, quantity: row.quantity, metadata: row.metadata }])
  }

  const clearLocal = () => setItems([])

  const setQuantity = async (itemId: string, quantity: number) => {
    const updated = await updateCartItem(itemId, { quantity })
    setItems(prev => prev.map(it => it.id === itemId ? { ...it, quantity: updated.quantity } : it))
  }

  const removeItem = async (itemId: string) => {
    await removeCartItem(itemId)
    setItems(prev => prev.filter(it => it.id !== itemId))
  }

  const value = useMemo(() => ({
    items,
    count: items.reduce((acc, it) => acc + (it.quantity || 0), 0),
    loading,
    addToCart,
    clearLocal,
    setQuantity,
    removeItem
  }), [items, loading])

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}


