
'use client'

import { Card, CardContent } from '@/components/ui/card'
import { 
  Zap, 
  Globe, 
  Shield, 
  Smartphone, 
  Clock, 
  Users, 
  Languages,
  BookOpen,
  Mic
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function Features() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const primaryFeatures = [
    {
      icon: Zap,
      title: 'AI-Powered Translation',
      description: 'Advanced neural networks deliver instant, context-aware translations across 150+ languages with 99.8% accuracy. Perfect for businesses needing speed without compromising quality.',
      highlight: 'Instant Results'
    },
    {
      icon: Shield,
      title: 'Human Verification',
      description: 'Every translation can be reviewed by expert linguists and native speakers. Combine AI efficiency with human precision for mission-critical content.',
      highlight: 'Expert Review'
    },
    {
      icon: Globe,
      title: 'Document Processing',
      description: 'Upload PDFs, Word docs, presentations and more. We extract text, translate it, and maintain your original formatting automatically.',
      highlight: 'Any File Type'
    }
  ]



  return (
    <section id="features" className="py-20 px-4 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Why JoyTrans Delivers Superior Results
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our AI-human hybrid approach combines speed and accuracy to deliver professional 
            translation results that exceed expectations across all industries and languages
          </p>
        </motion.div>

        {/* Primary Features - Large Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {primaryFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="h-full bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mb-6">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {feature.highlight}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>


      </div>
    </section>
  )
}
