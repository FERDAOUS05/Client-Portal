# EnergyCheck Portal

### Technology Stack

- **Framework**: Angular 19 with TypeScript (strict mode)
- **Styling**: TailwindCSS v4 + DaisyUI component library
- **API Integration**: OpenAPI Generator for TypeScript Angular
- **Server-Side Rendering**: Angular Universal SSR
- **Containerization**: Docker & Docker Compose
- **Package Manager**: npm

## 📋 Prerequisites

Windows machine:

- **Node.js**: v20.x or higher ([Download](https://nodejs.org/))
- **npm**: v10.x or higher (comes with Node.js)
- **Angular CLI**: v19.x (optional, npm scripts work without it)
- **Docker Desktop for Windows**: Latest version ([Download](https://www.docker.com/products/docker-desktop/))
- **Git**: For version control ([Download](https://git-scm.com/))

## 🛠️ Local Development Setup

### 1. Navigate to the Project Directory

```powershell
cd c:\Users\User\imendi\frontend
```

### 2. Install Dependencies

```powershell
npm install
```

This will install all required packages including Angular, TailwindCSS, DaisyUI, and development tools.

### 3. Start the Development Server

```powershell
npm start
```

Or alternatively:

```powershell
npx ng serve
```

The application will be available at:
- **URL**: http://localhost:4200
- **Auto-reload**: The app automatically reloads when you make changes to source files

### 4. Build for Production

```powershell
npm run build
```

The production build will be output to the `dist/` directory.

## 🐳 Docker Setup for Windows

### Development Mode (with Live Reload)

#### Option 1: Using Docker Compose (Recommended)

```powershell
# Start the development container
docker-compose up

# Stop the container
docker-compose down
```

The application will be available at http://localhost:4200 with live reload enabled.

#### Option 2: Using Docker CLI

```powershell
# Build the development image
docker build -f Dockerfile.dev -t energycheck-dev .

# Run the development container
docker run -p 4200:4200 -v ${PWD}:/app -v /app/node_modules energycheck-dev
```

### Production Mode

```powershell
# Build the production image
docker build -t energycheck-prod .

# Run the production container
docker run -p 80:80 energycheck-prod
```

The production application will be available at http://localhost

### Docker Commands Reference

| Command | Description |
|---------|-------------|
| `docker-compose up` | Start development environment |
| `docker-compose up -d` | Start in detached mode (background) |
| `docker-compose down` | Stop and remove containers |
| `docker-compose logs -f` | View logs |
| `docker ps` | List running containers |
| `docker images` | List Docker images |

## 🔧 OpenAPI Client Generation

This project includes OpenAPI Generator to automatically create TypeScript Angular clients from your API specification.

### 1. Update the OpenAPI Specification

Edit the `openapi.yaml` file with your actual API endpoints and schemas.

### 2. Generate the API Client

```powershell
npm run generate:api
```

This command will:
- Read the `openapi.yaml` specification
- Generate TypeScript Angular services
- Output to `src/app/api/` directory
- Create services with dependency injection ready

### 3. Use the Generated Client

```typescript
import { DefaultService } from './api';

constructor(private apiService: DefaultService) {}

ngOnInit() {
  this.apiService.getEnergyReports().subscribe(reports => {
    console.log(reports);
  });
}
```

## 📁 Project Structure

```
energycheck.imendi.dev/
├── src/
│   ├── app/
│   │   ├── api/                 # Generated API clients (after npm run generate:api)
│   │   ├── app.component.ts     # Root component
│   │   ├── app.component.html   # Root template
│   │   ├── app.config.ts        # Application configuration
│   │   └── app.routes.ts        # Routing configuration
│   ├── styles.css               # Global styles (includes Tailwind)
│   ├── index.html               # Main HTML file
│   └── main.ts                  # Application entry point
├── public/                      # Static assets
├── angular.json                 # Angular workspace configuration
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # TailwindCSS configuration
├── openapi.yaml                 # OpenAPI API specification
├── openapitools.json            # OpenAPI Generator configuration
├── Dockerfile                   # Production Docker image
├── Dockerfile.dev               # Development Docker image
├── docker-compose.yml           # Docker Compose configuration
└── README.md                    # This file
```

## 📜 Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Start** | `npm start` | Start development server at http://localhost:4200 |
| **Build** | `npm run build` | Build production bundle to `dist/` |
| **Test** | `npm test` | Run unit tests with Karma |
| **Watch** | `npm run watch` | Build and watch for changes |
| **Generate API** | `npm run generate:api` | Generate API client from OpenAPI spec |
| **Serve SSR** | `npm run serve:ssr:energycheck.imendi.dev` | Serve server-side rendered app |

## 🎨 Styling with DaisyUI

This project uses DaisyUI, a component library built on top of TailwindCSS. You can use DaisyUI's pre-built components in your templates:

```html
<!-- Button example -->
<button class="btn btn-primary">Click me</button>

<!-- Card example -->
<div class="card w-96 bg-base-100 shadow-xl">
  <div class="card-body">
    <h2 class="card-title">Energy Report</h2>
    <p>Consumption details...</p>
    <div class="card-actions justify-end">
      <button class="btn btn-primary">View Details</button>
    </div>
  </div>
</div>
```

### Available Themes

DaisyUI comes with multiple themes. Current configuration includes:
- `light` - Default light theme
- `dark` - Dark theme
- `cupcake` - Pastel colors

You can change themes by adding the `data-theme` attribute to your HTML:

```html
<html data-theme="dark">
```

### Customizing the Theme

Edit `tailwind.config.js` to customize colors, add more themes, or modify the DaisyUI configuration:

```javascript
daisyui: {
  themes: ["light", "dark", "cupcake", "synthwave"],
}
```
