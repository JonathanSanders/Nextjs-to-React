
'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Megaphone, Target, Globe, TrendingUp, Users, Award } from 'lucide-react'

export default function MarketingTranslation() {
  const features = [
    {
      icon: Target,
      title: 'Cultural Adaptation',
      description: 'Localized content that resonates with target markets and cultural preferences'
    },
    {
      icon: TrendingUp,
      title: 'Brand Consistency',
      description: 'Maintain your brand voice and messaging across all languages and regions'
    },
    {
      icon: Globe,
      title: '50+ Languages',
      description: 'Reach global audiences with comprehensive language coverage'
    },
    {
      icon: Users,
      title: 'Marketing Experts',
      description: 'Native speakers with marketing and advertising industry experience'
    }
  ]

  const contentTypes = [
    'Website Content',
    'Social Media Posts',
    'Email Campaigns',
    'Product Descriptions',
    'Press Releases',
    'Brochures & Flyers',
    'Video Subtitles',
    'Ad Campaigns',
    'Landing Pages',
    'Brand Guidelines'
  ]

  const scrollToTranslator = () => {
    window.location.href = '/#translator'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-orange-500 to-red-600 mb-6">
                <Megaphone className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Marketing Translation Services
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Culturally-adapted marketing content that drives engagement across global markets. 
                Transform your campaigns with native expertise and brand consistency.
              </p>
              <Button 
                onClick={scrollToTranslator}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-8 py-3"
              >
                Get Marketing Translation Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Marketing Translation That Converts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex p-3 rounded-full bg-orange-100 dark:bg-orange-900 mb-4">
                      <feature.icon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Content Types */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Marketing Content We Translate
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {contentTypes.map((type, index) => (
                <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{type}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-orange-500 to-red-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Go Global?
            </h2>
            <p className="text-lg mb-8 text-orange-100">
              Transform your marketing content for international success with expert translation services.
            </p>
            <Button 
              onClick={scrollToTranslator}
              size="lg"
              variant="outline"
              className="bg-white text-orange-600 hover:bg-gray-100 border-white"
            >
              Request Free Quote
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
