
'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Scale, CheckCircle, Shield, Clock, Users, Award } from 'lucide-react'

export default function LegalTranslation() {
  const features = [
    {
      icon: CheckCircle,
      title: '99.9% Accuracy Guarantee',
      description: 'Certified precision for contracts, patents, and legal documentation'
    },
    {
      icon: Shield,
      title: 'Confidentiality Assured',
      description: 'Attorney-client privilege protection with NDAs and secure processing'
    },
    {
      icon: Users,
      title: 'Legal Experts',
      description: 'Native speakers with legal backgrounds and bar qualifications'
    },
    {
      icon: Clock,
      title: 'Rush Delivery',
      description: 'Expedited service for time-sensitive legal proceedings'
    }
  ]

  const documentTypes = [
    'Contracts & Agreements',
    'Patents & IP Documents',
    'Court Proceedings',
    'Legal Correspondence',
    'Regulatory Filings',
    'Corporate Documents',
    'Immigration Papers',
    'Power of Attorney',
    'Wills & Testaments',
    'Litigation Support'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mb-6">
                <Scale className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Legal Translation Services
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Certified translations for legal documents with guaranteed accuracy. 
                Trusted by law firms, corporations, and legal professionals worldwide.
              </p>
              <Button 
                onClick={() => window.location.href = '/#translator'}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3"
              >
                Get Legal Translation Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Why Choose Our Legal Translation Services?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex p-3 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                      <feature.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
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
              Legal Documents We Translate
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
        <section className="py-16 px-4 bg-gradient-to-r from-blue-600 to-indigo-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-6">
              Need Legal Translation Services?
            </h2>
            <p className="text-lg mb-8 text-blue-100">
              Get started with a free quote and experience the difference professional legal translation makes.
            </p>
            <Button 
              onClick={() => window.location.href = '/#translator'}
              size="lg"
              variant="outline"
              className="bg-white text-blue-600 hover:bg-gray-100 border-white"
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
