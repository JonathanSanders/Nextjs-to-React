
'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Star, Shield, Award, Users, Clock, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export function TrustSignals() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const certificationPlaceholders = [
    {
      name: 'Security Certification',
      description: 'Enterprise security certifications will be displayed here',
      icon: Shield,
      placeholder: true
    },
    {
      name: 'Quality Certification',
      description: 'Translation quality certifications will be featured here',
      icon: Shield,
      placeholder: true
    },
    {
      name: 'Compliance Certification',
      description: 'Data protection and compliance certifications',
      icon: CheckCircle,
      placeholder: true
    },
    {
      name: 'Industry Certification',
      description: 'Professional industry certifications and accreditations',
      icon: Award,
      placeholder: true
    }
  ]

  const testimonialPlaceholders = [
    {
      company: 'Enterprise Client A',
      industry: 'Technology',
      quote: "Client testimonial will be featured here showcasing their experience with JoyTrans professional translation services.",
      author: 'Client Name',
      title: 'Title',
      rating: 5,
      placeholder: true
    },
    {
      company: 'Enterprise Client B', 
      industry: 'Healthcare',
      quote: "Detailed client success story and testimonial content will be displayed in this section.",
      author: 'Client Name',
      title: 'Title',
      rating: 5,
      placeholder: true
    },
    {
      company: 'Enterprise Client C',
      industry: 'Financial Services', 
      quote: "Professional testimonial highlighting translation quality, accuracy, and business impact will appear here.",
      author: 'Client Name',
      title: 'Title',
      rating: 5,
      placeholder: true
    },
    {
      company: 'Enterprise Client D',
      industry: 'Education',
      quote: "Customer success story demonstrating JoyTrans' value proposition and service excellence will be featured here.",
      author: 'Client Name',
      title: 'Title', 
      rating: 5,
      placeholder: true
    }
  ]

  const stats = [
    { label: 'Translations Completed', value: '2.5M+', icon: Clock },
    { label: 'Enterprise Clients', value: '500+', icon: Users },
    { label: 'Average Rating', value: '4.9/5', icon: Star },
    { label: 'Languages Supported', value: '150+', icon: Award }
  ]

  const industryRecognitionPlaceholders = [
    {
      award: 'Industry Award Title',
      organization: 'Industry organization name will appear here',
      year: 'Year',
      placeholder: true
    },
    {
      award: 'Recognition Title',
      organization: 'Award organization details will be displayed here',
      year: 'Year',
      placeholder: true
    },
    {
      award: 'Achievement Title',
      organization: 'Professional recognition source information',
      year: 'Year',
      placeholder: true
    },
    {
      award: 'Excellence Award',
      organization: 'Industry recognition details will be featured here',
      year: 'Year',
      placeholder: true
    }
  ]

  return (
    <section ref={ref} className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Trust Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Industry Leaders Worldwide
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join Fortune 500 companies and innovative startups who rely on JoyTrans for mission-critical translations
          </p>
        </motion.div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Enterprise-Grade Security & Compliance
            </h3>
            <Badge variant="outline" className="ml-3 text-blue-600 border-blue-600">
              Coming Soon
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificationPlaceholders.map((cert, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border-2 border-dashed border-gray-300 bg-gray-50/50 dark:bg-gray-800/50">
                <CardContent className="pt-6">
                  <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 opacity-60">
                    <cert.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {cert.name}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 italic">
                    {cert.description}
                  </p>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 opacity-60">
                    Placeholder
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Client Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              What Our Enterprise Clients Say
            </h3>
            <Badge variant="outline" className="ml-3 text-blue-600 border-blue-600">
              Coming Soon
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialPlaceholders.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-2 border-dashed border-gray-300 bg-gray-50/50 dark:bg-gray-800/50">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-1 opacity-60">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-gray-400 text-gray-400" />
                      ))}
                    </div>
                    <Badge variant="outline" className="opacity-60">{testimonial.industry}</Badge>
                  </div>
                  
                  <blockquote className="text-gray-500 dark:text-gray-400 mb-6 italic">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-gray-700 dark:text-gray-300">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.title}
                      </div>
                      <div className="text-sm font-medium text-blue-500 dark:text-blue-400 opacity-60">
                        {testimonial.company}
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center opacity-60">
                      <Users className="h-6 w-6 text-gray-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Industry Recognition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex items-center justify-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Industry Recognition & Awards
            </h3>
            <Badge variant="outline" className="ml-3 text-blue-600 border-blue-600">
              Coming Soon
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industryRecognitionPlaceholders.map((award, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow border-2 border-dashed border-gray-300 bg-gray-50/50 dark:bg-gray-800/50">
                <CardContent className="pt-6">
                  <div className="bg-yellow-100 dark:bg-yellow-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 opacity-60">
                    <Award className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    {award.award}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 italic">
                    {award.organization}
                  </p>
                  <Badge variant="outline" className="opacity-60">{award.year}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Security Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 text-center bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8"
        >
          <Shield className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Enterprise Security Guarantee
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-3xl mx-auto">
            Your sensitive documents are protected by bank-level encryption, strict NDAs, and ISO-certified security protocols. 
            We guarantee 100% confidentiality and GDPR compliance for all translations.
          </p>
          <div className="flex justify-center space-x-4">
            <Badge className="bg-blue-100 text-blue-800 text-sm py-2 px-4">
              256-bit Encryption
            </Badge>
            <Badge className="bg-green-100 text-green-800 text-sm py-2 px-4">
              GDPR Compliant
            </Badge>
            <Badge className="bg-purple-100 text-purple-800 text-sm py-2 px-4">
              NDA Protected
            </Badge>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
