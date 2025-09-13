'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Clock, Palette, Truck, CheckCircle, Phone } from 'lucide-react'

interface CostEstimationProps {
  uploadedImage: File | null
  imagePreview: string | null
  onBookCall: () => void
}

interface CostBreakdown {
  basePrice: number
  materials: { name: string; price: number }[]
  labor: number
  delivery: number
  total: number
}

export default function CostEstimation({ uploadedImage, imagePreview, onBookCall }: CostEstimationProps) {
  const [isCalculating, setIsCalculating] = useState(true)
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown | null>(null)
  const [timeline, setTimeline] = useState<string>('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    // Simulate cost calculation
    const calculateCost = async () => {
      setIsCalculating(true)
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Mock cost calculation based on image analysis
      const basePrice = Math.floor(Math.random() * 2000) + 500 // $500-$2500
      const materials = [
        { name: 'Premium Wood', price: Math.floor(basePrice * 0.4) },
        { name: 'Hardware & Fittings', price: Math.floor(basePrice * 0.15) },
        { name: 'Finish & Staining', price: Math.floor(basePrice * 0.1) },
      ]
      const labor = Math.floor(basePrice * 0.25)
      const delivery = 150
      const total = basePrice + labor + delivery

      setCostBreakdown({
        basePrice,
        materials,
        labor,
        delivery,
        total
      })

      // Mock timeline
      const weeks = Math.floor(Math.random() * 3) + 2 // 2-4 weeks
      setTimeline(`${weeks} weeks`)

      setIsCalculating(false)
    }

    if (uploadedImage) {
      calculateCost()
    }
  }, [uploadedImage])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Image and Details */}
        <div className="space-y-6">
          {imagePreview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Custom Piece</h3>
              <img
                src={imagePreview}
                alt="Custom furniture"
                className="w-full h-64 object-cover rounded-lg"
              />
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Requirements
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe any specific requirements, dimensions, materials, or modifications you'd like..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={4}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Cost Breakdown */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
              <Calculator className="h-5 w-5 mr-2 text-primary-600" />
              Cost Estimation
            </h3>

            {isCalculating ? (
              <div className="text-center py-8">
                <div className="circular-loader w-8 h-8 mx-auto mb-4" />
                <p className="text-gray-600">Analyzing your image and calculating costs...</p>
              </div>
            ) : costBreakdown ? (
              <div className="space-y-4">
                {/* Base Price */}
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Base Price</span>
                  <span className="font-semibold">{formatPrice(costBreakdown.basePrice)}</span>
                </div>

                {/* Materials */}
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900">Materials</h4>
                  {costBreakdown.materials.map((material, index) => (
                    <div key={index} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 ml-4">{material.name}</span>
                      <span>{formatPrice(material.price)}</span>
                    </div>
                  ))}
                </div>

                {/* Labor */}
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Labor & Craftsmanship</span>
                  <span className="font-semibold">{formatPrice(costBreakdown.labor)}</span>
                </div>

                {/* Delivery */}
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Delivery & Setup</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center py-3 bg-primary-50 rounded-lg px-4">
                  <span className="text-lg font-bold text-gray-900">Total Estimated Cost</span>
                  <span className="text-xl font-bold text-primary-600">
                    {formatPrice(costBreakdown.total)}
                  </span>
                </div>

                <div className="text-sm text-gray-600 mt-4">
                  <p>* Final price may vary based on specific requirements and material choices</p>
                </div>
              </div>
            ) : null}
          </motion.div>

          {/* Timeline */}
          {timeline && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Clock className="h-5 w-5 mr-2 text-primary-600" />
                Estimated Timeline
              </h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">{timeline}</div>
                <p className="text-gray-600">From order confirmation to delivery</p>
              </div>
            </motion.div>
          )}

          {/* What's Included */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">What's Included</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">3D renderings and mockups</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">Material and finish options</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">Professional delivery and setup</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">1-year warranty</span>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          {costBreakdown && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="space-y-4"
            >
              <button
                onClick={onBookCall}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <Phone className="h-5 w-5" />
                <span>Book Design Consultation</span>
              </button>
              
              <button className="w-full btn-secondary">
                Save Quote & Continue Later
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
