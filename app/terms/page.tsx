'use client'

import { motion } from 'framer-motion'
import { FileText, Scale, AlertTriangle, CheckCircle, Mail, Phone } from 'lucide-react'

export default function TermsPage() {
  const termsSections = [
    {
      icon: FileText,
      title: 'Acceptance of Terms',
      content: [
        'By accessing and using our website, you accept and agree to be bound by these terms',
        'If you do not agree to these terms, please do not use our services',
        'We reserve the right to modify these terms at any time',
        'Continued use after changes constitutes acceptance of new terms',
        'These terms apply to all users of our website and services'
      ]
    },
    {
      icon: Scale,
      title: 'Use of Services',
      content: [
        'You must be at least 18 years old to make purchases',
        'You are responsible for providing accurate information',
        'You may not use our services for illegal purposes',
        'You must not interfere with website functionality',
        'You are responsible for maintaining account security'
      ]
    },
    {
      icon: CheckCircle,
      title: 'Orders and Payments',
      content: [
        'All orders are subject to acceptance and availability',
        'Prices are subject to change without notice',
        'Payment must be made before delivery',
        'We accept major credit cards and digital wallets',
        'Custom orders may require additional terms'
      ]
    },
    {
      icon: AlertTriangle,
      title: 'Limitations and Disclaimers',
      content: [
        'We provide services "as is" without warranties',
        'We are not liable for indirect or consequential damages',
        'Our liability is limited to the purchase price',
        'We reserve the right to refuse service',
        'Force majeure events may affect delivery'
      ]
    }
  ]

  const legalSections = [
    {
      title: 'Intellectual Property',
      content: [
        'All content on this website is owned by URFAB',
        'You may not reproduce or distribute our content without permission',
        'Custom designs remain our intellectual property',
        'Trademarks and logos are protected',
        'Unauthorized use is strictly prohibited'
      ]
    },
    {
      title: 'Privacy and Data Protection',
      content: [
        'Your privacy is important to us',
        'We collect and use data as described in our Privacy Policy',
        'We implement appropriate security measures',
        'You have rights regarding your personal data',
        'We comply with applicable data protection laws'
      ]
    },
    {
      title: 'Dispute Resolution',
      content: [
        'Disputes will be resolved through good faith negotiations',
        'If negotiations fail, disputes will be resolved through arbitration',
        'Arbitration will be conducted in accordance with Indian law',
        'The venue for arbitration will be Mumbai, India',
        'Each party will bear their own legal costs'
      ]
    },
    {
      title: 'Governing Law',
      content: [
        'These terms are governed by Indian law',
        'Any legal action must be brought in Indian courts',
        'We comply with all applicable Indian regulations',
        'International customers are subject to Indian law',
        'Local laws may also apply where applicable'
      ]
    }
  ]

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'legal@urfab.com'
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
            Terms and Conditions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these terms and conditions carefully before using our website and services. These terms govern your use of URFAB and all related services.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </motion.div>

        {/* Terms Sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-8 mb-16"
        >
          {termsSections.map((section, index) => (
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

        {/* Legal Sections */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-16"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Legal Information</h2>
          
          <div className="space-y-8">
            {legalSections.map((section, index) => (
              <div key={index}>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.content.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-600">
                      <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Important Notices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="space-y-6 mb-16"
        >
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-red-800 mb-4">Important Notices</h3>
            <ul className="space-y-2 text-red-700">
              <li>• Custom furniture orders are non-refundable unless defective</li>
              <li>• Delivery times are estimates and may vary</li>
              <li>• We reserve the right to cancel orders at our discretion</li>
              <li>• Force majeure events may affect our ability to fulfill orders</li>
              <li>• These terms supersede any previous agreements</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">Customer Responsibilities</h3>
            <ul className="space-y-2 text-blue-700">
              <li>• Provide accurate delivery information</li>
              <li>• Ensure someone is available to receive delivery</li>
              <li>• Inspect items upon delivery and report any issues</li>
              <li>• Follow care instructions for furniture maintenance</li>
              <li>• Notify us of any address changes before delivery</li>
            </ul>
          </div>
        </motion.div>

        {/* Updates to Terms */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-16"
        >
          <h3 className="text-xl font-semibold text-yellow-800 mb-4">Updates to These Terms</h3>
          <p className="text-yellow-700">
            We may update these terms and conditions from time to time to reflect changes in our business practices, legal requirements, or services. We will notify you of any material changes by email or through our website. Your continued use of our services after such changes constitutes acceptance of the updated terms.
          </p>
        </motion.div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="bg-primary-500 rounded-2xl p-8 text-white text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Questions About Terms?</h2>
          <p className="text-xl mb-6">
            If you have any questions about these terms and conditions, please contact our legal team.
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

