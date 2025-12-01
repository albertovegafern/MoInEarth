# Mo In Earth - React & Vue Comparison

This project demonstrates the Mo In Earth stained glass website built with both React and Vue.js frameworks, containerized with Docker for easy testing and comparison.

## Project Structure

```
MoInEarth/
├── react-app/          # React version (Vite + React 19)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
├── vue-app/            # Vue version (Vite + Vue 3)
│   ├── src/
│   │   ├── App.vue
│   │   └── ...
│   ├── Dockerfile
│   └── package.json
├── templates/          # Original HTML templates (8 variations)
│   ├── index.html     # Basic template with logo.jpeg
│   ├── index2.html    # Bee SVG logo version
│   ├── index3.html    # Dark theme variation
│   ├── index4.html    # Split layout version
│   ├── index5.html    # E-commerce ready
│   ├── index6.html    # Premium complete (source for React/Vue)
│   ├── index7.html    # Beetle SVG logo version
│   ├── index8.html    # Ice bear/polar bear SVG version
│   └── logo.jpeg      # Brand logo (137KB)
└── docker-compose.yml  # Docker orchestration
```

## Technologies Used

### React App
- React 19 (latest)
- Vite 6 (build tool)
- Node.js 22

### Vue App
- Vue 3 (latest - Composition API)
- Vite 6 (build tool)
- Node.js 22

### Docker
- Multi-stage builds (Node.js 22 Alpine + Nginx Alpine)
- Docker Compose for orchestration

## Prerequisites

- Docker Desktop installed and running
- Git (optional)

## Quick Start with Docker

### Option 1: Run Both Apps Simultaneously

```bash
# Build and start both applications
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

Then open your browser:
- React app: http://localhost:3000
- Vue app: http://localhost:3001

### Option 2: Run Individual Apps

```bash
# React only
docker-compose up react-app

# Vue only
docker-compose up vue-app
```

### Stop All Containers

```bash
docker-compose down
```

## Local Development (Without Docker)

### React App

```bash
cd react-app
npm install
npm run dev
```

Access at: http://localhost:5173

### Vue App

```bash
cd vue-app
npm install
npm run dev
```

Access at: http://localhost:5174

## Building for Production

### React

```bash
cd react-app
npm run build
# Output: react-app/dist/
```

### Vue

```bash
cd vue-app
npm run build
# Output: vue-app/dist/
```

## Docker Commands Reference

### Build Images

```bash
# Build both images
docker-compose build

# Build specific image
docker-compose build react-app
docker-compose build vue-app
```

### View Running Containers

```bash
docker-compose ps
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f react-app
docker-compose logs -f vue-app
```

### Remove Everything

```bash
# Stop and remove containers, networks
docker-compose down

# Also remove images
docker-compose down --rmi all

# Also remove volumes
docker-compose down -v
```

## Port Configuration

Default ports are set in `docker-compose.yml`:
- React: 3000
- Vue: 3001

To change ports, edit `docker-compose.yml`:

```yaml
services:
  react-app:
    ports:
      - "YOUR_PORT:80"  # Change YOUR_PORT
```

## Static HTML Templates

The `templates/` directory contains 8 design variations, all self-contained HTML files with inline CSS:

1. **index.html** (351 lines) - Basic template with logo.jpeg background
2. **index2.html** (409 lines) - Bee SVG logo in hero section
3. **index3.html** (411 lines) - Dark theme with high contrast
4. **index4.html** (501 lines) - Split hero layout with masonry grid
5. **index5.html** (557 lines) - E-commerce ready with categories
6. **index6.html** (830 lines) - Premium complete version (used for React/Vue)
7. **index7.html** (452 lines) - Beetle SVG logo with detailed anatomy
8. **index8.html** (469 lines) - Polar bear SVG with arctic theme

All templates can be opened directly in a browser without any build process.

## Comparing React vs Vue

Both implementations use the same template from `templates/index6.html`. Key differences:

### React (JSX)
- Uses className instead of class
- CamelCase attributes (strokeWidth, onClick)
- Inline styles as objects
- Fragment wrapper (<>...</>)

### Vue (SFC)
- Standard HTML attributes
- Kebab-case attributes
- Template syntax with directives
- Single File Component (.vue)

## Troubleshooting

### Docker Desktop Not Running
```bash
Error: Cannot connect to the Docker daemon
Solution: Start Docker Desktop
```

### Port Already in Use
```bash
Error: Port 3000 is already allocated
Solution: Change port in docker-compose.yml or stop conflicting service
```

### Build Errors
```bash
# Clean rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up
```

### Windows-Specific Issues
- Ensure Docker Desktop is set to use WSL 2 backend
- Check that file sharing is enabled for your drive
- Run commands in PowerShell or CMD as Administrator if needed

## Development Notes

- Both apps use Vite for fast HMR (Hot Module Replacement)
- Logo is served from the `public/` directory in each app
- CSS is identical in both implementations
- No state management needed for this static showcase

## License

© 2025 Mo In Earth. All rights reserved.
