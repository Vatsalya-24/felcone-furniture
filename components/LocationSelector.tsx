'use client'

import { useState, useRef, useEffect } from 'react'
import { MapPin, ChevronDown, Check, Loader2 } from 'lucide-react'

interface Location {
  id: string
  name: string
  city: string
  state: string
  isCurrentLocation?: boolean
}

const locations: Location[] = [
  { id: 'current', name: 'Use Current Location', city: 'Detecting...', state: 'Auto-detect', isCurrentLocation: true },
  
  // Tier 1 Cities
  { id: 'mumbai', name: 'Mumbai', city: 'Mumbai', state: 'Maharashtra' },
  { id: 'delhi', name: 'Delhi', city: 'New Delhi', state: 'Delhi' },
  { id: 'bangalore', name: 'Bangalore', city: 'Bangalore', state: 'Karnataka' },
  { id: 'hyderabad', name: 'Hyderabad', city: 'Hyderabad', state: 'Telangana' },
  { id: 'chennai', name: 'Chennai', city: 'Chennai', state: 'Tamil Nadu' },
  { id: 'kolkata', name: 'Kolkata', city: 'Kolkata', state: 'West Bengal' },
  
  // Tier 2 Cities
  { id: 'pune', name: 'Pune', city: 'Pune', state: 'Maharashtra' },
  { id: 'ahmedabad', name: 'Ahmedabad', city: 'Ahmedabad', state: 'Gujarat' },
  { id: 'jaipur', name: 'Jaipur', city: 'Jaipur', state: 'Rajasthan' },
  { id: 'surat', name: 'Surat', city: 'Surat', state: 'Gujarat' },
  { id: 'lucknow', name: 'Lucknow', city: 'Lucknow', state: 'Uttar Pradesh' },
  { id: 'kanpur', name: 'Kanpur', city: 'Kanpur', state: 'Uttar Pradesh' },
  { id: 'nagpur', name: 'Nagpur', city: 'Nagpur', state: 'Maharashtra' },
  { id: 'indore', name: 'Indore', city: 'Indore', state: 'Madhya Pradesh' },
  { id: 'thane', name: 'Thane', city: 'Thane', state: 'Maharashtra' },
  { id: 'bhopal', name: 'Bhopal', city: 'Bhopal', state: 'Madhya Pradesh' },
  { id: 'visakhapatnam', name: 'Visakhapatnam', city: 'Visakhapatnam', state: 'Andhra Pradesh' },
  { id: 'pimpri-chinchwad', name: 'Pimpri-Chinchwad', city: 'Pimpri-Chinchwad', state: 'Maharashtra' },
  { id: 'patna', name: 'Patna', city: 'Patna', state: 'Bihar' },
  { id: 'vadodara', name: 'Vadodara', city: 'Vadodara', state: 'Gujarat' },
  { id: 'ghaziabad', name: 'Ghaziabad', city: 'Ghaziabad', state: 'Uttar Pradesh' },
  { id: 'ludhiana', name: 'Ludhiana', city: 'Ludhiana', state: 'Punjab' },
  { id: 'agra', name: 'Agra', city: 'Agra', state: 'Uttar Pradesh' },
  { id: 'nashik', name: 'Nashik', city: 'Nashik', state: 'Maharashtra' },
  { id: 'faridabad', name: 'Faridabad', city: 'Faridabad', state: 'Haryana' },
  { id: 'meerut', name: 'Meerut', city: 'Meerut', state: 'Uttar Pradesh' },
  { id: 'rajkot', name: 'Rajkot', city: 'Rajkot', state: 'Gujarat' },
  { id: 'kalyan-dombivli', name: 'Kalyan-Dombivli', city: 'Kalyan-Dombivli', state: 'Maharashtra' },
  { id: 'vasai-virar', name: 'Vasai-Virar', city: 'Vasai-Virar', state: 'Maharashtra' },
  { id: 'varanasi', name: 'Varanasi', city: 'Varanasi', state: 'Uttar Pradesh' },
  { id: 'srinagar', name: 'Srinagar', city: 'Srinagar', state: 'Jammu & Kashmir' },
  { id: 'aurangabad', name: 'Aurangabad', city: 'Aurangabad', state: 'Maharashtra' },
  { id: 'noida', name: 'Noida', city: 'Noida', state: 'Uttar Pradesh' },
  { id: 'solapur', name: 'Solapur', city: 'Solapur', state: 'Maharashtra' },
  { id: 'vijayawada', name: 'Vijayawada', city: 'Vijayawada', state: 'Andhra Pradesh' },
  { id: 'kolhapur', name: 'Kolhapur', city: 'Kolhapur', state: 'Maharashtra' },
  { id: 'amritsar', name: 'Amritsar', city: 'Amritsar', state: 'Punjab' },
  { id: 'nashik', name: 'Nashik', city: 'Nashik', state: 'Maharashtra' },
  { id: 'allahabad', name: 'Allahabad', city: 'Allahabad', state: 'Uttar Pradesh' },
  { id: 'ranchi', name: 'Ranchi', city: 'Ranchi', state: 'Jharkhand' },
  { id: 'howrah', name: 'Howrah', city: 'Howrah', state: 'West Bengal' },
  { id: 'coimbatore', name: 'Coimbatore', city: 'Coimbatore', state: 'Tamil Nadu' },
  { id: 'raipur', name: 'Raipur', city: 'Raipur', state: 'Chhattisgarh' },
  { id: 'jabalpur', name: 'Jabalpur', city: 'Jabalpur', state: 'Madhya Pradesh' },
  { id: 'gwalior', name: 'Gwalior', city: 'Gwalior', state: 'Madhya Pradesh' },
  { id: 'jodhpur', name: 'Jodhpur', city: 'Jodhpur', state: 'Rajasthan' },
  { id: 'madurai', name: 'Madurai', city: 'Madurai', state: 'Tamil Nadu' },
  { id: 'guwahati', name: 'Guwahati', city: 'Guwahati', state: 'Assam' },
  { id: 'chandigarh', name: 'Chandigarh', city: 'Chandigarh', state: 'Chandigarh' },
  { id: 'tiruchirappalli', name: 'Tiruchirappalli', city: 'Tiruchirappalli', state: 'Tamil Nadu' },
  { id: 'mysore', name: 'Mysore', city: 'Mysore', state: 'Karnataka' },
  { id: 'bhubaneswar', name: 'Bhubaneswar', city: 'Bhubaneswar', state: 'Odisha' },
  { id: 'kochi', name: 'Kochi', city: 'Kochi', state: 'Kerala' },
  { id: 'bhavnagar', name: 'Bhavnagar', city: 'Bhavnagar', state: 'Gujarat' },
  { id: 'salem', name: 'Salem', city: 'Salem', state: 'Tamil Nadu' },
  { id: 'warangal', name: 'Warangal', city: 'Warangal', state: 'Telangana' },
  { id: 'guntur', name: 'Guntur', city: 'Guntur', state: 'Andhra Pradesh' },
  { id: 'bhiwandi', name: 'Bhiwandi', city: 'Bhiwandi', state: 'Maharashtra' },
  { id: 'saharanpur', name: 'Saharanpur', city: 'Saharanpur', state: 'Uttar Pradesh' },
  { id: 'gorakhpur', name: 'Gorakhpur', city: 'Gorakhpur', state: 'Uttar Pradesh' },
  { id: 'bikaner', name: 'Bikaner', city: 'Bikaner', state: 'Rajasthan' },
  { id: 'amravati', name: 'Amravati', city: 'Amravati', state: 'Maharashtra' },
  { id: 'noida', name: 'Noida', city: 'Noida', state: 'Uttar Pradesh' },
  { id: 'jamshedpur', name: 'Jamshedpur', city: 'Jamshedpur', state: 'Jharkhand' },
  { id: 'bhilai', name: 'Bhilai', city: 'Bhilai', state: 'Chhattisgarh' },
  { id: 'cuttack', name: 'Cuttack', city: 'Cuttack', state: 'Odisha' },
  { id: 'firozabad', name: 'Firozabad', city: 'Firozabad', state: 'Uttar Pradesh' },
  { id: 'kozhikode', name: 'Kozhikode', city: 'Kozhikode', state: 'Kerala' },
  { id: 'bhavnagar', name: 'Bhavnagar', city: 'Bhavnagar', state: 'Gujarat' },
  { id: 'dehradun', name: 'Dehradun', city: 'Dehradun', state: 'Uttarakhand' },
  { id: 'durgapur', name: 'Durgapur', city: 'Durgapur', state: 'West Bengal' },
  { id: 'asansol', name: 'Asansol', city: 'Asansol', state: 'West Bengal' },
  { id: 'rourkela', name: 'Rourkela', city: 'Rourkela', state: 'Odisha' },
  { id: 'nanded', name: 'Nanded', city: 'Nanded', state: 'Maharashtra' },
  { id: 'kolhapur', name: 'Kolhapur', city: 'Kolhapur', state: 'Maharashtra' },
  { id: 'ajmer', name: 'Ajmer', city: 'Ajmer', state: 'Rajasthan' },
  { id: 'akola', name: 'Akola', city: 'Akola', state: 'Maharashtra' },
  { id: 'gulbarga', name: 'Gulbarga', city: 'Gulbarga', state: 'Karnataka' },
  { id: 'jamnagar', name: 'Jamnagar', city: 'Jamnagar', state: 'Gujarat' },
  { id: 'ujjain', name: 'Ujjain', city: 'Ujjain', state: 'Madhya Pradesh' },
  { id: 'loni', name: 'Loni', city: 'Loni', state: 'Uttar Pradesh' },
  { id: 'siliguri', name: 'Siliguri', city: 'Siliguri', state: 'West Bengal' },
  { id: 'jhansi', name: 'Jhansi', city: 'Jhansi', state: 'Uttar Pradesh' },
  { id: 'ulhasnagar', name: 'Ulhasnagar', city: 'Ulhasnagar', state: 'Maharashtra' },
  { id: 'nellore', name: 'Nellore', city: 'Nellore', state: 'Andhra Pradesh' },
  { id: 'jammu', name: 'Jammu', city: 'Jammu', state: 'Jammu & Kashmir' },
  { id: 'sangli-miraj', name: 'Sangli-Miraj', city: 'Sangli-Miraj', state: 'Maharashtra' },
  { id: 'mangalore', name: 'Mangalore', city: 'Mangalore', state: 'Karnataka' },
  { id: 'erode', name: 'Erode', city: 'Erode', state: 'Tamil Nadu' },
  { id: 'belgaum', name: 'Belgaum', city: 'Belgaum', state: 'Karnataka' },
  { id: 'ambattur', name: 'Ambattur', city: 'Ambattur', state: 'Tamil Nadu' },
  { id: 'tirunelveli', name: 'Tirunelveli', city: 'Tirunelveli', state: 'Tamil Nadu' },
  { id: 'malegaon', name: 'Malegaon', city: 'Malegaon', state: 'Maharashtra' },
  { id: 'gaya', name: 'Gaya', city: 'Gaya', state: 'Bihar' },
  { id: 'jalgaon', name: 'Jalgaon', city: 'Jalgaon', state: 'Maharashtra' },
  { id: 'udaipur', name: 'Udaipur', city: 'Udaipur', state: 'Rajasthan' },
  { id: 'maheshtala', name: 'Maheshtala', city: 'Maheshtala', state: 'West Bengal' },
]

