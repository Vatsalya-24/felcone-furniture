import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  // Avoid throwing during build; runtime pages will warn in UI if missing
  console.warn('Supabase env vars are not set. Auth and DB will be disabled until configured.')
}

export const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '')


