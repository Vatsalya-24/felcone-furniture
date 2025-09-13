'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { Upload, X, Image as ImageIcon, AlertCircle, CheckCircle } from 'lucide-react'

interface ImageUploadProps {
  onImageUpload: (file: File, preview: string) => void
}

export default function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isValidating, setIsValidating] = useState(false)
  const [validationResult, setValidationResult] = useState<{
    isValid: boolean
    message: string
  } | null>(null)

  const validateImage = async (file: File): Promise<{ isValid: boolean; message: string }> => {
    // Simulate image validation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Basic validation rules
    const maxSize = 10 * 1024 * 1024 // 10MB
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    
    if (file.size > maxSize) {
      return { isValid: false, message: 'Image size must be less than 10MB' }
    }
    
    if (!allowedTypes.includes(file.type)) {
      return { isValid: false, message: 'Please upload a valid image file (JPEG, PNG, or WebP)' }
    }
    
    // Simulate furniture detection
    const isFurniture = Math.random() > 0.3 // 70% chance of being valid furniture
    
    if (!isFurniture) {
      return { isValid: false, message: 'Please upload an image of furniture or home decor items' }
    }
    
    return { isValid: true, message: 'Image validated successfully!' }
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    setIsValidating(true)
    setValidationResult(null)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setPreview(result)
    }
    reader.readAsDataURL(file)

    // Validate image
    const validation = await validateImage(file)
    setValidationResult(validation)
    setIsValidating(false)

    if (validation.isValid) {
      setUploadedFile(file)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const handleSubmit = () => {
    if (uploadedFile && preview) {
      onImageUpload(uploadedFile, preview)
    }
  }

  const handleRemove = () => {
    setUploadedFile(null)
    setPreview(null)
    setValidationResult(null)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Upload Your Furniture Image
          </h2>
          <p className="text-gray-600">
            Upload any furniture image you'd like us to recreate. We'll analyze it and provide 
            you with a custom quote and design options.
          </p>
        </div>

        {/* Upload Area */}
        <div
          {...getRootProps()}
          className={`upload-area ${
            isDragActive ? 'dragover' : ''
          } ${uploadedFile ? 'border-green-500 bg-green-50' : ''}`}
        >
          <input {...getInputProps()} />
          
          {!preview ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isDragActive ? 'Drop your image here' : 'Drag & drop your image here'}
              </h3>
              <p className="text-gray-600 mb-4">
                or click to browse files
              </p>
              <div className="text-sm text-gray-500">
                <p>Supports: JPEG, PNG, WebP</p>
                <p>Max size: 10MB</p>
              </div>
            </div>
          ) : (
            <div className="relative">
              <img
                src={preview}
                alt="Uploaded furniture"
                className="max-h-64 mx-auto rounded-lg shadow-lg"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemove()
                }}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Validation Status */}
        {isValidating && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 bg-blue-50 rounded-lg flex items-center space-x-3"
          >
            <div className="circular-loader w-5 h-5" />
            <span className="text-blue-700">Validating your image...</span>
          </motion.div>
        )}

        {validationResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-4 rounded-lg flex items-center space-x-3 ${
              validationResult.isValid
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {validationResult.isValid ? (
              <CheckCircle className="h-5 w-5 text-green-600" />
            ) : (
              <AlertCircle className="h-5 w-5 text-red-600" />
            )}
            <span>{validationResult.message}</span>
          </motion.div>
        )}

        {/* Upload Guidelines */}
        <div className="mt-8 bg-gray-50 rounded-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
            <ImageIcon className="h-5 w-5 mr-2" />
            Upload Guidelines
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">•</span>
              <span>Upload clear, high-quality images of furniture or home decor items</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">•</span>
              <span>Include multiple angles if possible for better accuracy</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">•</span>
              <span>Avoid blurry, dark, or heavily edited images</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-500 mr-2">•</span>
              <span>Include any specific dimensions or requirements in the description</span>
            </li>
          </ul>
        </div>

        {/* Submit Button */}
        {uploadedFile && validationResult?.isValid && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8"
          >
            <button
              onClick={handleSubmit}
              className="w-full btn-primary"
            >
              Continue to Cost Estimation
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
