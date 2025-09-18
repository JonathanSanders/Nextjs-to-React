
'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Wrench, Cog, Shield, Award, Users, CheckCircle } from 'lucide-react'

export default function TechnicalTranslation() {
  const features = [
    {
      icon: Cog,
      title: 'Technical Expertise',
      description: 'Specialized translators with engineering and technical backgrounds'
    },
    {
      icon: Shield,
      title: 'Precision Guaranteed',
      description: 'Accurate technical terminology and industry-specific knowledge'
    },
    {
      icon: Award,
      title: 'Industry Standards',
      description: 'Compliance with ISO standards and technical documentation requirements'
    },
    {
      icon: Users,
      title: 'Expert Review',
      description: 'Technical experts review all translations for accuracy and completeness'
    }
  ]

  const documentTypes = [
    'User Manuals',
    'Technical Specifications',
    'Engineering Drawings',
    'Software Documentation',
    'Safety Instructions',
    'Installation Guides',
    'Maintenance Manuals',
    'API Documentation',
    'Product Datasheets',
    'Training Materials'
  ]

  const scrollToTranslator = () => {
    window.location.href = '/#translator'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 mb-6">
                <Wrench className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Technical Translation Services
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Precision technical translations by qualified engineers and specialists. 
                Perfect for manuals, specifications, and complex technical documentation.
              </p>
              <Button 
                onClick={scrollToTranslator}
                size="lg"
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
              >
                Get Technical Translation Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Technical Translation Excellence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex p-3 rounded-full bg-green-100 dark:bg-green-900 mb-4">
                      <feature.icon className="h-6 w-6 text-green-600 dark:text-green-400" />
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

        {/* Document Types */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Technical Documents We Translate
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {documentTypes.map((type, index) => (
                <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{type}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-green-500 to-emerald-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-6">
              Need Technical Translation Services?
            </h2>
            <p className="text-lg mb-8 text-green-100">
              Ensure accuracy and compliance with our specialized technical translation expertise.
            </p>
            <Button 
              onClick={scrollToTranslator}
              size="lg"
              variant="outline"
              className="bg-white text-green-600 hover:bg-gray-100 border-white"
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
