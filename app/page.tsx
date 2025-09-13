'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import CustomFurnitureSection from '@/components/CustomFurnitureSection'
import BuyFurnitureSection from '@/components/BuyFurnitureSection'
import CategoriesSection from '@/components/CategoriesSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import LoadingSkeleton from '@/components/LoadingSkeleton'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingSkeleton />
  }

  return (
    <div className="min-h-screen">
      <Hero />
      <CustomFurnitureSection />
      <BuyFurnitureSection />
      <CategoriesSection />
      <TestimonialsSection />
    </div>
  )
}
