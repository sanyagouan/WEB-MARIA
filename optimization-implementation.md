# Performance Optimization Implementation Guide

## Quick Start: Immediate Wins (Can be done today)

### 1. Image Optimization Script

Create an automated image optimization pipeline:

```bash
#!/bin/bash
# optimize-images.sh

# Install required tools
npm install -g @squoosh/cli

# Create optimized directories
mkdir -p images/optimized
mkdir -p images/webp
mkdir -p images/thumbnails

# Optimize large images (JPEG quality 80, resize to max 1200px width)
for file in DESCARGA-LINKELIND/*/*.jpg; do
    filename=$(basename "$file" .jpg)
    # High quality optimized version
    squoosh-cli --mozjpeg '{"quality":80}' --resize '{"width":1200}' "$file" -d images/optimized/
    # WebP version
    squoosh-cli --webp '{"quality":80}' --resize '{"width":1200}' "$file" -d images/webp/
    # Thumbnail version
    squoosh-cli --mozjpeg '{"quality":75}' --resize '{"width":400}' "$file" -d images/thumbnails/
done
```

### 2. Extract CSS to External File

Create `css/styles.css`:
```css
/* Extract the CSS from lines 13-1200 of index.html */
/* This reduces HTML from 79KB to ~40KB immediately */
```

### 3. Extract Project Data

Create `js/projects-data.json`:
```json
{
  "merendero-lapuebla": {
    "title": "Merendero en Lapuebla",
    "location": "Lapuebla de Labarca, Álava",
    "date": "2020",
    "category": "merendero",
    "description": "...",
    "services": [...],
    "images": [...]
  }
}
```

## Complete Optimization Implementation

### Phase 1: File Structure Refactor

#### 1.1 Create Optimized HTML Structure

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MIT - Estudio de Interiorismo | María Iturbe Sánchez</title>
    
    <!-- Critical CSS inline (only above-the-fold styles) -->
    <style>
        /* Only critical styles here (~2KB) */
        :root { --primary-color: #2C3E50; }
        * { box-sizing: border-box; }
        body { font-family: 'Montserrat', sans-serif; }
        .hero { height: 100vh; }
    </style>
    
    <!-- Preload critical resources -->
    <link rel="preload" href="css/styles.min.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
    <link rel="preload" href="images/hero-image.webp" as="image">
    
    <!-- Fonts optimization -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@200;300;400;500;600;700&display=swap" media="print" onload="this.media='all'">
</head>
<body>
    <!-- Critical above-the-fold content only -->
    <header>...</header>
    <main>
        <section class="hero">...</section>
    </main>
    
    <!-- Load non-critical CSS -->
    <noscript><link rel="stylesheet" href="css/styles.min.css"></noscript>
    
    <!-- Load JavaScript at end -->
    <script defer src="js/main.min.js"></script>
</body>
</html>
```

#### 1.2 CSS Optimization Pipeline

```bash
# Build script for CSS optimization
npm install -g clean-css-cli postcss-cli autoprefixer

# Extract CSS from HTML
# Create css/styles.css with extracted styles

# Optimize CSS
cleancss -o css/styles.min.css css/styles.css

# Add autoprefixer for browser compatibility
postcss css/styles.css --use autoprefixer -o css/styles.prefixed.css
```

#### 1.3 JavaScript Modularization

```javascript
// js/main.js - Main application logic
import { ProjectModal } from './components/modal.js';
import { ImageLazyLoader } from './utils/lazy-loading.js';
import { ProjectsData } from './data/projects.js';

class App {
    constructor() {
        this.modal = new ProjectModal();
        this.lazyLoader = new ImageLazyLoader();
        this.init();
    }

    async init() {
        // Load project data asynchronously
        const projects = await this.loadProjectData();
        this.renderProjects(projects);
        this.initEventListeners();
    }

    async loadProjectData() {
        try {
            const response = await fetch('js/projects-data.json');
            return await response.json();
        } catch (error) {
            console.error('Failed to load project data:', error);
            return {};
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => new App());
```

### Phase 2: Advanced Image Optimization

#### 2.1 Responsive Images Implementation

```html
<!-- Replace static img tags with responsive picture elements -->
<picture>
    <source 
        media="(min-width: 768px)" 
        srcset="images/webp/project-large.webp 1200w,
                images/webp/project-medium.webp 800w"
        type="image/webp">
    <source 
        media="(min-width: 768px)" 
        srcset="images/optimized/project-large.jpg 1200w,
                images/optimized/project-medium.jpg 800w">
    <source 
        srcset="images/webp/project-small.webp 400w"
        type="image/webp">
    <img 
        src="images/thumbnails/project-small.jpg" 
        alt="Project description"
        loading="lazy"
        width="400"
        height="300">
</picture>
```

#### 2.2 Advanced Lazy Loading with Intersection Observer

```javascript
// js/utils/lazy-loading.js
export class ImageLazyLoader {
    constructor() {
        this.imageObserver = new IntersectionObserver(
            this.handleIntersection.bind(this),
            {
                threshold: 0.1,
                rootMargin: '50px 0px'
            }
        );
        this.init();
    }

    init() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => this.imageObserver.observe(img));
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                this.loadImage(img);
                this.imageObserver.unobserve(img);
            }
        });
    }

    loadImage(img) {
        const src = img.dataset.src;
        const srcset = img.dataset.srcset;
        
        if (srcset) img.srcset = srcset;
        if (src) img.src = src;
        
        img.classList.remove('lazy');
        img.classList.add('loaded');
    }
}
```

### Phase 3: Build System Setup

#### 3.1 Package.json Configuration

```json
{
  "name": "mit-interior-design",
  "version": "1.0.0",
  "scripts": {
    "build": "npm run build:css && npm run build:js && npm run optimize:images",
    "build:css": "cleancss -o dist/css/styles.min.css src/css/styles.css",
    "build:js": "terser src/js/main.js -o dist/js/main.min.js -c -m",
    "optimize:images": "node scripts/optimize-images.js",
    "serve": "python3 -m http.server 8000",
    "analyze": "lighthouse http://localhost:8000 --output html --output-path ./reports/lighthouse.html"
  },
  "devDependencies": {
    "@squoosh/lib": "^0.4.0",
    "clean-css-cli": "^5.6.1",
    "terser": "^5.19.2",
    "sharp": "^0.32.4"
  }
}
```

#### 3.2 Image Optimization Script

```javascript
// scripts/optimize-images.js
const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

