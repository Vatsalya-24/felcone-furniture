'use client'

import Link from 'next/link'

interface LogoProps {
  className?: string
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center space-x-2 ${className}`}>
      <div className="flex items-center space-x-2">
        {/* Logo Icon */}
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-lg">
            <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 bg-primary-500 rounded-sm"></div>
            </div>
          </div>
          {/* Decorative corner */}
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary-400 rounded-full"></div>
        </div>
        
        {/* Logo Text */}
        <div className="flex flex-col">
          <span className="text-2xl font-bold text-gray-900 leading-none">URFAB</span>
          <span className="text-xs text-gray-500 font-medium leading-none -mt-1">Custom Furniture</span>
        </div>
      </div>
    </Link>
  )
}
