import { Helmet } from "react-helmet-async";
import { getPageBackground } from "@/utils/backgroundImages";

interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  heroImage?: string;
  pageName?: string;
  ogType?: string;
  customImage?: string;
}

export interface PageSEOConfig {
  h1Text: string;
  benefitSentence: string;
  keywords?: string;
  pageName?: string;
  canonicalUrl?: string;
  ogType?: string;
  customImage?: string;
}

// Utility to build SEO metadata from page config
export function buildSEOMetadata(config: PageSEOConfig): SEOMetadata {
  const title = config.h1Text;
  const description = `${config.benefitSentence} Call 1-844-844-6638.`;
  
  // Get hero image - priority: customImage > pageName background > fallback
  let heroImage = "/attached_assets/NEIGHBORHOOD GOLF CARTS (1)_1764008828101.png"; // fallback logo
  
  if (config.customImage) {
    heroImage = config.customImage;
  } else if (config.pageName) {
    const pageBackground = getPageBackground(config.pageName);
    if (pageBackground && typeof pageBackground === 'string') {
      heroImage = pageBackground;
    }
  }
  
  return {
    title,
    description,
    keywords: config.keywords || "rent to own golf carts, street legal golf carts, Denago, Evolution, electric golf carts, rent-to-own programs, all 50 states",
    canonicalUrl: config.canonicalUrl,
    heroImage,
    pageName: config.pageName,
    ogType: config.ogType || "website"
  };
}

interface EnhancedSEOHeadProps {
  config: PageSEOConfig;
}

export default function EnhancedSEOHead({ config }: EnhancedSEOHeadProps) {
  const metadata = buildSEOMetadata(config);
  const fullImageUrl = metadata.heroImage?.startsWith('http') 
    ? metadata.heroImage 
    : `https://renttoowngolfcarts.com${metadata.heroImage}`;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta name="keywords" content={metadata.keywords} />
      {metadata.canonicalUrl && <link rel="canonical" href={metadata.canonicalUrl} />}
      
      {/* Favicon and Icons */}
      <link rel="icon" type="image/png" href="/attached_assets/NEIGHBORHOOD GOLF CARTS (1)_1764008828101.png" />
      <link rel="apple-touch-icon" href="/attached_assets/NEIGHBORHOOD GOLF CARTS (1)_1764008828101.png" />
      
      {/* Open Graph Tags */}
      <meta property="og:title" content={metadata.title} />
      <meta property="og:description" content={metadata.description} />
      <meta property="og:type" content={metadata.ogType} />
      <meta property="og:image" content={fullImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content="Rent To Own Golf Carts" />
      <meta property="og:locale" content="en_US" />
      {metadata.canonicalUrl && <meta property="og:url" content={metadata.canonicalUrl} />}
      
      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metadata.title} />
      <meta name="twitter:description" content={metadata.description} />
      <meta name="twitter:image" content={fullImageUrl} />
      <meta name="twitter:site" content="@renttoowngolfcarts" />
      <meta name="twitter:creator" content="@renttoowngolfcarts" />
      
      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="author" content="Rent To Own Golf Carts" />
      <meta name="publisher" content="Rent To Own Golf Carts" />
      <meta name="theme-color" content="#0e2e55" />
      <meta name="msapplication-navbutton-color" content="#0e2e55" />
      <meta name="apple-mobile-web-app-status-bar-style" content="#0e2e55" />
      
      {/* Business Information */}
      <meta name="contact" content="info@renttoowngolfcarts.com" />
      <meta name="phone" content="1-844-844-6638" />
      <meta name="geography" content="United States - All 50 States" />
      <meta name="region" content="US-National" />
    </Helmet>
  );
}

