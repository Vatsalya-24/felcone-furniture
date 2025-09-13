'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ShoppingBag, Star, Truck, Shield } from 'lucide-react'

export default function BuyFurnitureSection() {
  const categories = [
    {
      name: 'Living Room',
      image: '/images/living-room.jpg',
      count: '150+ items',
      description: 'Sofas, chairs, tables, and more'
    },
    {
      name: 'Bedroom',
      image: '/images/bedroom.jpg',
      count: '120+ items',
      description: 'Beds, dressers, nightstands'
    },
    {
      name: 'Dining Room',
      image: '/images/dining-room.jpg',
      count: '80+ items',
      description: 'Dining tables, chairs, cabinets'
    },
    {
      name: 'Office',
      image: '/images/office.jpg',
      count: '60+ items',
      description: 'Desks, chairs, storage'
    }
  ]

  const features = [
    {
      icon: ShoppingBag,
      title: 'Curated Collection',
      description: 'Handpicked furniture from top designers and brands'
    },
    {
      icon: Star,
      title: 'Quality Guaranteed',
      description: 'Premium materials and craftsmanship in every piece'
    },
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'Professional delivery and setup included'
    },
    {
      icon: Shield,
      title: 'Easy Returns',
      description: '30-day return policy with free pickup'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Buy Furniture
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our carefully curated collection of designer furniture. 
            From modern minimalism to classic elegance, find the perfect pieces for your home.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <Link href="/buy" className="block">
                <div className="card overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                        <span className="text-2xl">
                          {category.name === 'Living Room' && '🛋️'}
                          {category.name === 'Bedroom' && '🛏️'}
                          {category.name === 'Dining Room' && '🍽️'}
                          {category.name === 'Office' && '💼'}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-gray-600 mb-2">{category.count}</p>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/buy" className="btn-primary inline-flex items-center space-x-2">
            <ShoppingBag className="h-5 w-5" />
            <span>Shop Collection</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