interface LocationSelectorProps {
  selectedLocation?: Location | null
  onLocationChange?: (location: Location) => void
  isAutoDetecting?: boolean
}

export default function LocationSelector({ selectedLocation, onLocationChange, isAutoDetecting = false }: LocationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const filteredLocations = locations.filter(location =>
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.state.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleLocationSelect = async (location: Location) => {
    if (location.isCurrentLocation) {
      await handleCurrentLocation()
    } else {
      onLocationChange?.(location)
      setIsOpen(false)
      setSearchQuery('')
    }
  }

  const handleCurrentLocation = async () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by this browser.')
      return
    }

    setIsDetectingLocation(true)
    
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        })
      })

      // Reverse geocoding to get city name
      const { latitude, longitude } = position.coords
      
      // Use OpenStreetMap Nominatim API for reverse geocoding (free)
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
        
        const currentLocation: Location = {
          id: 'current-detected',
          name: cityName,
          city: cityName,
          state: stateName,
          isCurrentLocation: true
        }

        onLocationChange?.(currentLocation)
        setIsOpen(false)
        setSearchQuery('')
      } else {
        throw new Error('Failed to get location details')
      }
    } catch (error) {
      console.error('Error getting location:', error)
      
      // Fallback: create a generic current location entry
      const currentLocation: Location = {
        id: 'current-detected',
        name: 'Current Location',
        city: 'Location Detected',
        state: 'Auto-detected',
        isCurrentLocation: true
      }
      
      onLocationChange?.(currentLocation)
      setIsOpen(false)
      setSearchQuery('')
      
      // Show a subtle message instead of alert
      console.log('Using fallback location name. Full location detection failed.')
    } finally {
      setIsDetectingLocation(false)
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Location Display */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-sm hover:bg-gray-50 px-2 py-1 rounded-md transition-colors"
      >
        {(isDetectingLocation || isAutoDetecting) ? (
          <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
        ) : (
          <MapPin className="h-5 w-5 text-gray-600" />
        )}
        <div className="text-left">
          <p className="text-gray-500 text-xs">Delivery to</p>
          <p className="text-gray-700 font-semibold text-sm">
            {(isDetectingLocation || isAutoDetecting) ? 'Detecting location...' : (selectedLocation ? selectedLocation.name : 'Detecting location...')}
          </p>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {isOpen && !isDetectingLocation && !isAutoDetecting && (
        <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          {/* Search Input */}
          <div className="p-3 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search for your city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              autoFocus
            />
          </div>

          {/* Location List */}
          <div className="max-h-64 overflow-y-auto">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((location) => (
                <button
                  key={location.id}
                  onClick={() => handleLocationSelect(location)}
                  disabled={location.isCurrentLocation && isDetectingLocation}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center justify-between group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div>
                    <div className="font-medium text-gray-900 flex items-center">
                      {location.name}
                      {location.isCurrentLocation && isDetectingLocation && (
                        <span className="ml-2 text-xs text-blue-600">Detecting...</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500">{location.city}, {location.state}</div>
                  </div>
                  {selectedLocation?.id === location.id && (
                    <Check className="h-5 w-5 text-blue-600" />
                  )}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-gray-500 text-sm">
                No locations found for "{searchQuery}"
              </div>
            )}
          </div>

          {/* Popular Cities */}
          {!searchQuery && (
            <div className="p-3 border-t border-gray-100">
              <div className="text-xs text-gray-500 mb-2">Quick Select</div>
              <div className="flex flex-wrap gap-2">
                {locations.slice(2, 8).map((location) => (
                  <button
                    key={location.id}
                    onClick={() => handleLocationSelect(location)}
                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                  >
                    {location.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
