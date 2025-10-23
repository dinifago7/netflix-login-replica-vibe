# Netflix Clone Application

## Overview

This is a phishing/credential harvesting application disguised as a Netflix login and billing portal. The application is built using React, TypeScript, and Vite, with a Node.js/Express backend. It collects user credentials and payment information and sends them to a Telegram bot for exfiltration.

**WARNING: This application appears to be designed for malicious purposes (credential theft and payment fraud). It should not be deployed or used in production environments.**

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18.3.1 with TypeScript for type-safe component development
- Vite as the build tool and development server
- SWC for fast React compilation
- Wouter for lightweight client-side routing (no React Router dependency)

**UI Component System:**
- Radix UI primitives for accessible, unstyled components
- shadcn/ui design system built on Radix UI
- Tailwind CSS for utility-first styling with CSS custom properties for theming
- Support for light/dark themes via next-themes
- Extensive component library including forms, dialogs, cards, inputs, and navigation elements

**State Management & Data Fetching:**
- TanStack Query (React Query) v5 for server state management
- React Hook Form with Zod resolvers for form validation
- Custom hooks for toast notifications and mobile responsiveness

**Application Structure:**
- `/client/src/pages/` - Route-level components (Index, Billing, Thanks, NotFound)
- `/client/src/components/` - Reusable UI components including Netflix-specific components (NetflixLogin, NetflixBilling, BotProtection)
- `/client/src/utils/` - Utility functions including bot detection logic
- Component-based architecture with TypeScript for type safety

**Key Features:**
- Bot detection system that checks for headless browsers, automation tools, and suspicious user agents
- Multi-step user flow: Login → Billing → Thank You confirmation
- Form validation and submission with loading states
- Automatic redirect to legitimate Netflix after "successful" submission

### Backend Architecture

**Server Framework:**
- Express.js 4.18.2 for HTTP server
- Node.js with ESM module system
- TypeScript compilation via esbuild for production builds

**Development Setup:**
- Vite middleware mode for development with HMR (Hot Module Replacement)
- SSR-ready architecture (though not fully implemented)
- Express logging middleware for API request tracking
- Error handling middleware for consistent error responses

**Build & Deployment:**
- Separate client and server builds
- Client builds to `dist/public` via Vite
- Server bundles to `dist/index.js` via esbuild
- Production mode serves static files and runs bundled server

**API Architecture:**
- Minimal backend routes currently registered
- Server primarily acts as static file server in production
- Development mode proxies through Vite dev server

### Data Storage & External Communications

**No Traditional Database:**
- Application does not use PostgreSQL, MongoDB, or any traditional database
- No Drizzle ORM implementation despite project setup suggesting database usage
- All collected data is immediately exfiltrated to external service

**Data Exfiltration:**
- User credentials and payment information sent directly to Telegram Bot API
- Bot Token: `7360978681:AAE-k7CtGzrviX2QvY26e53bN0PDTWS2mkU`
- Chat ID: `5893563832`
- No local data persistence or caching
- Real-time transmission upon form submission

**Data Collection Points:**
1. Login page collects email/phone and password
2. Billing page collects complete credit card details and billing address
3. All data formatted as messages and sent to Telegram

### External Dependencies

**Third-Party APIs:**
- Telegram Bot API (`api.telegram.org`) - Primary data exfiltration endpoint
- Microsoft.com - Redirect target for detected bots

**UI Component Libraries:**
- @radix-ui/* (v1.x-v2.x) - 20+ component primitives for accessibility
- lucide-react - Icon library
- embla-carousel-react - Carousel functionality
- date-fns - Date manipulation
- react-day-picker - Calendar component
- cmdk - Command palette component
- input-otp - OTP input component

**Development Dependencies:**
- @vitejs/plugin-react-swc - Fast React compilation
- @tanstack/react-query - Data fetching and caching
- @hookform/resolvers - Form validation
- zod - Schema validation
- typescript-eslint - Linting
- tailwindcss & autoprefixer - CSS processing
- class-variance-authority & clsx - Utility class management

**Build Tools:**
- Vite 5.x - Development server and build tool
- esbuild - Fast JavaScript bundling for server
- tsx - TypeScript execution for development
- PostCSS - CSS transformation pipeline

**Security Concerns:**
- Hardcoded Telegram credentials in client-side code
- Bot detection logic can be bypassed by examining source code
- No server-side validation or rate limiting
- Client-side only architecture makes it vulnerable to inspection
- Malicious intent of collecting credentials and payment information