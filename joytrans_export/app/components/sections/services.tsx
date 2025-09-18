
'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Zap, 
  Shield, 
  Building, 
  Globe,
  Users,
  Clock,
  CheckCircle,
  Award,
  Briefcase,
  Code,
  BarChart3,
  Lock
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState('ai')
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const tabs = [
    { id: 'ai', label: 'AI Translation', icon: Zap },
    { id: 'professional', label: 'Professional Services', icon: Shield },
    { id: 'companies', label: 'For Companies', icon: Building }
  ]

  const tabContent = {
    ai: {
      title: 'AI-Powered Translation',
      subtitle: 'Enterprise-grade automation for instant professional results',
      features: [
        {
          icon: Globe,
          title: 'Instant Results',
          description: 'Process documents in 150+ languages including rare dialects, with automatic formatting preservation and quality optimization.'
        },
        {
          icon: CheckCircle,
          title: 'Smart Content Analysis',
          description: 'AI automatically detects industry terminology, brand voice, and target audience for culturally-adapted messaging.'
        },
        {
          icon: Clock,
          title: 'Real-time Processing',
          description: 'Upload documents and get instant translations while maintaining original formatting.'
        }
      ]
    },
    professional: {
      title: 'Professional Services',
      subtitle: 'DeepL quality with broader coverage and transparent pricing',
      features: [
        {
          icon: Award,
          title: 'Same-Day Human Review',
          description: 'Unlike enterprise solutions that take weeks, get expert linguist review within 24 hours at transparent, per-word pricing.'
        },
        {
          icon: CheckCircle,
          title: 'Revenue Impact Tracking',
          description: 'Monitor how translations affect your organic traffic, conversion rates, and international revenue with built-in analytics.'
        },
        {
          icon: Users,
          title: 'Direct Expert Access',
          description: 'No account managers or complex hierarchies. Chat directly with certified linguists who understand your brand and industry.'
        }
      ]
    },
    companies: {
      title: 'For Growing Companies',
      subtitle: 'Enterprise features without the enterprise complexity and cost',
      features: [
        {
          icon: Code,
          title: 'One-Click CMS Integration',
          description: 'WordPress, Shopify, HubSpot plugins install in minutes. No developer required, unlike Smartling or Unbabel setups.'
        },
        {
          icon: BarChart3,
          title: 'Predictable Volume Pricing',
          description: 'Clear per-word rates that decrease with volume. No hidden setup fees, minimum commitments, or surprise charges.'
        },
        {
          icon: Lock,
          title: 'SME-Focused Support',
          description: 'Dedicated support for small and medium businesses. Get answers in hours, not days, from people who understand growing companies.'
        }
      ]
    }
  }

  const currentContent = tabContent[activeTab as keyof typeof tabContent]

  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Choose Your Perfect Translation Solution
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From instant AI translations to professional human verification and enterprise solutions—
            select the service level that matches your needs and budget
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-col sm:flex-row justify-center mb-12 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-md max-w-2xl mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span className="font-medium text-sm sm:text-base">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {currentContent.features.map((feature, index) => (
            <Card key={index} className="bg-white dark:bg-gray-800 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 mb-6">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button 
            onClick={() => {
              const translator = document.querySelector('#translator')
              translator?.scrollIntoView({ behavior: 'smooth' })
            }}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3"
          >
            Get Started Today
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
