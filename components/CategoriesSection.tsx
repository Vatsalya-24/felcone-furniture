'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CategoriesSection() {
  const categories = [
    {
      name: 'Sofas & Seating',
      image: '🛋️',
      description: 'Comfortable seating for every space',
      count: '45 items'
    },
    {
      name: 'Tables & Desks',
      image: '🪑',
      description: 'Functional tables for work and dining',
      count: '32 items'
    },
    {
      name: 'Storage',
      image: '📦',
      description: 'Smart storage solutions',
      count: '28 items'
    },
    {
      name: 'Lighting',
      image: '💡',
      description: 'Illuminate your space beautifully',
      count: '18 items'
    },
    {
      name: 'Decor',
      image: '🎨',
      description: 'Add personality to your home',
      count: '25 items'
    },
    {
      name: 'Outdoor',
      image: '🌿',
      description: 'Furniture for outdoor living',
      count: '15 items'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Shop by Category
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our wide range of furniture categories. From essential pieces to decorative accents, 
            find everything you need to create your perfect home.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href="/buy" className="block group">
                <div className="card h-full">
                  <div className="p-8 text-center">
                    <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                      {category.image}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 mb-3">{category.description}</p>
                    <span className="text-sm text-primary-600 font-medium">
                      {category.count}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
