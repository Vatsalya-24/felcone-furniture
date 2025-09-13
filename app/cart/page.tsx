'use client'

import { useAuth } from '@/components/AuthProvider'
import { useCart } from '@/components/CartProvider'

export default function CartPage() {
  const { user } = useAuth()
  const { items, count, loading, setQuantity, removeItem } = useCart()

  if (!user) {
    if (typeof window !== 'undefined') window.location.href = '/login'
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

        {loading ? (
          <div>Loading cart...</div>
        ) : items.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow text-center">Your cart is empty.</div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {items.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-600">Product #{item.product_id}</div>
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => setQuantity(item.id as string, Math.max(1, parseInt(e.target.value || '1', 10)))}
                    className="w-20 input-field"
                  />
                  <button onClick={() => removeItem(item.id as string)} className="btn-outline">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <div className="text-gray-700">Total items: {count}</div>
          <button className="btn-primary">Checkout</button>
        </div>
      </div>
    </div>
  )
}


