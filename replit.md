# ARCHPLOT - AI-Powered Writing Platform

## Overview

ARCHPLOT is a landing page application that combines therapeutic expressive writing with screenplay structure. The platform positions itself as an AI-powered writing partner that helps users transform personal experiences into creative screenplays while supporting emotional healing and creative confidence.

The application is built as a modern single-page website showcasing the product's features, benefits, pricing, testimonials, and user journey through a carefully designed marketing funnel.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (currently single-page with 404 handler)

**UI Component System**
- **shadcn/ui** component library based on Radix UI primitives for accessible, customizable components
- **Tailwind CSS** for utility-first styling with custom design tokens
- Design system follows the "New York" style variant from shadcn/ui
- Custom color palette inspired by Rosebud.app design (soft off-white backgrounds, teal/purple accents)

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Local component state using React hooks

**Component Architecture**
- Modular section-based components (HeroSection, PainPointsSection, SolutionGrid, etc.)
- Each major landing page section is isolated in its own component
- Example components provided for development/testing in `/components/examples/`
- Reusable UI primitives from shadcn/ui in `/components/ui/`

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript running on Node.js
- Development mode uses Vite middleware for HMR integration
- Production mode serves static build artifacts

**API Structure**
- Currently minimal backend with placeholder routes in `server/routes.ts`
- Storage interface pattern prepared for future CRUD operations
- In-memory storage implementation (`MemStorage`) as default, ready for database integration

**Development vs Production**
- Development: Vite dev server integrated with Express for live reloading
- Production: Express serves pre-built static assets from `dist/public`
- Environment-aware logging and error handling

### Data Storage Design

**Database Preparation**
- **Drizzle ORM** configured for PostgreSQL (via `@neondatabase/serverless`)
- Schema defines basic user table structure (id, username, password)
- Migrations directory prepared for schema versioning
- Storage interface abstraction allows switching between in-memory and database implementations

**Current Implementation**
- In-memory storage (`MemStorage` class) for initial development
- User entity with basic authentication fields defined
- UUID-based primary keys
- Zod schema validation integrated with Drizzle

### Project Structure

```
client/
  src/
    components/     # React components
      ui/          # shadcn/ui primitives
      examples/    # Component examples
    pages/         # Route pages
    hooks/         # Custom React hooks
    lib/           # Utilities and query client
server/            # Express backend
shared/            # Shared types and schemas
attached_assets/   # Static images and design assets
```

### Design System

**Typography**
- Primary fonts: Inter, Manrope (Google Fonts)
- Fallback system fonts for performance
- Clear typographic hierarchy with consistent sizing

**Color Tokens**
- CSS custom properties for theme values
- HSL color space for easier manipulation
- Light mode primary theme (neutral base color)
- Semantic color naming (background, foreground, primary, accent, etc.)
- Special accent colors for CTAs (purple: #B8A8D4, teal: #7BA89A)

**Spacing & Layout**
- Centered max-width container (max-w-7xl)
- Generous vertical spacing (py-16 to py-24) between sections
- Responsive grid layouts (3-column desktop, 2-column tablet, 1-column mobile)

**Interactive Elements**
- Hover and active state elevation effects
- Shadow system (shadow-xs, shadow-sm, etc.)
- Button variants: default, outline, secondary, ghost, destructive
- Consistent border radius tokens

### Build & Deployment

**Scripts**
- `dev`: Development mode with TypeScript execution via tsx
- `build`: Production build (Vite + esbuild for server bundling)
- `start`: Production server execution
- `db:push`: Drizzle schema push to database

**Asset Handling**
- Static assets in `attached_assets/` directory
- Generated images for testimonials, logos, mockups
- Vite aliases for clean imports (@, @shared, @assets)

## External Dependencies

### UI & Styling
- **@radix-ui/*** - Headless UI component primitives for accessibility
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Type-safe variant styling
- **lucide-react** - Icon library

### State & Data
- **@tanstack/react-query** - Server state management
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Form validation resolvers
- **zod** - Schema validation

### Database & ORM
- **drizzle-orm** - TypeScript ORM
- **drizzle-zod** - Zod integration for Drizzle
- **@neondatabase/serverless** - Serverless Postgres driver (Neon)
- **drizzle-kit** - Migration toolkit

### Server
- **express** - Web server framework
- **connect-pg-simple** - PostgreSQL session store (prepared for future auth)

### Development
- **vite** - Build tool and dev server
- **@vitejs/plugin-react** - React plugin for Vite
- **typescript** - Type checking
- **tsx** - TypeScript execution
- **esbuild** - Fast bundler for production server code

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Code navigation
- **@replit/vite-plugin-dev-banner** - Development banner

### Notable Design Decisions

**Why Wouter over React Router**: Lightweight routing library chosen for simplicity in a landing page application where complex routing isn't required.

**Why In-Memory Storage Initially**: Provides quick development iteration without database setup, with clear migration path to PostgreSQL via Drizzle ORM.

**Why shadcn/ui**: Provides accessible component primitives while maintaining full control over styling and behavior, avoiding locked-in component library dependencies.

**Why Neon Database**: Serverless PostgreSQL optimized for Replit deployment, with automatic scaling and connection pooling.