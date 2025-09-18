
'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Check, Zap, Users, Building2, ArrowRight, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { handleSignup, handleContactSales, handleStartTranslation } from '@/components/common/scroll-utils'

export function PricingTransparency() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const pricingPlaceholders = [
    {
      name: 'AI Translation',
      description: 'Fast AI-powered translations for everyday needs',
      price: 'Contact',
      unit: 'for pricing',
      popular: false,
      features: [
        'AI-powered translation in 150+ languages',
        'Fast turnaround times',
        'Multiple file format support',
        'Basic quality assurance',
        'Standard customer support'
      ],
      limitations: [],
      cta: 'Get Quote',
      icon: Zap,
      placeholder: true
    },
    {
      name: 'Professional',
      description: 'Human-verified translations for business content',
      price: 'Contact',
      unit: 'for pricing',
      popular: true,
      features: [
        'Everything in AI Translation, plus:',
        'Expert human verification',
        'Specialized industry expertise',
        'Priority support',
        'Custom terminology management',
        'Quality guarantees'
      ],
      limitations: [],
      cta: 'Get Quote',
      icon: Users,
      placeholder: true
    },
    {
      name: 'Enterprise',
      description: 'Custom solutions for large organizations',
      price: 'Contact',
      unit: 'for pricing',
      popular: false,
      features: [
        'Everything in Professional, plus:',
        'Dedicated account management',
        'Custom workflow integration',
        'Enterprise security compliance',
        'SLA agreements',
        'White-label solutions',
        'API access and automation'
      ],
      limitations: [],
      cta: 'Contact Sales',
      icon: Building2,
      placeholder: true
    }
  ]

  const comparisonFeatures = [
    {
      feature: 'Languages Supported',
      ai: '150+ languages',
      professional: '150+ languages',
      enterprise: '150+ languages'
    },
    {
      feature: 'Quality Review',
      ai: 'AI-powered translation',
      professional: 'Human verification included',
      enterprise: 'Certified expert review'
    },
    {
      feature: 'Turnaround Time',
      ai: 'Instant delivery',
      professional: 'Standard timeframes',
      enterprise: 'Custom SLA available'
    },
    {
      feature: 'Support Level',
      ai: 'Standard support',
      professional: 'Priority support',
      enterprise: 'Dedicated account manager'
    },
    {
      feature: 'Customization',
      ai: 'Standard features',
      professional: 'Custom terminology',
      enterprise: 'Full customization'
    },
    {
      feature: 'Integration',
      ai: 'Basic API access',
      professional: 'Advanced integrations',
      enterprise: 'Custom integrations'
    }
  ]

  return (
    <section ref={ref} id="pricing" className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Service Plans & Pricing
            </h2>
            <Badge variant="outline" className="ml-3 text-blue-600 border-blue-600">
              Coming Soon
            </Badge>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Choose from our three service tiers designed to meet different translation needs. 
            Contact us for custom pricing and detailed service information.
          </p>
          <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-full">
            <Star className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <span className="text-blue-700 dark:text-blue-300 font-medium">
              Professional quality with AI-powered efficiency
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
        >
          {pricingPlaceholders.map((tier, index) => (
            <Card key={index} className={`relative p-6 ${tier.popular ? 'ring-2 ring-blue-500 shadow-xl' : 'hover:shadow-lg'} transition-all duration-300 border-2 border-dashed border-gray-300 bg-gray-50/50 dark:bg-gray-800/50`}>
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-500 text-white px-4 py-1">Most Popular</Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <tier.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {tier.name}
                </CardTitle>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {tier.description}
                </p>
                <div className="text-center">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">
                    {tier.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-300 ml-2">
                    {tier.unit}
                  </span>
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                
                {tier.limitations.length > 0 && (
                  <div className="mb-6 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <h4 className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-2">
                      Plan Limits:
                    </h4>
                    <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                      {tier.limitations.map((limit, idx) => (
                        <li key={idx}>• {limit}</li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <Button 
                  onClick={() => {
                    if (tier.cta === 'Contact Sales') {
                      handleContactSales()
                    } else {
                      handleSignup(tier.name.toLowerCase())
                    }
                  }}
                  className={`w-full ${tier.popular 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Detailed Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Detailed Feature Comparison
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700">
                  <th className="px-6 py-4 text-left font-semibold text-gray-900 dark:text-white">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900 dark:text-white">AI Translation</th>
                  <th className="px-6 py-4 text-center font-semibold text-blue-600 dark:text-blue-400">Professional</th>
                  <th className="px-6 py-4 text-center font-semibold text-gray-900 dark:text-white">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, index) => (
                  <tr key={index} className="border-t border-gray-200 dark:border-gray-700">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-300">{row.ai}</td>
                    <td className="px-6 py-4 text-center text-blue-600 dark:text-blue-400 font-semibold">{row.professional}</td>
                    <td className="px-6 py-4 text-center text-gray-600 dark:text-gray-300">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center bg-blue-50 dark:bg-blue-900/20 rounded-lg p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Why Choose JoyTrans Translation Services
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">150+</div>
              <div className="text-gray-700 dark:text-gray-300">Languages supported with expert quality</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">AI+</div>
              <div className="text-gray-700 dark:text-gray-300">Human hybrid approach for best results</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">24/7</div>
              <div className="text-gray-700 dark:text-gray-300">Professional support and service</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
