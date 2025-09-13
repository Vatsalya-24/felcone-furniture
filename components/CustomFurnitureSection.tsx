'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Upload, Palette, Clock, CheckCircle } from 'lucide-react'

export default function CustomFurnitureSection() {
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
            Custom Furniture
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have a specific piece in mind? Upload an image and let us create a custom version 
            tailored to your exact specifications and style preferences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Upload className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Image Upload</h3>
                  <p className="text-gray-600">
                    Simply upload any furniture image you love. Our system supports all major image formats 
                    and automatically validates your upload.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Palette className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Custom Design Process</h3>
                  <p className="text-gray-600">
                    Our expert designers analyze your image and create detailed specifications. 
                    You can add custom requirements and preferences.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Quick Turnaround</h3>
                  <p className="text-gray-600">
                    Get an estimated cost within 24 hours and delivery timeline. 
                    Most custom pieces are ready within 2-4 weeks.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary-50 rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">What You Get:</h4>
              <ul className="space-y-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Detailed cost estimation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">3D renderings and mockups</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Material and finish options</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Free delivery and setup</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Side - CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl p-8 text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-white/10"></div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4">Ready to Create?</h3>
                <p className="text-primary-100 mb-8 text-lg">
                  Upload your furniture image and get started with your custom piece today.
                </p>
                
                <div className="space-y-4">
                  <Link href="/custom" className="block">
                    <button className="w-full bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                      Upload Image & Get Quote
                    </button>
                  </Link>
                  
                  <Link href="/custom" className="block">
                    <button className="w-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-6 rounded-xl transition-all duration-300">
                      Book a Design Call
                    </button>
                  </Link>
                </div>
                
                <div className="mt-6 text-center">
                  <p className="text-primary-100 text-sm">
                    ✨ Free consultation • No commitment required
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
