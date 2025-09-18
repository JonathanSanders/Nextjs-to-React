
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  ArrowRight, 
  Zap, 
  Globe, 
  Shield, 
  Clock, 
  Users,
  ChevronRight,
  FileText,
  Languages,
  Target,
  TrendingUp,
  CheckCircle2,
  CheckCircle
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { handleStartTranslation, handleViewPricing } from '@/components/common/scroll-utils'

export function DetailedContent() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const serviceOfferings = [
    {
      service: 'AI Translation',
      description: 'Fast, accurate AI-powered translations powered by advanced language models. Perfect for everyday content translation needs with instant results.',
      keyPoints: [
        'Instant translation in 150+ languages',
        'Advanced AI language models',
        'Multiple file format support',
        'Fast turnaround times',
        'Quality optimization algorithms'
      ],
      features: ['28 primary languages', 'Context-aware processing', 'Cultural adaptation'],
      highlight: 'Perfect for quick, high-quality translations'
    },
    {
      service: 'Professional Translation',
      description: 'Human-verified translations by our network of 3,000+ professional linguists. Combines AI efficiency with human expertise for critical content.',
      keyPoints: [
        'Expert human verification',
        'Native speaker review',
        'Industry terminology expertise',
        'Quality assurance processes',
        'Professional copywriting services'
      ],
      features: ['3,000+ expert linguists', 'Native speaker verification', 'Industry specialization'],
      highlight: 'Human expertise meets AI efficiency'
    },
    {
      service: 'Enterprise Solutions',
      description: 'Custom translation solutions for large organizations. Includes dedicated support, custom integrations, and enterprise-grade security.',
      keyPoints: [
        'Custom language model development',
        'Enterprise security compliance',
        'Dedicated account management',
        'API integrations',
        'White-label solutions'
      ],
      features: ['Custom LLMs', 'Enterprise security', 'Full customization'],
      highlight: 'Tailored solutions for enterprise needs'
    },
    {
      service: 'Creative Services',
      description: 'Professional copywriting and content creation by experienced writers. Perfect for marketing materials, campaigns, and creative content.',
      keyPoints: [
        'Creative copywriting',
        'Marketing content creation',
        'Brand voice adaptation',
        'Cultural localization',
        'Content strategy consultation'
      ],
      features: ['Global creative team', 'Brand voice matching', 'Cultural expertise'],
      highlight: 'Creative excellence in every language'
    }
  ]

  const translationProcess = [
    {
      step: 1,
      title: 'Advanced AI Analysis',
      description: 'Our proprietary AI engine analyzes your content for context, industry-specific terminology, and cultural nuances. Unlike basic machine translation, we use domain-specific models trained on millions of professional translations.',
      features: ['Context-aware processing', 'Industry terminology detection', 'Cultural sentiment analysis', 'Quality prediction scoring']
    },
    {
      step: 2,
      title: 'Expert Human Review',
      description: 'Native-speaking professional translators with industry expertise review and refine the AI output. Each translator is certified in their specialization and undergoes continuous quality training.',
      features: ['Native speaker validation', 'Industry expertise matching', 'Cultural adaptation', 'Style guide compliance']
    },
    {
      step: 3,
      title: 'Quality Assurance',
      description: 'Our multi-layer QA process includes linguistic review, technical validation, and final proofreading. Every translation undergoes a minimum of three quality checkpoints before delivery.',
      features: ['Linguistic accuracy check', 'Technical validation', 'Formatting verification', 'Cultural appropriateness review']
    },
    {
      step: 4,
      title: 'Delivery & Support',
      description: 'Receive your professionally translated content in your preferred format with ongoing support. We provide revision services and maintain translation memories for consistent future work.',
      features: ['Format preservation', 'Revision guarantee', 'Translation memory', '24/7 support access']
    }
  ]

  const keyFeatures = [
    {
      feature: 'Language Coverage',
      description: '150+ languages supported',
      details: 'Comprehensive language support with cultural adaptation'
    },
    {
      feature: 'AI-Human Hybrid',
      description: 'Best of both worlds',
      details: 'AI speed combined with human expertise and verification'
    },
    {
      feature: 'Professional Quality',
      description: '3,000+ expert linguists',
      details: 'Native speakers and industry specialists ensure quality'
    },
    {
      feature: 'Enterprise Ready',
      description: 'Scalable solutions',
      details: 'Custom integrations, APIs, and enterprise-grade security'
    },
    {
      feature: 'Multiple Services',
      description: 'Complete translation suite',
      details: 'Translation, copywriting, editing, and localization services'
    },
    {
      feature: 'Custom Solutions',
      description: 'Tailored to your needs',
      details: 'Custom language models and specialized workflows'
    }
  ]

  return (
    <section ref={ref} className="py-20 px-4 bg-white dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        
        {/* Why JoyTrans Outperforms Competitors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Why Choose JoyTrans Translation Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto text-center">
            JoyTrans combines the speed of AI with the expertise of human professionals, delivering comprehensive 
            translation solutions that adapt to your specific needs and requirements.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {keyFeatures.map((feature, index) => (
              <Card key={index} className="h-full bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mb-6">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {feature.feature}
                  </h3>
                  <div className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium px-3 py-1 rounded-full mb-4">
                    {feature.description}
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.details}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Industry-Specific Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Complete Translation Service Portfolio
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto text-center">
            From instant AI translations to expert human verification and creative copywriting, 
            JoyTrans offers a complete suite of language services tailored to your needs.
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {serviceOfferings.map((service, index) => (
              <Card key={index} className="h-full bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mb-6">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.service}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-left">Key Features:</h4>
                      <ul className="space-y-2 text-left">
                        {service.keyPoints.map((point, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-sm text-gray-600 dark:text-gray-300">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                      <div className="text-sm font-medium text-gray-900 dark:text-white mb-2 text-left">Service Highlights:</div>
                      <div className="flex flex-wrap gap-2">
                        {service.features.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                      <p className="text-sm text-blue-800 dark:text-blue-300 font-medium">
                        {service.highlight}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Our Translation Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Our AI-Human Hybrid Translation Process
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto text-center">
            Combining cutting-edge AI technology with expert human oversight, our 4-step process delivers 
            unprecedented speed and accuracy. See exactly how we achieve 99.8% accuracy rates.
          </p>
          
          <div className="space-y-8">
            {translationProcess.map((step, index) => (
              <Card key={index} className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                        <span className="text-xl font-bold text-white">
                          {step.step}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                        {step.description}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {step.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-3">
                            <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600 dark:text-gray-300">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-8"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Experience Professional-Grade Translation?
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Join thousands of businesses who've switched from basic machine translation to JoyTrans' 
            professional AI-human hybrid approach. See the difference quality makes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button 
              size="lg" 
              onClick={handleStartTranslation}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3"
            >
              Start Free Translation Test
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleViewPricing}
              className="px-8 py-3"
            >
              View Pricing Plans
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