// Helper function to create SEO config for different page types
export const createPageSEOConfig = {
  home: (): PageSEOConfig => ({
    h1Text: "Rent To Own Golf Carts - America's Premier Rent-to-Own Golf Cart Provider",
    benefitSentence: "Discover premium rent-to-own golf cart programs from DENAGO and Evolution serving all 50 states nationwide. Build equity with monthly payments toward ownership.",
    keywords: "rent to own golf carts, street legal golf carts, rent-to-own programs, DENAGO Evolution dealer, electric golf carts all 50 states, LSV low speed vehicles, golf cart ownership",
    pageName: "home",
    canonicalUrl: "https://renttoowngolfcarts.com/",
    ogType: "website"
  }),
  
  about: (): PageSEOConfig => ({
    h1Text: "About Rent To Own Golf Carts - America's Rent-to-Own Golf Cart Experts Since 2008",
    benefitSentence: "Learn about America's premier rent-to-own golf cart provider with expert team, authorized DENAGO and Evolution dealer serving all 50 states nationwide.",
    keywords: "about Rent To Own Golf Carts, street legal golf cart rental, rent-to-own golf carts, DENAGO Evolution dealer, golf cart service nationwide",
    pageName: "about",
    canonicalUrl: "https://renttoowngolfcarts.com/about",
    ogType: "website"
  }),
  
  contact: (): PageSEOConfig => ({
    h1Text: "Contact Rent To Own Golf Carts - Your Nationwide Rent-to-Own Experts",
    benefitSentence: "Contact America's premier rent-to-own golf cart provider for street-legal cart programs, sales, and service throughout all 50 states.",
    keywords: "contact Rent To Own Golf Carts, street legal golf cart dealer, rent-to-own golf cart service, DENAGO Evolution sales nationwide",
    pageName: "contact",
    canonicalUrl: "https://renttoowngolfcarts.com/contact",
    ogType: "website"
  }),
  
  inventory: (): PageSEOConfig => ({
    h1Text: "Rent-to-Own Golf Cart Inventory - Premium DENAGO & Evolution Electric Carts",
    benefitSentence: "Browse our premium DENAGO and Evolution street-legal electric golf cart inventory available through rent-to-own programs serving all 50 states nationwide.",
    keywords: "rent to own golf cart inventory, DENAGO Evolution electric carts, rent-to-own golf carts, LSV low speed vehicles all 50 states",
    pageName: "inventory",
    canonicalUrl: "https://renttoowngolfcarts.com/inventory",
    ogType: "website"
  }),
  
  services: (): PageSEOConfig => ({
    h1Text: "Professional Street-Legal Golf Cart Services - Sales, Service & Rent-to-Own",
    benefitSentence: "Professional street-legal golf cart sales, service, and rent-to-own solutions throughout all 50 states nationwide.",
    keywords: "street legal golf cart services, rent-to-own golf cart service, LSV maintenance, DENAGO Evolution service nationwide",
    pageName: "services",
    canonicalUrl: "https://renttoowngolfcarts.com/services",
    ogType: "website"
  }),
  
  rentals: (): PageSEOConfig => ({
    h1Text: "Rent To Own Golf Carts - Flexible Payment Programs Nationwide",
    benefitSentence: "Premium rent-to-own golf cart programs across all 50 states. Build equity with monthly payments toward ownership.",
    keywords: "rent to own golf carts, rent-to-own golf cart programs, LSV rent-to-own, golf cart ownership nationwide",
    pageName: "rentals",
    canonicalUrl: "https://renttoowngolfcarts.com/rentals",
    ogType: "website"
  }),
  
  financing: (): PageSEOConfig => ({
    h1Text: "Rent-to-Own Golf Cart Programs - Easy Payment Plans & Options",
    benefitSentence: "Flexible rent-to-own golf cart programs and financing options for DENAGO and Evolution electric carts across all 50 states.",
    keywords: "rent to own golf cart financing, rent-to-own golf cart programs, LSV payment plans, DENAGO Evolution financing nationwide",
    pageName: "financing",
    canonicalUrl: "https://renttoowngolfcarts.com/financing",
    ogType: "website"
  }),
  
  // Specialty pages
  showroom: (): PageSEOConfig => ({
    h1Text: "Rent To Own Golf Carts National Showroom",
    benefitSentence: "Visit our premier showroom featuring the complete lineup of DENAGO and Evolution street-legal electric vehicles available through rent-to-own programs across all 50 states.",
    keywords: "rent to own golf carts showroom, street legal golf cart dealership, DENAGO Evolution nationwide, LSV rent-to-own all 50 states",
    pageName: "showroom",
    canonicalUrl: "https://renttoowngolfcarts.com/showroom",
    ogType: "website"
  }),
  
  thankYou: (): PageSEOConfig => ({
    h1Text: "Thank You!",
    benefitSentence: "Thank you for contacting Rent To Own Golf Carts, we'll respond to your rent-to-own inquiry within 24 hours.",
    keywords: "thank you, contact confirmation, Rent To Own Golf Carts, rent-to-own golf carts",
    pageName: "thankyou",
    canonicalUrl: "https://renttoowngolfcarts.com/thank-you",
    ogType: "website"
  }),
  
  // Policy pages
  privacyPolicy: (): PageSEOConfig => ({
    h1Text: "Privacy Policy",
    benefitSentence: "Review Rent To Own Golf Carts' privacy policy to understand how we protect your personal information across all nationwide locations.",
    keywords: "privacy policy, data protection, personal information, Rent To Own Golf Carts",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/privacy-policy",
    ogType: "website"
  }),
  
  termsOfService: (): PageSEOConfig => ({
    h1Text: "Terms of Service",
    benefitSentence: "Review Rent To Own Golf Carts' terms of service for rent-to-own programs, purchasing golf carts, and website usage across nationwide locations.",
    keywords: "terms of service, terms and conditions, golf cart rent-to-own, rental agreement, Rent To Own Golf Carts",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/terms-of-service",
    ogType: "website"
  }),
  
  correctionsPolicy: (): PageSEOConfig => ({
    h1Text: "Corrections Policy",
    benefitSentence: "Learn about Rent To Own Golf Carts' commitment to accuracy and transparent process for handling corrections to published content and information.",
    keywords: "corrections policy, content accuracy, Rent To Own Golf Carts, information corrections",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/corrections",
    ogType: "website"
  }),
  
  deliveryPolicy: (): PageSEOConfig => ({
    h1Text: "Delivery Policy",
    benefitSentence: "Comprehensive golf cart delivery services throughout the nationwide from all 50 states with free delivery zones and professional transport.",
    keywords: "delivery policy, golf cart delivery, nationwide delivery, golf cart shipping",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/delivery",
    ogType: "website"
  }),
  
  diversityPolicy: (): PageSEOConfig => ({
    h1Text: "Diversity & Inclusion Policy", 
    benefitSentence: "Learn about Rent To Own Golf Carts' commitment to diversity, equity, and inclusion in our nationwide workplace and customer service practices.",
    keywords: "diversity policy, equity inclusion, Rent To Own Golf Carts, workplace diversity nationwide",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/diversity",
    ogType: "website"
  }),
  
  ethicsPolicy: (): PageSEOConfig => ({
    h1Text: "Ethics Policy",
    benefitSentence: "Learn about Rent To Own Golf Carts' code of ethics and business conduct standards serving customers throughout the nationwide from all 50 states.",
    keywords: "ethics policy, business ethics, Rent To Own Golf Carts, code of conduct nationwide",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/ethics",
    ogType: "website"
  }),
  
  feedbackPolicy: (): PageSEOConfig => ({
    h1Text: "Feedback Policy",
    benefitSentence: "Learn how to provide feedback to Rent To Own Golf Carts and our commitment to customer feedback and continuous improvement across nationwide locations.",
    keywords: "feedback policy, customer feedback, Rent To Own Golf Carts, customer service policy",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/feedback",
    ogType: "website"
  }),
  
  returnPolicy: (): PageSEOConfig => ({
    h1Text: "Return Policy",
    benefitSentence: "Learn about Rent To Own Golf Carts return policy for golf cart purchases, accessories, and parts across nationwide locations from all 50 states.",
    keywords: "return policy, golf cart returns, Rent To Own Golf Carts, refund policy nationwide",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/return",
    ogType: "website"
  }),
  
  rentalPolicy: (): PageSEOConfig => ({
    h1Text: "Rent-to-Own Policy",
    benefitSentence: "Complete rent-to-own golf cart policy for Rent To Own Golf Carts with program requirements, responsibilities, and terms throughout nationwide locations.",
    keywords: "rent-to-own policy, golf cart rent-to-own, nationwide programs, golf cart ownership policy",
    pageName: "policy",
    canonicalUrl: "https://renttoowngolfcarts.com/policies/rental",
    ogType: "website"
  }),
  
  // Vehicle-specific configs
  denagoEvNomad: (): PageSEOConfig => ({
    h1Text: "EV NOMAD",
    benefitSentence: "Discover the DENAGO EV NOMAD designed for outdoor adventures and off-road capability with 45-60 mile range, perfect for nationwide exploration.",
    keywords: "DENAGO EV NOMAD, adventure electric vehicle, off-road golf cart, outdoor recreation, DENAGO dealer nationwide",
    pageName: "vehicle",
    canonicalUrl: "https://renttoowngolfcarts.com/vehicles/denago-ev-nomad",
    ogType: "product"
  }),
  
  denagoEvCityPage: (): PageSEOConfig => ({
    h1Text: "EV CITY",
    benefitSentence: "Discover the DENAGO EV CITY lineup with urban mobility features and street-legal NEV certification, perfect for nationwide neighborhood transportation.",
    keywords: "DENAGO EV CITY, street legal electric vehicle, NEV, urban mobility, DENAGO dealer nationwide",
    pageName: "vehicle",
    canonicalUrl: "https://renttoowngolfcarts.com/vehicles/denago-ev-city",
    ogType: "product"
  }),
  
  evolutionClassic4Plus: (): PageSEOConfig => ({
    h1Text: "CLASSIC 4 PLUS",
    benefitSentence: "Experience the Evolution Classic 4 Plus with timeless design and modern electric performance combining classic styling with contemporary technology throughout the nationwide.",
    keywords: "Evolution Classic 4 Plus, classic golf cart, premium electric vehicle, traditional styling, Evolution dealer nationwide",
    pageName: "vehicle",
    canonicalUrl: "https://renttoowngolfcarts.com/vehicles/evolution-classic-4-plus",
    ogType: "product"
  }),
  
  denagoEvCity: (): PageSEOConfig => ({
    h1Text: "DENAGO EV City - Street Legal Electric Golf Cart $11,995",
    benefitSentence: "Discover the DENAGO EV City street-legal electric golf cart with 25 mph capability and 35-mile range, perfect for nationwide communities.",
    keywords: "DENAGO EV City, street legal golf cart, LSV low speed vehicle, 25 mph golf cart, nationwide electric vehicle",
    pageName: "vehicle",
    canonicalUrl: "https://renttoowngolfcarts.com/vehicles/denago-ev-city",
    ogType: "product"
  }),
  
  // Generic vehicle config generator
  vehicle: (vehicleName: string, brand: string, price?: string): PageSEOConfig => ({
    h1Text: price ? `${vehicleName} - ${brand} Electric Golf Cart ${price}` : vehicleName,
    benefitSentence: `Discover the ${brand} ${vehicleName} electric golf cart with premium features and reliability, available through rent-to-own programs throughout all 50 states.`,
    keywords: `${brand} ${vehicleName}, ${brand} electric golf cart, rent-to-own electric vehicle, golf cart ${vehicleName}`,
    pageName: "vehicle",
    canonicalUrl: `https://renttoowngolfcarts.com/vehicles/${vehicleName.toLowerCase().replace(/\s+/g, '-')}`,
    ogType: "product"
  }),
  
  // Location-specific config generator
  location: (locationName: string, state: string): PageSEOConfig => ({
    h1Text: `${locationName} Golf Carts - Rent-to-Own Programs`,
    benefitSentence: `Premium rent-to-own golf cart programs in ${locationName}, ${state} with DENAGO and Evolution electric vehicles.`,
    keywords: `${locationName} golf carts, ${state} rent-to-own golf carts, ${locationName} electric vehicles, nationwide rent-to-own`,
    pageName: "locations",
    canonicalUrl: `https://renttoowngolfcarts.com/locations/${locationName.toLowerCase().replace(/\s+/g, '-')}`,
    ogType: "website"
  }),
  
  // Generic policy config generator
  policy: (policyName: string): PageSEOConfig => ({
    h1Text: policyName,
    benefitSentence: `Learn about Rent To Own Golf Carts' ${policyName.toLowerCase()} serving customers throughout the nationwide from all 50 states.`,
    keywords: `${policyName.toLowerCase()}, Rent To Own Golf Carts policies, nationwide rent-to-own golf carts`,
    pageName: "policy", 
    canonicalUrl: `https://renttoowngolfcarts.com/policies/${policyName.toLowerCase().replace(/\s+/g, '-')}`,
    ogType: "website"
  })
};