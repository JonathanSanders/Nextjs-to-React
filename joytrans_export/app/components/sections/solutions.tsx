
'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Scale, 
  Heart, 
  Megaphone, 
  Wrench, 
  GraduationCap, 
  Plane,
  ArrowRight
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function SolutionsByIndustry() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const solutions = [
    {
      icon: Scale,
      title: 'Legal Translation',
      description: 'Contracts, patents, and legal documents with certified accuracy for international law.',
      href: '/legal-translation',
      color: 'from-blue-500 to-indigo-600',
      stats: '99.9% accuracy'
    },
    {
      icon: Heart,
      title: 'Medical Documents',
      description: 'Healthcare records, research papers, and pharmaceutical content with medical precision.',
      href: '/medical-translation',
      color: 'from-red-500 to-pink-600',
      stats: 'HIPAA compliant'
    },
    {
      icon: Megaphone,
      title: 'Marketing Materials',
      description: 'Campaigns, websites, and brand content that resonates across cultures and markets.',
      href: '/marketing-translation',
      color: 'from-orange-500 to-red-600',
      stats: '150+ languages'
    },
    {
      icon: Wrench,
      title: 'Technical Manuals',
      description: 'Engineering specs, software docs, and technical guides with industry expertise.',
      href: '/technical-translation',
      color: 'from-green-500 to-emerald-600',
      stats: 'Expert reviewers'
    },
    {
      icon: GraduationCap,
      title: 'Academic Papers',
      description: 'Research publications, theses, and educational content for global academic reach.',
      href: '/academic-translation',
      color: 'from-purple-500 to-violet-600',
      stats: 'Peer reviewed'
    },
    {
      icon: Plane,
      title: 'Travel & Tourism',
      description: 'Travel guides, hospitality content, and tourism materials for international visitors.',
      href: '/travel-translation',
      color: 'from-cyan-500 to-blue-600',
      stats: 'Cultural expertise'
    }
  ]

  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Solutions by Industry
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Specialized translation services tailored to your industry's unique requirements and standards
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer">
                <Link href={solution.href}>
                  <CardContent className="p-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${solution.color}`}>
                        <solution.icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {solution.stats}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {solution.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                      {solution.description}
                    </p>

                    {/* CTA */}
                    <div className="flex items-center text-blue-600 dark:text-blue-400 font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                      Learn more
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16 p-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl text-white"
        >
          <h3 className="text-2xl font-bold mb-4">
            Don't see your industry?
          </h3>
          <p className="text-lg mb-6 text-blue-100">
            We work with businesses across all sectors. Contact us to discuss your specific requirements.
          </p>
          <Button 
            onClick={() => {
              const translator = document.querySelector('#translator')
              translator?.scrollIntoView({ behavior: 'smooth' })
            }}
            variant="outline"
            className="bg-white text-blue-600 hover:bg-gray-100 border-white"
          >
            Contact Our Experts
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
