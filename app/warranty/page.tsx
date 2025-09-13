'use client'

import { motion } from 'framer-motion'
import { Shield, Clock, Wrench, CheckCircle, AlertCircle, Phone } from 'lucide-react'

export default function WarrantyPage() {
  const warrantyTypes = [
    {
      icon: Shield,
      title: 'Structural Warranty',
      duration: '5 Years',
      description: 'Covers frame, joints, and structural integrity',
      coverage: ['Frame defects', 'Joint failures', 'Structural damage', 'Manufacturing defects']
    },
    {
      icon: Wrench,
      title: 'Hardware Warranty',
      duration: '2 Years',
      description: 'Covers handles, hinges, and mechanical parts',
      coverage: ['Handle replacement', 'Hinge repair', 'Drawer mechanisms', 'Hardware defects']
    },
    {
      icon: Clock,
      title: 'Fabric Warranty',
      duration: '1 Year',
      description: 'Covers upholstery and fabric materials',
      coverage: ['Fabric defects', 'Color fading', 'Stitching issues', 'Material quality']
    }
  ]

  const warrantyTerms = [
    {
      title: 'What\'s Covered',
      icon: CheckCircle,
      items: [
        'Manufacturing defects in materials and workmanship',
        'Structural failures under normal use',
        'Hardware malfunctions',
        'Fabric defects and premature wear',
        'Assembly issues from our setup service'
      ]
    },
    {
      title: 'What\'s Not Covered',
      icon: AlertCircle,
      items: [
        'Damage from misuse, abuse, or accidents',
        'Normal wear and tear',
        'Damage from pets or children',
        'Modifications made after delivery',
        'Damage from environmental factors (water, fire, etc.)'
      ]
    }
  ]

  const claimProcess = [
    {
      step: '1',
      title: 'Report Issue',
      description: 'Contact us with photos and description of the problem'
    },
    {
      step: '2',
      title: 'Assessment',
      description: 'Our team will assess the issue and determine coverage'
    },
    {
      step: '3',
      title: 'Resolution',
      description: 'We\'ll repair, replace, or refund as appropriate'
    },
    {
      step: '4',
      title: 'Follow-up',
      description: 'We ensure you\'re satisfied with the resolution'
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
            Warranty Coverage
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We stand behind our furniture with comprehensive warranty coverage. Your investment is protected with our quality guarantee.
          </p>
        </motion.div>

        {/* Warranty Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {warrantyTypes.map((warranty, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                  <warranty.icon className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{warranty.title}</h3>
                  <p className="text-primary-600 font-semibold">{warranty.duration}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{warranty.description}</p>
              <ul className="space-y-2">
                {warranty.coverage.map((item, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Warranty Terms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16"
        >
          {warrantyTerms.map((term, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <term.icon className={`h-6 w-6 mr-3 ${term.icon === CheckCircle ? 'text-green-500' : 'text-red-500'}`} />
                <h3 className="text-xl font-semibold text-gray-900">{term.title}</h3>
              </div>
              <ul className="space-y-3">
                {term.items.map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-600">
                    <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${term.icon === CheckCircle ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Claim Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Warranty Claim Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {claimProcess.map((step, index) => (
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

        {/* Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-16"
        >
          <h3 className="text-xl font-semibold text-yellow-800 mb-4">Important Notes</h3>
          <ul className="space-y-2 text-yellow-700">
            <li>• Warranty is valid only for the original purchaser</li>
            <li>• Keep your purchase receipt for warranty claims</li>
            <li>• Warranty starts from the date of delivery</li>
            <li>• Custom modifications may void warranty coverage</li>
            <li>• Regular maintenance helps preserve warranty coverage</li>
          </ul>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="bg-primary-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Need Warranty Support?</h2>
          <p className="text-xl mb-6">
            Our warranty team is ready to help you with any issues or questions.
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
              href="mailto:warranty@urfab.com"
              className="flex items-center justify-center space-x-2 bg-white text-primary-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <span>Email: warranty@urfab.com</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
