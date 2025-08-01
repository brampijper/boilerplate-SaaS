# Frontend Client

Vue 3 frontend application with Vite and ES modules for fast development and optimized builds.

## Quick Start

### Prerequisites
- Node.js 20.19+ or 22.12+

### Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   Runs on `http://localhost:5173` with hot reload

## Tech Stack

- **Framework**: Vue 3 with Composition API
- **Build Tool**: Vite with ES modules
- **Development**: Hot reload and Vue DevTools

## Project Structure

```
src/
├── App.vue      # Main application component
├── main.js      # Application entry point
├── components/  # Reusable Vue components
├── views/       # Page-level components
├── composables/ # Vue composition functions
├── services/    # API calls and business logic
└── utils/       # Helper functions
```

## Architecture Principles

- **Composition API**: Vue 3 patterns for reactive logic
- **Component-Based**: Modular, reusable components
- **Service Layer**: API calls separated from UI

## Available Scripts

- `npm run dev` - Development server with hot reload
- `npm run build` - Production build
- `npm run preview` - Preview production build
