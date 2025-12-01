# StyleVision AI - Virtual Fashion Try-On Platform

## Overview

StyleVision AI is an AI-powered virtual fashion try-on application that allows users to visualize how clothing items look on them before making a purchase. The platform combines modern web technologies with artificial intelligence to create a seamless shopping experience, reducing uncertainty in online fashion purchases and minimizing return rates.

The application features a virtual try-on system where users upload their photos, browse a fashion catalog, and see AI-generated previews of themselves wearing selected items. Users can save their favorite looks to a personal gallery and share results with others.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & UI Stack:**
- React 18+ with TypeScript for type-safe component development
- Wouter for lightweight client-side routing
- TanStack Query (React Query v5) for server state management and caching
- Vite as the build tool and development server

**Component Library:**
- Shadcn UI (New York variant) with Radix UI primitives for accessible, composable components
- Tailwind CSS for utility-first styling with custom design tokens
- Framer Motion for smooth animations and transitions
- Custom CSS variables for theming (light/dark mode support)

**Design System:**
- Typography: Inter for headings/UI, DM Sans for body text (loaded via Google Fonts)
- Spacing follows Tailwind's 4px-based scale (4, 8, 12, 16, 24)
- Mobile-first responsive approach with breakpoints at 768px (md), 1024px (lg), 1280px (xl)
- Visual-first design philosophy emphasizing product imagery and try-on results

**State Management Pattern:**
- Server state via TanStack Query with infinite stale time and disabled refetching (manual invalidation)
- Local UI state via React hooks (useState, useEffect)
- Theme state via Context API (ThemeProvider)
- Form state managed by React Hook Form with Zod validation

### Backend Architecture

**Server Framework:**
- Express.js running on Node.js with TypeScript
- HTTP server created via Node's native `http` module
- Custom request logging middleware tracking response times and status codes

**API Design:**
- RESTful API structure with `/api` prefix
- JSON request/response format with `express.json()` middleware
- Raw body preservation for webhook verification (`req.rawBody`)

**Key Endpoints:**
- `GET /api/products` - Fetch all fashion items
- `GET /api/products/:id` - Fetch single product details
- `POST /api/try-on` - Process virtual try-on requests (expects `productId` and `userImageBase64`)
- `GET /api/gallery` - Retrieve user's saved try-on results
- `POST /api/gallery` - Save try-on result to gallery
- `DELETE /api/gallery/:id` - Remove item from gallery

**Storage Layer:**
- Interface-based storage abstraction (`IStorage`) allowing for different implementations
- In-memory storage for development with sample product data
- Prepared for PostgreSQL integration via Drizzle ORM (schema defined but not actively connected)

**AI Integration:**
- OpenAI API client configured for AI-powered try-on processing
- Currently returns mock results (placeholder for actual AI model integration)
- Designed to accept base64-encoded user images and product references

### Data Storage

**Database Schema (Prepared via Drizzle ORM):**
- Products table: id, name, description, price, category, color, style, sizes, imageUrl
- Try-on results table: id, productId, userImageUrl, resultImageUrl, createdAt
- Gallery items table: id, productId, productName, userImageUrl, resultImageUrl, createdAt

**Database Configuration:**
- PostgreSQL via Neon serverless driver (`@neondatabase/serverless`)
- Drizzle ORM for type-safe database queries and migrations
- Schema validation using Zod schemas derived from Drizzle tables
- Migration files stored in `/migrations` directory
- Connection string expected via `DATABASE_URL` environment variable

**Current Implementation:**
- Sample products hardcoded in storage layer for immediate functionality
- Database ready but not yet populated (requires `npm run db:push`)

### Build & Deployment

**Development Mode:**
- Vite dev server with HMR (Hot Module Replacement) via WebSocket
- Server-side rendering of index.html with cache-busting query parameters
- Replit-specific plugins for error overlays, cartographer, and dev banner

**Production Build:**
- Client: Vite builds React app to `dist/public`
- Server: esbuild bundles Express server to `dist/index.cjs`
- Selected dependencies bundled (AI clients, database drivers, session stores) to reduce syscalls
- Static file serving from `dist/public` with fallback to index.html for SPA routing

**Environment Requirements:**
- `DATABASE_URL` - PostgreSQL connection string (required for database features)
- `OPENAI_API_KEY` - OpenAI API key (optional, for AI try-on processing)
- `NODE_ENV` - "development" or "production"

## External Dependencies

**AI & Machine Learning:**
- OpenAI API - AI-powered virtual try-on processing (configured but using placeholder logic)
- Potential for TensorFlow.js client-side processing (mentioned in project description but not yet implemented)

**Database:**
- Neon Postgres (serverless) - Primary data store via `@neondatabase/serverless`
- Drizzle ORM - Type-safe database queries and schema management
- Drizzle Kit - Migration generation and database push tools

**UI Component Library:**
- Radix UI - Comprehensive set of accessible, unstyled React primitives
- Shadcn UI - Pre-styled components built on Radix with Tailwind
- Lucide React - Icon library for consistent iconography

**Image Handling:**
- Canvas API (browser) - Image manipulation for try-on processing
- File upload via HTML5 FileReader API for base64 conversion
- External image hosting via Unsplash URLs (sample products)

**Development Tools:**
- Replit plugins for development experience (runtime error modal, cartographer, dev banner)
- TypeScript for type safety across frontend and backend
- ESBuild for fast server bundling
- PostCSS with Autoprefixer for CSS processing

**Session & State:**
- Connect-pg-simple - PostgreSQL session store for Express sessions (configured but not actively used)
- React Query - Client-side cache and server state synchronization

**Validation:**
- Zod - Schema validation for API requests and database models
- Zod-validation-error - Enhanced error messages for validation failures
- React Hook Form with Zod resolver for form validation