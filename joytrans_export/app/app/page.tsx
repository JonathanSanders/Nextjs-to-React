
'use client'

import { useState } from 'react'
import { TranslationForm } from '@/components/translation/translation-form'
import { TranslationHistory } from '@/components/translation/translation-history'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { Features } from '@/components/sections/features'
import { ServicesSection } from '@/components/sections/services'
import { HowItWorks } from '@/components/sections/how-it-works'
import { SolutionsByIndustry } from '@/components/sections/solutions'
import { Stats } from '@/components/sections/stats'
import { TrustSignals } from '@/components/sections/trust-signals'

export default function Home() {
  const [translations, setTranslations] = useState<any[]>([])

  const handleNewTranslation = (translation: any) => {
    setTranslations([translation, ...translations])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Translation Form */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12" id="translator">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Experience JoyTrans Quality Instantly
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Try our professional translation platform right now. Upload text or files and see the difference 
                our AI-human hybrid approach makes in seconds
              </p>
              <div className="mt-4 flex justify-center items-center space-x-4 text-sm text-green-600 dark:text-green-400">
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  No signup required
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  Instant results
                </span>
                <span className="flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                  </svg>
                  Quality guarantee
                </span>
              </div>
            </div>
            
            <TranslationForm onNewTranslation={handleNewTranslation} />
          </div>
        </section>

        {/* Key Benefits - Why Choose JoyTrans */}
        <Features />

        {/* How Our Process Works */}
        <HowItWorks />

        {/* Service Options */}
        <ServicesSection />

        {/* Performance Stats */}
        <Stats />

        {/* Industry Solutions */}
        <SolutionsByIndustry />

        {/* Trust & Credibility */}
        <TrustSignals />

        {/* Translation History */}
        {translations.length > 0 && (
          <section className="py-16 px-4 bg-white dark:bg-gray-800">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                Recent Translations
              </h2>
              <TranslationHistory translations={translations} />
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
