'use client'

import { motion } from 'framer-motion'
import { Shield, Eye, Lock, Database, Mail, Phone } from 'lucide-react'

export default function PrivacyPolicyPage() {
  const privacySections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: [
        'Personal information (name, email, phone number)',
        'Delivery address and location data',
        'Payment information (processed securely)',
        'Website usage data and analytics',
        'Communication preferences',
        'Custom furniture specifications and images'
      ]
    },
    {
      icon: Lock,
      title: 'How We Use Your Information',
      content: [
        'Process and fulfill your orders',
        'Provide customer support and service',
        'Send order updates and delivery notifications',
        'Improve our products and services',
        'Send marketing communications (with consent)',
        'Comply with legal obligations'
      ]
    },
    {
      icon: Shield,
      title: 'Data Protection',
      content: [
        'SSL encryption for all data transmission',
        'Secure payment processing',
        'Regular security audits and updates',
        'Limited access to personal information',
        'Data retention policies',
        'Compliance with data protection laws'
      ]
    },
    {
      icon: Eye,
      title: 'Your Rights',
      content: [
        'Access your personal information',
        'Correct inaccurate data',
        'Request data deletion',
        'Opt-out of marketing communications',
        'Data portability',
        'Withdraw consent at any time'
      ]
    }
  ]

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'privacy@urfab.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+91-800-123-4567'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we collect, use, and safeguard your data.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Privacy Sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8 mb-16"
        >
          {privacySections.map((section, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                  <section.icon className="h-6 w-6 text-primary-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
              </div>
              <ul className="space-y-3">
                {section.content.map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-600">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Detailed Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Information</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Cookies and Tracking</h3>
              <p className="text-gray-600 mb-3">
                We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie settings through your browser preferences.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Essential cookies for website functionality</li>
                <li>Analytics cookies to understand user behavior</li>
                <li>Marketing cookies for personalized advertisements</li>
                <li>Preference cookies to remember your settings</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Third-Party Services</h3>
              <p className="text-gray-600 mb-3">
                We may share your information with trusted third-party service providers who assist us in operating our website, processing payments, and delivering services.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                <li>Payment processors (Stripe, Razorpay)</li>
                <li>Shipping and logistics partners</li>
                <li>Email marketing services</li>
                <li>Analytics providers (Google Analytics)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Data Retention</h3>
              <p className="text-gray-600">
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this privacy policy, unless a longer retention period is required by law. Typically, we retain customer data for 3 years after the last interaction.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">International Transfers</h3>
              <p className="text-gray-600">
                Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your data in accordance with applicable data protection laws.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Updates to Policy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-16"
        >
          <h3 className="text-xl font-semibold text-yellow-800 mb-4">Updates to This Policy</h3>
          <p className="text-yellow-700">
            We may update this privacy policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any significant changes by email or through our website. We encourage you to review this policy periodically.
          </p>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-primary-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Questions About Privacy?</h2>
          <p className="text-xl mb-6">
            If you have any questions about this privacy policy or how we handle your data, please contact us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {contactInfo.map((contact, index) => (
              <div key={index} className="flex items-center justify-center space-x-2 bg-white text-primary-500 px-6 py-3 rounded-lg">
                <contact.icon className="h-5 w-5" />
                <span className="font-semibold">{contact.title}: {contact.details}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

