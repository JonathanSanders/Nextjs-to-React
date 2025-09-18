
// Utility functions for scrolling and navigation
export const scrollToSection = (sectionId: string) => {
  const element = document.querySelector(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

export const scrollToTranslator = () => scrollToSection('#translator')
export const scrollToPricing = () => scrollToSection('#pricing')
export const scrollToFeatures = () => scrollToSection('#features')

// Type declarations for gtag
declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

// Navigation handlers for conversion optimization
export const handleStartTranslation = () => {
  scrollToTranslator()
  // Track conversion event
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'conversion', {
      'send_to': 'conversion_id/conversion_label',
      'value': 1.0,
      'currency': 'USD'
    })
  }
}

export const handleViewPricing = () => {
  scrollToPricing()
  // Track pricing interest
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'pricing_interest', {
      'event_category': 'engagement',
      'event_label': 'view_pricing_click'
    })
  }
}

export const handleContactSales = () => {
  // Open contact form or redirect to contact page
  if (typeof window !== 'undefined') {
    window.open('mailto:sales@joytrans.com?subject=Enterprise Translation Inquiry&body=I am interested in learning more about JoyTrans enterprise translation services.', '_blank')
  }
  
  // Track sales contact
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'contact_sales', {
      'event_category': 'conversion',
      'event_label': 'enterprise_inquiry'
    })
  }
}

export const handleSignup = (plan: string) => {
  // Track signup attempt
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'signup_attempt', {
      'event_category': 'conversion',
      'event_label': plan,
      'value': plan === 'business' ? 0.12 : 0.08
    })
  }
  
  // For now, scroll to translator - in production, this would open signup modal
  scrollToTranslator()
  
  // Could implement modal here
  // setShowSignupModal(true)
  // setSelectedPlan(plan)
}
