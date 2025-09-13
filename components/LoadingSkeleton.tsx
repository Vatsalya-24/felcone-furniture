'use client'

import { motion } from 'framer-motion'

export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Skeleton */}
        <div className="mb-16">
          <div className="skeleton h-96 w-full rounded-2xl mb-8"></div>
          <div className="text-center space-y-4">
            <div className="skeleton h-12 w-96 mx-auto rounded-lg"></div>
            <div className="skeleton h-8 w-80 mx-auto rounded-lg"></div>
            <div className="skeleton h-8 w-64 mx-auto rounded-lg"></div>
          </div>
        </div>

        {/* Custom Furniture Section Skeleton */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="skeleton h-10 w-80 mx-auto rounded-lg mb-4"></div>
            <div className="skeleton h-6 w-96 mx-auto rounded-lg"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="skeleton w-12 h-12 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="skeleton h-6 w-48 rounded-lg"></div>
                    <div className="skeleton h-4 w-full rounded-lg"></div>
                    <div className="skeleton h-4 w-3/4 rounded-lg"></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="skeleton h-80 rounded-2xl"></div>
          </div>
        </div>

        {/* Buy Furniture Section Skeleton */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="skeleton h-10 w-64 mx-auto rounded-lg mb-4"></div>
            <div className="skeleton h-6 w-80 mx-auto rounded-lg"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="card">
                <div className="skeleton h-48 w-full rounded-t-xl"></div>
                <div className="p-4 space-y-2">
                  <div className="skeleton h-6 w-24 rounded-lg"></div>
                  <div className="skeleton h-4 w-full rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center">
                <div className="skeleton w-16 h-16 rounded-full mx-auto mb-4"></div>
                <div className="skeleton h-6 w-32 mx-auto rounded-lg mb-2"></div>
                <div className="skeleton h-4 w-40 mx-auto rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Section Skeleton */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="skeleton h-10 w-72 mx-auto rounded-lg mb-4"></div>
            <div className="skeleton h-6 w-96 mx-auto rounded-lg"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="card">
                <div className="p-8 text-center space-y-4">
                  <div className="skeleton w-16 h-16 rounded-full mx-auto"></div>
                  <div className="skeleton h-6 w-32 mx-auto rounded-lg"></div>
                  <div className="skeleton h-4 w-40 mx-auto rounded-lg"></div>
                  <div className="skeleton h-4 w-20 mx-auto rounded-lg"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section Skeleton */}
        <div>
          <div className="text-center mb-12">
            <div className="skeleton h-10 w-80 mx-auto rounded-lg mb-4"></div>
            <div className="skeleton h-6 w-96 mx-auto rounded-lg"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-8">
                <div className="space-y-4">
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((j) => (
                      <div key={j} className="skeleton w-5 h-5 rounded"></div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="skeleton h-4 w-full rounded-lg"></div>
                    <div className="skeleton h-4 w-full rounded-lg"></div>
                    <div className="skeleton h-4 w-3/4 rounded-lg"></div>
                  </div>
                  <div className="flex items-center">
                    <div className="skeleton w-12 h-12 rounded-full mr-4"></div>
                    <div className="space-y-1">
                      <div className="skeleton h-4 w-24 rounded-lg"></div>
                      <div className="skeleton h-3 w-20 rounded-lg"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <div className="skeleton h-8 w-16 mx-auto rounded-lg mb-2"></div>
                <div className="skeleton h-4 w-24 mx-auto rounded-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
