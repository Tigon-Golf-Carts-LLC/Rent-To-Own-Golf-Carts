# Rent To Own Golf Carts - Website Project

## Overview
This project is for Rent To Own Golf Carts (https://renttoowngolfcarts.com), America's premier rent-to-own golf cart provider serving all 50 states nationwide. The platform focuses on rent-to-own programs where customers can rent golf carts with monthly payments that build equity toward ownership. Key capabilities include complete inventory management, rent-to-own programs with flexible payment options, customer inquiry handling, and detailed business information. The rent-to-own program is designed for people with bad credit needing time to improve it, those needing time to save for a down payment, or individuals with inconsistent income. Key features include upfront option fees, higher monthly rent with a portion going to rent credits (down payment savings), and locked-in purchase prices.

## User Preferences
I want iterative development. Ask before making major changes.

## System Architecture

### UI/UX Decisions
- **Color Scheme**: Primary theme color #0e2e55 (dark blue), Orange accent #ff6100 for buttons and highlights.
- **Design Approach**: Responsive design with a mobile-first approach, utilizing modern card-based layouts for pricing and information display.
- **Visuals**: Integration of professional showroom photographs as dynamic background images across all pages for consistent branding.
- **Navigation**: Clean client-side navigation with automatic scroll-to-top functionality.

### Technical Implementations
- **Frontend**: React with TypeScript, Vite build system, Wouter for routing, shadcn/ui with Radix UI for components, Tailwind CSS for styling, TanStack Query for state management, React Hook Form with Zod for forms.
- **Backend**: Node.js with Express.js.
- **Database**: PostgreSQL with Drizzle ORM for data persistence and PostgreSQL-backed user sessions.
- **API**: RESTful endpoints with JSON responses.
- **Code Structure**: Monorepo with clear separation of frontend, backend, and shared code (`shared/schema.ts` for consistent types).
- **SEO**: Comprehensive sitemap.xml, robots.txt, full Schema Markup integration (Location, Vehicle, Service, Website, Person, Product, LocalBusiness, Organization), and nationwide coverage pages for local SEO.
- **PWA Configuration**: Progressive Web App enabled with `site.webmanifest` for enhanced user experience and app shortcuts.

### Feature Specifications
- **Vehicle Inventory**: Detailed listings for DENAGO and EVOLUTION models with specifications and pricing.
- **Rent-to-Own System**: Flexible rent-to-own programs with equity building and monthly payment options serving all 50 states.
- **Contact Management**: Forms and systems for lead capture and customer inquiries.
- **Nationwide Services**: Complete coverage across all 50 United States.

## External Dependencies
- **Google Tag Manager (GTM)**: Used for analytics and marketing tag deployment (GTM-NG5LKDC2).
- **Google Analytics 4 (GA4)**: Integrated for website analytics (G-DTDH7LVGPN).
- **Google Maps**: Embedded for displaying dealership and service area locations.
- **TIGON Golf Carts**: External links for purchase and financing options.

## Recent Updates and Achievements

### Branding Transformation to Rent To Own Golf Carts (January 2026)
- **New Brand Identity**: Rent To Own Golf Carts professional logos, favicons, and showroom imagery
- **Domain Migration**: Complete transition to renttoowngolfcarts.com
- **Business Model**: Converted from traditional sales/rentals to rent-to-own programs with equity building
- **Geographic Expansion**: Complete coverage expansion to all 50 states nationwide
- **Phone Number**: 1-844-844-6638 (unchanged)
- **Email**: info@renttoowngolfcarts.com

### Business Model Features
- Upfront option fees
- Higher monthly rent with a portion going to rent credits (down payment savings)
- Locked-in purchase prices
- Programs for people with bad credit needing time to improve
- Options for those saving for a down payment
- Flexible terms for individuals with inconsistent income

### Live Inventory Integration (February 2026)
- **Tigon DMS API Integration**: Live inventory feed from https://api.tigondms.com/wp-website (no auth required)
- **Backend Proxy**: server/dms-proxy.ts with in-memory caching (carts: 2min, stores: 1hr, cart detail: 5min, slug-map: 2min)
- **SEO-Friendly URLs**: 344 slug-based URLs in format /golfcart/{make}-{model}-{color}-{city}-{state}-{country}
- **Live Data**: 807 carts, 13 brands (Denago, Evolution, Club Car, Yamaha, EZGO, etc.), 11 stores
- **Scheduled Refresh**: Automatic cache refresh at 10 PM EST daily without external cron
- **LiveInventoryPage**: Advanced filters (brand, condition, power, location, price sort), pagination, search
- **LiveCartDetailPage**: Image gallery, full specifications, battery/engine info, rent-to-own CTAs
- **Application URL**: https://app.hci.net/appxpress/qualify/rto?n=1&d=1342
- **Image Handling**: S3_CARTS_URL for public images, COMING_SOON_IMAGE as fallback

### Technical Infrastructure
- Updated all SEO metadata with rent-to-own focus
- Updated all page content with new branding and messaging
- Maintained existing infrastructure and codebase
- Professional showroom background images for consistent branding
