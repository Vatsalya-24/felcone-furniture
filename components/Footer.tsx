'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, Twitter, Linkedin, HelpCircle } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/images/Furlenco2.0_LOGO-EMBLEM-LOW-25.png"
                alt="Custom Furniture Logo"
                width={188}
                height={20}
                className="h-5 w-auto filter brightness-0 invert"
              />
            </Link>
            
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/Furlenco"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/furlenco/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com/furlenco"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/furlenco/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-400 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/custom" className="text-gray-300 hover:text-white transition-colors">
                  Custom Furniture
                </Link>
              </li>
              <li>
                <Link href="/buy" className="text-gray-300 hover:text-white transition-colors">
                  Buy Furniture
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/custom" className="text-gray-300 hover:text-white transition-colors">
                  Custom Design
                </Link>
              </li>
              <li>
                <Link href="/buy" className="text-gray-300 hover:text-white transition-colors">
                  Furniture Collection
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="text-gray-300 hover:text-white transition-colors">
                  Delivery & Setup
                </Link>
              </li>
              <li>
                <Link href="/warranty" className="text-gray-300 hover:text-white transition-colors">
                  Warranty
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-gray-300 hover:text-white transition-colors">
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Need Help?</h3>
            <div className="space-y-4">
              <a
                href="https://help.furlenco.com/hc/en-us"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center inline-flex items-center justify-center space-x-2"
              >
                <HelpCircle className="h-5 w-5" />
                <span>Help Center</span>
              </a>
              
              <div className="text-sm text-gray-300">
                <p className="mb-2">Customer Support:</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>✉️ support@customfurniture.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 mb-8" />

        {/* Cities */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Cities We Deliver To</h3>
          <p className="text-sm text-gray-300 leading-relaxed">
            New York, Los Angeles, Chicago, Houston, Phoenix, Philadelphia, San Antonio, San Diego, Dallas, San Jose, 
            Austin, Jacksonville, Fort Worth, Columbus, Charlotte, San Francisco, Indianapolis, Seattle, Denver, 
            Washington, Boston, El Paso, Nashville, Detroit, Oklahoma City, Portland, Las Vegas, Memphis, Louisville, 
            Baltimore, Milwaukee, Albuquerque, Tucson, Fresno, Sacramento, Mesa, Kansas City, Atlanta, Long Beach, 
            Colorado Springs, Raleigh, Miami, Virginia Beach, Omaha, Oakland, Minneapolis, Tulsa, Arlington, Tampa
          </p>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400 mb-4 md:mb-0">
            © {currentYear} URFAB. All rights reserved.
          </div>
          
          <div className="flex items-center space-x-6">
            <a
              href="https://play.google.com/store/apps/details?id=com.furlenco.android&hl=en_IN&gl=US"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <div className="flex items-center space-x-2">
                <span className="text-sm">Download App</span>
                <div className="w-8 h-8 bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs">📱</span>
                </div>
              </div>
            </a>
            
            <a
              href="https://apps.apple.com/in/app/furlenco/id1134919232"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <div className="flex items-center space-x-2">
                <span className="text-sm">iOS App</span>
                <div className="w-8 h-8 bg-gray-600 rounded flex items-center justify-center">
                  <span className="text-xs">🍎</span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
