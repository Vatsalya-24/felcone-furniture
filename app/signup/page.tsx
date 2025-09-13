'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Request timed out')), 15000))
      const signupPromise = supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, phone } }
      })
      const { data, error } = await Promise.race([signupPromise, timeout]) as Awaited<ReturnType<typeof supabase.auth.signUp>>

      if (error) {
        setError(error.message)
        return
      }

      if (data?.user) {
        // Non-blocking profile update
        try {
          await supabase
            .from('profiles')
            .update({ full_name: fullName, phone: phone })
            .eq('id', data.user.id)
        } catch (err) {
          console.error('Profile update error:', err)
        }
      }

      // If email confirmation is enabled, session will be null
      if (data?.session) {
        router.push('/account')
      } else {
        router.push('/login?verify=1')
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to sign up. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-6">Create an account</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input className="input-field" type="text" value={fullName} onChange={e=>setFullName(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input className="input-field" type="tel" value={phone} onChange={e=>setPhone(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input className="input-field" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input className="input-field" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button disabled={loading} className="btn-primary w-full" type="submit">
            {loading ? 'Creating account...' : 'Sign up'}
          </button>
        </form>
        <p className="text-sm mt-4">Already have an account? <a className="text-primary-600" href="/login">Login</a></p>
      </div>
    </div>
  )
}


