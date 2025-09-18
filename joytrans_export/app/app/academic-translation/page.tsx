
'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { GraduationCap, BookOpen, Award, Users, CheckCircle, Globe } from 'lucide-react'

export default function AcademicTranslation() {
  const features = [
    {
      icon: BookOpen,
      title: 'Peer Reviewed',
      description: 'Academic experts review translations for scholarly accuracy and integrity'
    },
    {
      icon: Award,
      title: 'Subject Specialists',
      description: 'PhD-level translators with expertise in specific academic disciplines'
    },
    {
      icon: CheckCircle,
      title: 'Citation Standards',
      description: 'Proper formatting according to academic citation and publication standards'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Help your research reach international academic communities'
    }
  ]

  const documentTypes = [
    'Research Papers',
    'Journal Articles',
    'Conference Abstracts',
    'Thesis & Dissertations',
    'Grant Proposals',
    'Academic CVs',
    'Book Chapters',
    'Literature Reviews',
    'Case Studies',
    'Educational Materials'
  ]

  const scrollToTranslator = () => {
    window.location.href = '/#translator'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-violet-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-purple-500 to-violet-600 mb-6">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Academic Translation Services
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Scholarly translations by PhD experts for research papers, publications, and academic content. 
                Expand your academic reach with precise, peer-reviewed translations.
              </p>
              <Button 
                onClick={scrollToTranslator}
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700 text-white px-8 py-3"
              >
                Get Academic Translation Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Scholarly Translation Excellence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex p-3 rounded-full bg-purple-100 dark:bg-purple-900 mb-4">
                      <feature.icon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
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
              Academic Documents We Translate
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
        <section className="py-16 px-4 bg-gradient-to-r from-purple-500 to-violet-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Share Your Research Globally?
            </h2>
            <p className="text-lg mb-8 text-purple-100">
              Expand your academic impact with professional scholarly translation services.
            </p>
            <Button 
              onClick={scrollToTranslator}
              size="lg"
              variant="outline"
              className="bg-white text-purple-600 hover:bg-gray-100 border-white"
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
