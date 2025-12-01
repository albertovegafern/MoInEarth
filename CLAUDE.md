# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Mo In Earth is a stained glass artisan business website project with multiple implementations:
1. **Original static HTML templates** - Design prototypes in the `templates/` directory
2. **React application** - Modern SPA built with React 19 and Vite
3. **Vue application** - Alternative SPA implementation using Vue 3 and Vite
4. **Docker containerization** - Multi-service setup for both applications

## Repository Structure

```
MoInEarth/
├── docker-compose.yml         # Multi-service orchestration
├── react-app/                 # React + Vite application
│   ├── Dockerfile             # Multi-stage build (Node 22 + Nginx)
│   ├── package.json           # React 19, Vite 7, ESLint
│   ├── vite.config.js         # Vite configuration
│   ├── src/                   # React source code
│   └── public/                # Static assets
├── vue-app/                   # Vue + Vite application
│   ├── Dockerfile             # Multi-stage build (Node 22 + Nginx)
│   ├── package.json           # Vue 3, Vite 7
│   ├── vite.config.js         # Vite configuration
│   ├── src/                   # Vue source code
│   └── public/                # Static assets
└── templates/                 # Original static HTML prototypes
    ├── index.html             # Initial template version (logo.jpeg background)
    ├── index2.html            # Bee logo SVG version (409 lines)
    ├── index3.html            # Dark theme variation (411 lines)
    ├── index4.html            # Split layout + masonry grid (501 lines)
    ├── index5.html            # E-commerce ready version (557 lines)
    ├── index6.html            # Premium complete version (830 lines)
    ├── index7.html            # Beetle SVG logo version (452 lines)
    ├── index8.html            # Ice bear/polar bear SVG version (469 lines)
    └── logo.jpeg              # Company logo (137KB)
```

## Architecture

### React Application (`react-app/`)
- **Framework**: React 19.2.0 with React DOM
- **Build Tool**: Vite 7.2.4
- **Linting**: ESLint 9 with React Hooks and React Refresh plugins
- **Development**: `npm run dev` (Vite dev server)
- **Production**: Multi-stage Docker build → Nginx serving static files
- **Port**: 3000 (mapped to container port 80)

### Vue Application (`vue-app/`)
- **Framework**: Vue 3.5.24
- **Build Tool**: Vite 7.2.4
- **Development**: `npm run dev` (Vite dev server)
- **Production**: Multi-stage Docker build → Nginx serving static files
- **Port**: 3001 (mapped to container port 80)

### Static Templates (`templates/`)
- **Design Pattern**: Self-contained HTML files with inline CSS
- **No build process**: Open directly in browser
- **Responsive design**: Mobile-first approach with media queries for tablet/desktop

### File Versioning
The repository uses numbered index files (index.html, index2.html, etc.) to track design iterations rather than version control branches. Each version represents experimental variations:

