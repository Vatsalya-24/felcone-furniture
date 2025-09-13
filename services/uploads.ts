import { supabase } from '@/lib/supabaseClient'

export async function saveUpload(params: { user_id: string; image_url: string; description?: string }) {
  const { data, error } = await supabase
    .from('uploads')
    .insert(params)
    .select('*')
    .single()
  if (error) throw error
  return data
}

export async function listUploads(userId: string) {
  const { data, error } = await supabase
    .from('uploads')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}


