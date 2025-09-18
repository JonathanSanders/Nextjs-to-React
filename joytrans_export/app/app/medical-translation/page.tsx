
'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Shield, Award, Clock, Users, CheckCircle } from 'lucide-react'

export default function MedicalTranslation() {
  const features = [
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Full compliance with healthcare privacy regulations and data protection'
    },
    {
      icon: Award,
      title: 'Medical Expertise',
      description: 'Translators with medical degrees and specialized healthcare knowledge'
    },
    {
      icon: CheckCircle,
      title: 'Clinical Accuracy',
      description: 'Precise medical terminology and pharmaceutical documentation'
    },
    {
      icon: Users,
      title: 'Peer Review',
      description: 'Every translation reviewed by qualified medical professionals'
    }
  ]

  const specializations = [
    'Clinical Trial Documents',
    'Medical Records',
    'Pharmaceutical Labels',
    'Research Papers',
    'Patient Information',
    'Regulatory Submissions',
    'Medical Device Manuals',
    'Hospital Discharge Papers',
    'Insurance Claims',
    'Medical Reports'
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-red-500 to-pink-600 mb-6">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Medical Translation Services
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                HIPAA-compliant medical translations by certified healthcare professionals. 
                Ensuring accuracy for clinical research, patient care, and regulatory compliance.
              </p>
              <Button 
                onClick={() => window.location.href = '/#translator'}
                size="lg"
                className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-8 py-3"
              >
                Get Medical Translation Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Medical Translation Excellence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex p-3 rounded-full bg-red-100 dark:bg-red-900 mb-4">
                      <feature.icon className="h-6 w-6 text-red-600 dark:text-red-400" />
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

        {/* Specializations */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Medical Documents We Translate
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {specializations.map((spec, index) => (
                <div key={index} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{spec}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-r from-red-500 to-pink-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-6">
              Ready for Professional Medical Translation?
            </h2>
            <p className="text-lg mb-8 text-red-100">
              Ensure accuracy and compliance with our specialized medical translation services.
            </p>
            <Button 
              onClick={() => window.location.href = '/#translator'}
              size="lg"
              variant="outline"
              className="bg-white text-red-600 hover:bg-gray-100 border-white"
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
