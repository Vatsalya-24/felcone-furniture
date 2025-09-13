'use client'

import { useAuth } from '@/components/AuthProvider'
import { supabase } from '@/lib/supabaseClient'
import { getProfile } from '@/services/profile'
import { useState, useEffect } from 'react'

export default function AccountPage() {
  const { user, loading } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [profileLoading, setProfileLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) return
      try {
        const profileData = await getProfile(user.id)
        setProfile(profileData)
      } catch (error) {
        console.error('Error loading profile:', error)
      } finally {
        setProfileLoading(false)
      }
    }
    loadProfile()
  }, [user])

  if (loading || profileLoading) {
    return <div className="min-h-screen pt-24 text-center">Loading...</div>
  }

  if (!user) {
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    }
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-6">My Account</h1>
        <div className="space-y-2">
          <div><span className="font-medium">Email:</span> {user.email}</div>
          <div><span className="font-medium">Full Name:</span> {profile?.full_name || 'Not set'}</div>
          <div><span className="font-medium">Phone:</span> {profile?.phone || 'Not set'}</div>
          <div><span className="font-medium">User ID:</span> {user.id}</div>
          <div><span className="font-medium">Member since:</span> {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'Unknown'}</div>
        </div>

        <div className="mt-6">
          <button
            onClick={async () => { await supabase.auth.signOut(); window.location.href = '/' }}
            className="btn-secondary"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  )
}


