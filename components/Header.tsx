'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Heart, ShoppingCart, Menu, X, User as UserIcon } from 'lucide-react'
import { useAuth } from '@/components/AuthProvider'
import { useCart } from '@/components/CartProvider'
import LocationSelector from '@/components/LocationSelector'
import Logo from '@/components/Logo'

interface Location {
  id: string
  name: string
  city: string
  state: string
  isCurrentLocation?: boolean
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [isAutoDetecting, setIsAutoDetecting] = useState(false)
  const { user } = useAuth()
  const { count } = useCart()

  // Load saved location from localStorage on component mount, or auto-detect current location
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedLocation = localStorage.getItem('selectedLocation')
      if (savedLocation) {
        try {
          setSelectedLocation(JSON.parse(savedLocation))
        } catch (error) {
          console.error('Error parsing saved location:', error)
          // Auto-detect current location if parsing fails
          detectCurrentLocation()
        }
      } else {
        // Auto-detect current location if no saved location
        detectCurrentLocation()
      }
    }
  }, [])

  // Function to auto-detect current location
  const detectCurrentLocation = async () => {
    if (!navigator.geolocation) {
      // Fallback to a generic location if geolocation not supported
      setSelectedLocation({ id: 'location-unavailable', name: 'Location Unavailable', city: 'Please select manually', state: 'Manual Selection' })
      return
    }

    setIsAutoDetecting(true)
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 5000, // Shorter timeout for auto-detection
          maximumAge: 300000 // 5 minutes
        })
      })

      // Reverse geocoding to get city name
      const { latitude, longitude } = position.coords
      
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
      )
      
      if (response.ok) {
        const data = await response.json()
        const address = data.address || {}
        
        // Extract city name from the response
        const cityName = address.city || 
                        address.town || 
                        address.village || 
                        address.municipality || 
                        address.county || 
                        address.state_district ||
                        'Unknown City'
        
        const stateName = address.state || 
                         address.region || 
                         address.province || 
                         'Unknown State'
        
        const currentLocation = {
          id: 'current-detected',
          name: cityName,
          city: cityName,
          state: stateName,
          isCurrentLocation: true
        }

        setSelectedLocation(currentLocation)
        localStorage.setItem('selectedLocation', JSON.stringify(currentLocation))
      } else {
        throw new Error('Failed to get location details')
      }
    } catch (error) {
      console.error('Error auto-detecting location:', error)
      // Fallback to a generic location if auto-detection fails
      setSelectedLocation({ id: 'location-failed', name: 'Location Detection Failed', city: 'Please select manually', state: 'Manual Selection' })
    } finally {
      setIsAutoDetecting(false)
    }
  }

  // Save location to localStorage when it changes
  const handleLocationChange = (location: Location) => {
    setSelectedLocation(location)
    if (typeof window !== 'undefined') {
      localStorage.setItem('selectedLocation', JSON.stringify(location))
    }
  }

  // Handle search functionality
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Navigate to buy page with search query
      window.location.href = `/buy?search=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left Side - Logo and Location */}
          <div className="flex items-center space-x-6">
            {/* Logo */}
            <Logo />

            {/* Location - Hidden on mobile */}
            <div className="hidden md:flex items-center">
              <LocationSelector 
                selectedLocation={selectedLocation}
                onLocationChange={handleLocationChange}
                isAutoDetecting={isAutoDetecting}
              />
            </div>
          </div>

          {/* Center - Search Bar */}
          <div className={`flex-1 max-w-md mx-4 transition-all duration-300 ${isSearchFocused ? 'max-w-lg' : ''}`}>
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search furniture..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full px-4 py-3 pl-12 pr-4 bg-gray-50 rounded-full border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent focus:bg-white transition-all duration-300"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </form>
          </div>

          {/* Right Side - Navigation and Actions */}
          <div className="flex items-center space-x-6">
            {/* Navigation Links - Hidden on mobile */}
            <nav className="hidden lg:flex items-center space-x-4">
              <Link href="/" className="text-gray-700 hover:text-primary-500 transition-colors">
                Home
              </Link>
              <Link href="/custom" className="text-gray-700 hover:text-primary-500 transition-colors">
                Custom
              </Link>
              <Link href="/buy" className="text-gray-700 hover:text-primary-500 transition-colors">
                Buy
              </Link>
              <Link href="/delivery" className="text-gray-700 hover:text-primary-500 transition-colors">
                Delivery
              </Link>
              <Link href="/warranty" className="text-gray-700 hover:text-primary-500 transition-colors">
                Warranty
              </Link>
              <Link href="/returns" className="text-gray-700 hover:text-primary-500 transition-colors">
                Returns
              </Link>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              <Link href="/cart" className="relative p-2 text-gray-600 hover:text-primary-500 transition-colors">
                <ShoppingCart className="h-6 w-6" />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {count}
                  </span>
                )}
              </Link>

              {user ? (
                <Link href="/account" className="p-2 text-gray-600 hover:text-primary-500 transition-colors">
                  <UserIcon className="h-6 w-6" />
                </Link>
              ) : (
                <Link href="/login" className="btn-secondary text-sm px-4 py-2">Login</Link>
              )}
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-gray-600 hover:text-primary-500 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {/* Mobile Location */}
            <div className="pb-4 border-b border-gray-100">
              <LocationSelector 
                selectedLocation={selectedLocation}
                onLocationChange={handleLocationChange}
                isAutoDetecting={isAutoDetecting}
              />
            </div>

            {/* Mobile Navigation */}
            <div className="space-y-3">
              <Link
                href="/"
                className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/custom"
                className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Custom Furniture
              </Link>
              <Link
                href="/buy"
                className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Buy Furniture
              </Link>
              <Link
                href="/delivery"
                className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Delivery & Setup
              </Link>
              <Link
                href="/warranty"
                className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Warranty
              </Link>
              <Link
                href="/returns"
                className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Returns
              </Link>
            </div>

            {/* Mobile User Actions */}
            <div className="pt-4 border-t border-gray-100">
              {user ? (
                <Link
                  href="/account"
                  className="flex items-center text-gray-700 hover:text-primary-500 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <UserIcon className="h-5 w-5 mr-2" />
                  My Account
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="block text-gray-700 hover:text-primary-500 transition-colors py-2 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login / Sign Up
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
