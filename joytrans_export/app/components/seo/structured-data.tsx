
'use client'

export function WebSiteStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "JoyTrans",
    "description": "Professional AI-powered translation services with human verification in 150+ languages",
    "url": "https://joytrans.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://joytrans.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function OrganizationStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "JoyTrans",
    "description": "Professional translation services combining AI technology with human expertise",
    "url": "https://joytrans.com",
    "logo": "https://i.pinimg.com/736x/ec/85/c4/ec85c4c57b5467d3b31cdb94ec69f234.jpg",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["English", "German", "French", "Spanish"]
    },
    "sameAs": [
      "https://twitter.com/joytrans",
      "https://linkedin.com/company/joytrans"
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export function ServiceStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Professional Translation Services",
    "description": "AI-powered translation services with human verification in 150+ languages",
    "provider": {
      "@type": "Organization",
      "name": "JoyTrans",
      "url": "https://joytrans.com"
    },
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Translation Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "AI Translation",
            "description": "Fast AI-powered translations in 150+ languages"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "Professional Translation",
            "description": "Human-verified translations by expert linguists"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Enterprise Solutions",
            "description": "Custom translation solutions for large organizations"
          }
        }
      ]
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}