const QUALITY_SETTINGS = {
    jpeg: { quality: 80 },
    webp: { quality: 80 },
    avif: { quality: 65 }
};

const SIZES = {
    thumbnail: 400,
    medium: 800,
    large: 1200
};

async function optimizeImage(inputPath, outputDir) {
    const filename = path.parse(inputPath).name;
    
    for (const [sizeName, width] of Object.entries(SIZES)) {
        // JPEG optimized
        await sharp(inputPath)
            .resize(width, null, { withoutEnlargement: true })
            .jpeg(QUALITY_SETTINGS.jpeg)
            .toFile(path.join(outputDir, 'jpeg', `${filename}-${sizeName}.jpg`));
        
        // WebP
        await sharp(inputPath)
            .resize(width, null, { withoutEnlargement: true })
            .webp(QUALITY_SETTINGS.webp)
            .toFile(path.join(outputDir, 'webp', `${filename}-${sizeName}.webp`));
        
        // AVIF (next-gen format)
        try {
            await sharp(inputPath)
                .resize(width, null, { withoutEnlargement: true })
                .avif(QUALITY_SETTINGS.avif)
                .toFile(path.join(outputDir, 'avif', `${filename}-${sizeName}.avif`));
        } catch (error) {
            console.warn(`AVIF conversion failed for ${filename}:`, error.message);
        }
    }
}

async function processAllImages() {
    const inputDir = 'DESCARGA-LINKELIND';
    const outputDir = 'images/optimized';
    
    // Create output directories
    await fs.mkdir(path.join(outputDir, 'jpeg'), { recursive: true });
    await fs.mkdir(path.join(outputDir, 'webp'), { recursive: true });
    await fs.mkdir(path.join(outputDir, 'avif'), { recursive: true });
    
    // Process all images
    const processDirectory = async (dir) => {
        const entries = await fs.readdir(dir, { withFileTypes: true });
        
        for (const entry of entries) {
            const fullPath = path.join(dir, entry.name);
            
            if (entry.isDirectory()) {
                await processDirectory(fullPath);
            } else if (entry.name.toLowerCase().endsWith('.jpg')) {
                console.log(`Optimizing: ${fullPath}`);
                await optimizeImage(fullPath, outputDir);
            }
        }
    };
    
    await processDirectory(inputDir);
    console.log('Image optimization complete!');
}

processAllImages().catch(console.error);
```

### Phase 4: Performance Monitoring

#### 4.1 Lighthouse CI Configuration

```yaml
# .github/workflows/performance.yml
name: Performance Audit
on: [push, pull_request]

jobs:
  performance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      - name: Install dependencies
        run: npm install
      - name: Build site
        run: npm run build
      - name: Run Lighthouse CI
        run: |
          npm install -g @lhci/cli
          lhci autorun
```

#### 4.2 Performance Budget Configuration

```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:8000/"],
      "startServerCommand": "npm run serve"
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:best-practices": ["error", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}
```

## Expected Results After Implementation

### Performance Improvements
- **HTML size**: 79KB → 5KB (94% reduction)
- **First image load**: 1.9MB → 200KB (89% reduction)
- **Total page weight**: ~35MB → ~3MB (91% reduction)
- **First Contentful Paint**: ~8s → <2s
- **Time to Interactive**: ~20s → <4s

### Core Web Vitals Improvements
- **LCP (Largest Contentful Paint)**: Poor → Good
- **FID (First Input Delay)**: Poor → Good
- **CLS (Cumulative Layout Shift)**: Maintain current good score

### SEO Benefits
- Improved Google PageSpeed Insights score
- Better mobile performance
- Reduced bounce rate
- Higher search engine rankings

## Deployment Checklist

### Pre-deployment
- [ ] Run performance audit with Lighthouse
- [ ] Test on slow 3G connection
- [ ] Verify all images load correctly
- [ ] Check responsive design on mobile
- [ ] Validate HTML and CSS

### Deployment
- [ ] Enable Gzip/Brotli compression on server
- [ ] Set proper cache headers
- [ ] Configure CDN for static assets
- [ ] Set up monitoring alerts

### Post-deployment
- [ ] Monitor Core Web Vitals
- [ ] Track user experience metrics
- [ ] Set up regular performance audits
- [ ] Monitor error rates and image loading

This implementation guide provides a systematic approach to optimizing the website's performance with measurable improvements and long-term monitoring strategies.