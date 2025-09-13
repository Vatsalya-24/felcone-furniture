'use client'

import { motion } from 'framer-motion'
import { RotateCcw, Clock, Package, CheckCircle, AlertCircle, Phone, Truck } from 'lucide-react'

export default function ReturnsPage() {
  const returnPolicy = [
    {
      icon: Clock,
      title: '30-Day Return Window',
      description: 'Return any item within 30 days of delivery for a full refund'
    },
    {
      icon: Package,
      title: 'Original Packaging',
      description: 'Items must be in original packaging and condition'
    },
    {
      icon: CheckCircle,
      title: 'Quality Guarantee',
      description: 'We accept returns for quality issues or defects'
    },
    {
      icon: Truck,
      title: 'Free Pickup',
      description: 'We provide free pickup service for returns'
    }
  ]

  const returnReasons = [
    {
      title: 'Valid Return Reasons',
      icon: CheckCircle,
      items: [
        'Product defect or damage',
        'Wrong item delivered',
        'Item doesn\'t match description',
        'Size doesn\'t fit your space',
        'Change of mind (within 30 days)',
        'Assembly issues from our service'
      ]
    },
    {
      title: 'Non-Returnable Items',
      icon: AlertCircle,
      items: [
        'Custom-made furniture',
        'Items damaged by customer',
        'Items used beyond normal wear',
        'Returns after 30-day window',
        'Items without original packaging',
        'Special order items'
      ]
    }
  ]

  const returnProcess = [
    {
      step: '1',
      title: 'Initiate Return',
      description: 'Contact us or use our online return portal'
    },
    {
      step: '2',
      title: 'Get Approval',
      description: 'We\'ll review and approve your return request'
    },
    {
      step: '3',
      title: 'Schedule Pickup',
      description: 'We\'ll arrange free pickup at your convenience'
    },
    {
      step: '4',
      title: 'Receive Refund',
      description: 'Get your refund within 5-7 business days'
    }
  ]

  const refundMethods = [
    {
      method: 'Original Payment Method',
      time: '5-7 business days',
      description: 'Refund processed to your original payment method'
    },
    {
      method: 'Store Credit',
      time: 'Immediate',
      description: 'Instant store credit for future purchases'
    },
    {
      method: 'Bank Transfer',
      time: '3-5 business days',
      description: 'Direct transfer to your bank account'
    }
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
            Returns & Refunds
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We want you to be completely satisfied with your purchase. Our flexible return policy makes it easy to return items that don't meet your expectations.
          </p>
        </motion.div>

        {/* Return Policy Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {returnPolicy.map((policy, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <policy.icon className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{policy.title}</h3>
              <p className="text-gray-600">{policy.description}</p>
            </div>
          ))}
        </motion.div>

        {/* Return Reasons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {returnReasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <reason.icon className={`h-6 w-6 mr-3 ${reason.icon === CheckCircle ? 'text-green-500' : 'text-red-500'}`} />
                <h3 className="text-xl font-semibold text-gray-900">{reason.title}</h3>
              </div>
              <ul className="space-y-3">
                {reason.items.map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-600">
                    <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${reason.icon === CheckCircle ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Return Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            How to Return an Item
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {returnProcess.map((step, index) => (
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

        {/* Refund Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Refund Methods
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {refundMethods.map((method, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{method.method}</h3>
                <p className="text-primary-600 font-semibold mb-2">{method.time}</p>
                <p className="text-gray-600">{method.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-16"
        >
          <h3 className="text-xl font-semibold text-blue-800 mb-4">Important Return Information</h3>
          <ul className="space-y-2 text-blue-700">
            <li>• Returns must be initiated within 30 days of delivery</li>
            <li>• Items must be in original condition and packaging</li>
            <li>• Custom furniture cannot be returned unless defective</li>
            <li>• Return shipping is free for approved returns</li>
            <li>• Refunds are processed after item inspection</li>
            <li>• Store credit never expires and can be used anytime</li>
          </ul>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="bg-primary-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Need Help with Returns?</h2>
          <p className="text-xl mb-6">
            Our customer service team is here to help you with any return questions or issues.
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
              href="mailto:returns@urfab.com"
              className="flex items-center justify-center space-x-2 bg-white text-primary-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>Email: returns@urfab.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
