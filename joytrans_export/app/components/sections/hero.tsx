
'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Languages, Zap, Globe, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { handleStartTranslation, handleViewPricing } from '@/components/common/scroll-utils'

export function Hero() {

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Professional Translation{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Made Simple
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              AI-powered translations with human verification in 150+ languages. 
              Enterprise-grade accuracy without the complexity. Trusted by businesses worldwide.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12"
          >
            <Button 
              size="lg" 
              onClick={handleStartTranslation}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 text-lg"
            >
              Try Free Translation Test
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleViewPricing}
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-8 py-3 text-lg"
            >
              View Pricing
              <span className="ml-2 text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
                from $0.08/word
              </span>
            </Button>
          </motion.div>
          
          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mb-12"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Trusted by enterprises worldwide including:
            </p>
            <div className="flex justify-center items-center space-x-8 opacity-60 mb-4">
              <div className="text-gray-400 font-semibold italic">Enterprise Client A</div>
              <div className="text-gray-400 font-semibold italic">Enterprise Client B</div>
              <div className="text-gray-400 font-semibold italic">Enterprise Client C</div>
              <div className="text-gray-400 font-semibold italic">Enterprise Client D</div>
              <div className="text-gray-400 font-semibold italic">Enterprise Client E</div>
            </div>
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full">
              <span className="text-blue-600 dark:text-blue-400 text-xs font-medium">
                Client logos coming soon
              </span>
            </div>
          </motion.div>

          {/* Feature Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mb-4">
                <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Lightning Fast
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Get translations in milliseconds with our optimized AI engine
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="bg-indigo-100 dark:bg-indigo-900 p-3 rounded-full mb-4">
                <Globe className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                150+ Languages
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                More languages than Google Translate with regional dialect support
              </p>
            </div>

            <div className="flex flex-col items-center p-6 bg-white/50 dark:bg-gray-800/50 rounded-lg backdrop-blur-sm">
              <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full mb-4">
                <FileText className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                File Support
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center">
                Upload PDFs, Word docs, presentations, and more—we preserve formatting
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Animation */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-10 left-1/2 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-2000"></div>
      </div>
    </section>
  )
}
