'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ImageUpload from '@/components/ImageUpload'
import CostEstimation from '@/components/CostEstimation'
import CallBooking from '@/components/CallBooking'
import { Upload, Calculator, Phone } from 'lucide-react'

export default function CustomFurniturePage() {
  const [activeTab, setActiveTab] = useState('upload')
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const tabs = [
    { id: 'upload', label: 'Upload Image', icon: Upload },
    { id: 'estimate', label: 'Get Quote', icon: Calculator },
    { id: 'book', label: 'Book Call', icon: Phone },
  ]

  const handleImageUpload = (file: File, preview: string) => {
    setUploadedImage(file)
    setImagePreview(preview)
    setActiveTab('estimate')
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Create Custom Furniture
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload any furniture image and we'll create a custom version tailored to your needs. 
            Get instant cost estimates and book a consultation with our design experts.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex justify-center">
            <div className="flex items-center space-x-4">
              {tabs.map((tab, index) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.id
                const isCompleted = 
                  (tab.id === 'upload' && uploadedImage) ||
                  (tab.id === 'estimate' && activeTab === 'estimate') ||
                  (tab.id === 'book' && activeTab === 'book')
                
                return (
                  <div key={tab.id} className="flex items-center">
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                        isActive
                          ? 'bg-primary-500 text-white shadow-lg'
                          : isCompleted
                          ? 'bg-primary-100 text-primary-700'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                    {index < tabs.length - 1 && (
                      <div className={`w-8 h-0.5 mx-2 ${
                        isCompleted ? 'bg-primary-500' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          {activeTab === 'upload' && (
            <ImageUpload onImageUpload={handleImageUpload} />
          )}
          
          {activeTab === 'estimate' && (
            <CostEstimation 
              uploadedImage={uploadedImage}
              imagePreview={imagePreview}
              onBookCall={() => setActiveTab('book')}
            />
          )}
          
          {activeTab === 'book' && (
            <CallBooking 
              uploadedImage={uploadedImage}
              imagePreview={imagePreview}
            />
          )}
        </motion.div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Custom Service?
            </h2>
            <p className="text-lg text-gray-600">
              We make custom furniture accessible and affordable for everyone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Precise Matching</h3>
              <p className="text-gray-600">
                Our AI analyzes your image to create specifications that match your vision exactly
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Transparent Pricing</h3>
              <p className="text-gray-600">
                Get detailed cost breakdowns with no hidden fees or surprises
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Free Delivery</h3>
              <p className="text-gray-600">
                Professional delivery and setup included with every custom order
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