**Template Evolution:**
- `index.html` (351 lines): Basic template with logo.jpeg background at 0.25 opacity
- `index2.html` (409 lines): Bee logo as SVG in hero section with gold/teal colors
- `index3.html` (411 lines): Dark theme variation with high contrast (#1a1a1a background)
- `index4.html` (501 lines): Split hero layout + masonry product grid + info band
- `index5.html` (557 lines): E-commerce ready with category cards, product badges, features section
- `index6.html` (830 lines): Premium complete version with sticky header, newsletter, comprehensive footer
- `index7.html` (452 lines): Beetle SVG logo with anatomical details (legs, antennae, wing covers)
- `index8.html` (469 lines): Ice bear/polar bear SVG with cool blue gradient background

**Nature-Inspired SVG Logos:**
All insect/animal SVG logos use the brand color palette and are designed to work as actual stained glass pieces

### Design System
**Color Palette:**
- Primary brand: `#2c5f6f` (teal/blue-green)
- Background: `#f8f6f3` (warm off-white)
- Text: `#333` (dark gray)
- Accent: `#b8956a` (gold/tan - used in SVG bee logo)

**Typography:**
- System fonts: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif`
- Emphasis on letter-spacing and light font-weights (300)

**Layout Components:**
1. Announcement bar (fixed top)
2. Header with centered logo and flanking icons
3. Center navigation bar
4. Hero section (500px height) with background image/logo
5. Product grid (responsive, auto-fit columns, min 280px)
6. Footer with links

## Working with This Codebase

### Docker Setup (Recommended for Production Testing)

**Prerequisites:**
- Docker Desktop must be installed and running
- Windows: Ensure `//./pipe/dockerDesktopLinuxEngine` is accessible

**Running Both Applications:**
```bash
docker-compose up
```

This will:
- Build both React and Vue applications using multi-stage Docker builds
- Serve React app on http://localhost:3000
- Serve Vue app on http://localhost:3001
- Use Nginx for static file serving in production mode

**Individual Services:**
```bash
docker-compose up react-app    # React only
docker-compose up vue-app      # Vue only
```

**Rebuild After Code Changes:**
```bash
docker-compose up --build
```

### Local Development (Without Docker)

**React Application:**
```bash
cd react-app
npm install          # First time only
npm run dev          # Development server
npm run build        # Production build
npm run lint         # Run ESLint
```

**Vue Application:**
```bash
cd vue-app
npm install          # First time only
npm run dev          # Development server
npm run build        # Production build
```

### Static Templates Development

**Viewing Static Files:**
Open any HTML file in `templates/` directly in a browser - no server required.

**Making Design Changes to Templates:**
1. Choose which version to modify based on your needs:
   - `index6.html`: Most feature-complete (sticky header, newsletter, 830 lines)
   - `index7.html` or `index8.html`: Nature-themed SVG variations
   - Earlier versions for simpler starting points
2. Edit the inline CSS within `<style>` tags
3. Test changes by opening the HTML file in a browser
4. Consider creating a new numbered version (index9.html+) for experimental changes

**Key CSS Classes in Templates:**
- `.announcement-bar` - Top banner styling
- `.hero` - Main banner section
- `.hero::before` - Background logo/image overlay
- `.product-card` - Individual product styling
- `.products-grid` - Grid layout configuration

**Logo Integration (Templates):**
The hero section uses `logo.jpeg` with CSS pseudo-element:
```css
.hero::before {
    background-image: url('logo.jpeg');
    opacity: 0.25;
}
```

**Responsive Breakpoint (Templates):**
Single breakpoint at 768px for mobile/tablet layouts.

## Reference Files

- `model.html`: Contains the full Shopify theme implementation from the production site (moinearth.com). Reference this for:
  - Shopify Liquid template syntax
  - Full e-commerce functionality structure
  - Production JavaScript integrations
  - Payment and checkout flows

## Docker Implementation Details

### Dockerfile Structure (Both Apps)
Both React and Vue apps use identical multi-stage Docker builds:

**Stage 1 - Build:**
- Base image: `node:22-alpine`
- Installs dependencies with `npm ci`
- Builds production bundle with `npm run build`
- Output: `dist/` directory with optimized static files

**Stage 2 - Production:**
- Base image: `nginx:alpine`
- Copies built files from Stage 1 to `/usr/share/nginx/html`
- Exposes port 80
- Runs Nginx in foreground mode

### Docker Compose Network
Both services share a bridge network (`moinearth-network`) for potential inter-service communication.

### Container Configuration
- **React**: Container name `moinearth-react`, restart policy `unless-stopped`
- **Vue**: Container name `moinearth-vue`, restart policy `unless-stopped`

## Notes

- **Production site**: Runs on Shopify (moinearth.com)
- **Static templates**: Prototype/design iterations in `templates/` directory
- **Modern apps**: React and Vue implementations with full build pipelines
- **Currency**: EUR (€)
- **Node version**: 22 (LTS) for Docker builds
- **Package managers**: npm (both apps use package-lock.json)
