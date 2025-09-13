'use client'

import { motion } from 'framer-motion'
import { Truck, Clock, Shield, MapPin, Phone, CheckCircle } from 'lucide-react'

export default function DeliveryPage() {
  const deliveryFeatures = [
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'Complimentary delivery on all orders above ₹5,000'
    },
    {
      icon: Clock,
      title: 'Same Day Delivery',
      description: 'Available in select cities for orders placed before 2 PM'
    },
    {
      icon: Shield,
      title: 'White Glove Service',
      description: 'Professional setup and installation included'
    },
    {
      icon: MapPin,
      title: 'Pan India Coverage',
      description: 'Delivery to 100+ cities across India'
    }
  ]

  const setupSteps = [
    {
      step: '1',
      title: 'Schedule Delivery',
      description: 'Choose your preferred delivery date and time slot'
    },
    {
      step: '2',
      title: 'Professional Setup',
      description: 'Our experts will assemble and position your furniture'
    },
    {
      step: '3',
      title: 'Quality Check',
      description: 'We ensure everything is perfect before leaving'
    },
    {
      step: '4',
      title: 'Enjoy Your Space',
      description: 'Your furniture is ready to use immediately'
    }
  ]

  const coverageAreas = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
    'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Kanpur',
    'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna'
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Delivery & Setup
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional delivery and setup service across India. We make sure your furniture arrives safely and is perfectly positioned in your space.
          </p>
        </motion.div>

        {/* Delivery Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {deliveryFeatures.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Setup Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Our Setup Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {setupSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Coverage Areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Delivery Coverage
          </h2>
          <p className="text-center text-gray-600 mb-8">
            We deliver to 100+ cities across India. Here are some of our major coverage areas:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {coverageAreas.map((city, index) => (
              <div key={index} className="flex items-center space-x-2 text-gray-700">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>{city}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-primary-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Need Help with Delivery?</h2>
          <p className="text-xl mb-6">
            Our customer service team is here to help you with any delivery questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+91-800-123-4567"
              className="flex items-center justify-center space-x-2 bg-white text-primary-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Phone className="h-5 w-5" />
              <span>Call Us: +91-800-123-4567</span>
            </a>
            <a
              href="mailto:delivery@urfab.com"
              className="flex items-center justify-center space-x-2 bg-white text-primary-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>Email: delivery@urfab.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
