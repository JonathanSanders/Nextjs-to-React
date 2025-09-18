
'use client'

import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Plane, MapPin, Globe, Camera, Users, Award } from 'lucide-react'

export default function TravelTranslation() {
  const features = [
    {
      icon: Globe,
      title: 'Cultural Expertise',
      description: 'Local knowledge and cultural insights for authentic travel content'
    },
    {
      icon: MapPin,
      title: 'Destination Specialists',
      description: 'Native speakers with deep knowledge of local attractions and customs'
    },
    {
      icon: Camera,
      title: 'Tourism Focus',
      description: 'Specialized in hospitality, tourism, and travel industry terminology'
    },
    {
      icon: Users,
      title: 'Traveler-Friendly',
      description: 'Content that resonates with international visitors and tourists'
    }
  ]

  const contentTypes = [
    'Travel Guides',
    'Hotel Descriptions',
    'Restaurant Menus',
    'Tourist Brochures',
    'City Maps',
    'Activity Listings',
    'Cultural Guides',
    'Transportation Info',
    'Event Programs',
    'Safety Instructions'
  ]

  const scrollToTranslator = () => {
    window.location.href = '/#translator'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 mb-6">
                <Plane className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Travel & Tourism Translation
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
                Culturally-rich travel content that inspires and guides international visitors. 
                Connect with global travelers through expertly localized tourism materials.
              </p>
              <Button 
                onClick={scrollToTranslator}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3"
              >
                Get Travel Translation Quote
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white dark:bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
              Travel Translation That Inspires
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="inline-flex p-3 rounded-full bg-cyan-100 dark:bg-cyan-900 mb-4">
                      <feature.icon className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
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
              Travel Content We Translate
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
        <section className="py-16 px-4 bg-gradient-to-r from-cyan-500 to-blue-600">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-3xl font-bold mb-6">
              Ready to Welcome Global Travelers?
            </h2>
            <p className="text-lg mb-8 text-cyan-100">
              Make your destination accessible to international visitors with professional travel translations.
            </p>
            <Button 
              onClick={scrollToTranslator}
              size="lg"
              variant="outline"
              className="bg-white text-cyan-600 hover:bg-gray-100 border-white"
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
