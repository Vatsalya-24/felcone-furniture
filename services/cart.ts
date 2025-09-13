import { supabase } from '@/lib/supabaseClient'

export async function getOrCreateCart(userId: string) {
  // Always use profile/auth user id
  const { data: existing } = await supabase
    .from('carts')
    .select('*')
    .eq('user_id', userId)
    .maybeSingle()
  if (existing) return existing

  const { data, error } = await supabase
    .from('carts')
    .insert({ user_id: userId })
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function addToCart(cartId: string, item: { product_id: string; name: string; price: number; quantity?: number; metadata?: any }) {
  const { data, error } = await supabase
    .from('cart_items')
    .insert({ cart_id: cartId, ...item, quantity: item.quantity ?? 1 })
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function fetchCartItems(cartId: string) {
  const { data, error } = await supabase
    .from('cart_items')
    .select('*')
    .eq('cart_id', cartId)
  if (error) throw error
  return data
}

export async function updateCartItem(itemId: string, changes: { quantity?: number }) {
  const { data, error } = await supabase
    .from('cart_items')
    .update(changes)
    .eq('id', itemId)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function removeCartItem(itemId: string) {
  const { error } = await supabase
    .from('cart_items')
    .delete()
    .eq('id', itemId)
  if (error) throw error
}


