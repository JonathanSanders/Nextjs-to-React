
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface StatItem {
  number: number
  label: string
  suffix: string
  description: string
}

export function Stats() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  })

  const stats: StatItem[] = [
    {
      number: 150,
      label: 'Languages',
      suffix: '+',
      description: 'Supported worldwide'
    },
    {
      number: 99.8,
      label: 'Accuracy',
      suffix: '%',
      description: 'Translation precision'
    },
    {
      number: 50,
      label: 'Milliseconds',
      suffix: 'ms',
      description: 'Average response time'
    },
    {
      number: 24,
      label: 'Available',
      suffix: '/7',
      description: 'Hours every day'
    },
  ]

  return (
    <section id="stats" className="py-20 px-4 bg-gradient-to-br from-blue-600 to-indigo-700">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Trusted by Users Worldwide
          </h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto">
            Join millions of users who rely on JoyTrans for their daily translation needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-center">
                <CardContent className="p-6">
                  <AnimatedNumber
                    value={stat.number}
                    suffix={stat.suffix}
                    inView={inView}
                    delay={index * 0.2}
                  />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-blue-100 text-sm">
                    {stat.description}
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

function AnimatedNumber({ 
  value, 
  suffix, 
  inView, 
  delay = 0 
}: { 
  value: number
  suffix: string
  inView: boolean
  delay?: number 
}) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        let start = 0
        const duration = 2000
        const increment = value / (duration / 16)

        const counter = setInterval(() => {
          start += increment
          if (start >= value) {
            setDisplayValue(value)
            clearInterval(counter)
          } else {
            setDisplayValue(Math.floor(start))
          }
        }, 16)

        return () => clearInterval(counter)
      }, delay * 1000)

      return () => clearTimeout(timer)
    }
  }, [inView, value, delay])

  return (
    <div className="text-4xl font-bold text-white mb-2">
      {displayValue}
      <span className="text-blue-200">{suffix}</span>
    </div>
  )
}
