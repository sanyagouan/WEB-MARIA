# 💻 EJEMPLOS PRÁCTICOS DE IMPLEMENTACIÓN
## WEB-MARIA - Código y Configuraciones

---

## 🚀 FASE 1: OPTIMIZACIÓN RÁPIDA (ACTUAL SITIO)

### 1. Optimización de Imágenes con Script Automático

```bash
#!/bin/bash
# optimize-images.sh - Optimizar todas las imágenes del proyecto

# Instalar herramientas necesarias
npm install -g sharp-cli

# Crear directorio para imágenes optimizadas
mkdir -p images/optimized

# Optimizar imágenes JPG/PNG a WebP (90% de calidad)
for img in DESCARGA-LINKELIND/**/*.{jpg,jpeg,png,JPG,JPEG,PNG}; do
  if [ -f "$img" ]; then
    filename=$(basename "$img")
    filename_noext="${filename%.*}"

    # Convertir a WebP con calidad 85
    sharp -i "$img" -o "images/optimized/${filename_noext}.webp" -f webp -q 85

    # También crear versión responsive (1200px, 800px, 400px)
    sharp -i "$img" -o "images/optimized/${filename_noext}-1200.webp" resize 1200 -f webp -q 85
    sharp -i "$img" -o "images/optimized/${filename_noext}-800.webp" resize 800 -f webp -q 85
    sharp -i "$img" -o "images/optimized/${filename_noext}-400.webp" resize 400 -f webp -q 85

    echo "✅ Optimizado: $filename"
  fi
done

echo "🎉 Optimización completa!"
```

### 2. Lazy Loading Mejorado con Intersection Observer

```javascript
// Agregar al final del JavaScript actual
class LazyImageLoader {
  constructor() {
    this.images = document.querySelectorAll('img[data-src]');
    this.options = {
      root: null,
      rootMargin: '50px',
      threshold: 0.01
    };
    this.observer = new IntersectionObserver(this.handleIntersection.bind(this), this.options);
    this.init();
  }

  init() {
    this.images.forEach(img => {
      this.observer.observe(img);
    });
  }

  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        this.loadImage(img);
        this.observer.unobserve(img);
      }
    });
  }

  loadImage(img) {
    // Cargar WebP con fallback a formato original
    const webpSrc = img.dataset.src.replace(/\.(jpg|jpeg|png)$/i, '.webp');

    // Detectar soporte WebP
    const supportsWebP = document.createElement('canvas')
      .toDataURL('image/webp')
      .indexOf('data:image/webp') === 0;

    const srcToLoad = supportsWebP ? webpSrc : img.dataset.src;

    // Cargar imagen con transición suave
    const tempImg = new Image();
    tempImg.onload = () => {
      img.src = srcToLoad;
      img.classList.add('loaded');
    };
    tempImg.src = srcToLoad;

    // Cargar srcset responsive si existe
    if (img.dataset.srcset) {
      img.srcset = img.dataset.srcset;
    }
  }
}

// Inicializar cuando DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  new LazyImageLoader();
});
```

```css
/* CSS para transiciones suaves */
img[data-src] {
  opacity: 0;
  transition: opacity 0.3s ease-in-out;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

img.loaded {
  opacity: 1;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### 3. Minificación y Extracción de CSS

```bash
# package.json
{
  "name": "web-maria",
  "version": "1.0.0",
  "scripts": {
    "minify:css": "cleancss -o dist/styles.min.css src/styles.css",
    "minify:js": "terser src/script.js -o dist/script.min.js -c -m",
    "build": "npm run minify:css && npm run minify:js"
  },
  "devDependencies": {
    "clean-css-cli": "^5.6.2",
    "terser": "^5.26.0"
  }
}
```

---

## 🤖 FASE 2: IMPLEMENTACIÓN CHATBOT TIDIO

### Configuración Básica

```html
<!-- Agregar antes de </body> en index.html -->
<script>
  // Configuración de Tidio
  document.tidioIdentify = {
    distinct_id: "USER_ID", // opcional
    email: "user@example.com", // se captura automáticamente
    name: "Nombre Usuario",
  };
</script>
<script src="//code.tidio.co/tu-codigo-aqui.js" async></script>

<script>
  // Personalización adicional
  window.tidioChatApi = {
    // Trigger automático después de 30 segundos
    on: {
      ready: function() {
        setTimeout(() => {
          tidioChatApi.open();
          tidioChatApi.messageFromVisitor("¡Hola! 👋");
        }, 30000);
      }
    }
  };

  // Eventos personalizados
  document.querySelectorAll('[data-tidio-trigger]').forEach(btn => {
    btn.addEventListener('click', () => {
      tidioChatApi.open();
      const message = btn.dataset.tidioMessage;
      if (message) {
        tidioChatApi.messageFromVisitor(message);
      }
    });
  });
</script>
```

### Botones de Trigger Personalizados

```html
<!-- Ejemplos de botones que abren el chat con mensajes pre-escritos -->
<button
  data-tidio-trigger
  data-tidio-message="Quiero información sobre proyectos de reforma integral"
  class="btn-primary"
>
  Consultar Reformas
</button>

<button
  data-tidio-trigger
  data-tidio-message="Me gustaría agendar una consulta inicial"
  class="btn-secondary"
>
  Agendar Consulta
</button>
```

### Flujos de Conversación Recomendados

```yaml
# Flujo 1: Bienvenida
Trigger: Usuario abre chat
Mensaje:
  "¡Hola! 👋 Soy el asistente virtual de María Iturbe, interiorista profesional.

  ¿En qué puedo ayudarte hoy?

  1️⃣ Información sobre servicios
  2️⃣ Ver proyectos anteriores
  3️⃣ Solicitar presupuesto
  4️⃣ Agendar consulta inicial"

# Flujo 2: Servicios
Trigger: Usuario selecciona opción 1
Mensaje:
  "María ofrece los siguientes servicios:

  🏠 Diseño de interiores residencial
  🏢 Diseño de espacios comerciales
  🔨 Reformas integrales
  🎨 Asesoramiento de decoración
  📐 Proyectos técnicos

  ¿Cuál te interesa más?"

# Flujo 3: Calificación de Lead
Trigger: Usuario muestra interés
Preguntas:
  1. "¿Qué tipo de espacio quieres diseñar/reformar?"
  2. "¿Cuál es el tamaño aproximado (m²)?"
  3. "¿Tienes un presupuesto estimado?"
  4. "¿Cuándo te gustaría empezar el proyecto?"
  5. "Perfecto. ¿Me das tu email para enviarte más información?"

# Flujo 4: Agendamiento
Trigger: Usuario quiere agendar
Mensaje:
  "Excelente. Voy a conectarte con María para agendar tu consulta inicial (30 min, sin costo).

  ¿Qué horario te viene mejor?
  - Mañana (9:00-13:00)
  - Tarde (15:00-19:00)
  - Sábado (10:00-14:00)"
```

---

## ⚛️ FASE 3: MIGRACIÓN A NEXT.JS 15

### Estructura de Proyecto

```bash
web-maria-nextjs/
├── app/
│   ├── layout.tsx                 # Layout principal
│   ├── page.tsx                   # Homepage
│   ├── proyectos/
│   │   ├── page.tsx              # Galería
│   │   └── [slug]/
│   │       └── page.tsx          # Detalle proyecto
│   ├── servicios/
│   │   └── page.tsx
│   ├── sobre-mi/
│   │   └── page.tsx
│   └── contacto/
│       └── page.tsx
├── components/
│   ├── ui/                        # Componentes Shadcn
│   ├── Hero.tsx
│   ├── ProjectGallery.tsx
│   ├── ProjectCard.tsx
│   ├── ContactForm.tsx
│   ├── ChatbotWidget.tsx
│   └── Navigation.tsx
├── lib/
│   ├── sanity.ts                 # Cliente Sanity
│   └── utils.ts
├── public/
│   └── images/
├── sanity/                        # Esquemas CMS
│   ├── schemas/
│   │   ├── project.ts
│   │   ├── service.ts
│   │   └── testimonial.ts
│   └── env.ts
└── styles/
    └── globals.css
```

### 1. Configuración Inicial

```bash
# Crear proyecto Next.js 15
npx create-next-app@latest web-maria-nextjs --typescript --tailwind --app

cd web-maria-nextjs

# Instalar dependencias necesarias
npm install @sanity/client @sanity/image-url next-sanity
npm install framer-motion
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu
npm install react-hook-form zod @hookform/resolvers
npm install sharp
```

### 2. Layout Principal con SEO

```typescript
// app/layout.tsx
import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ChatbotWidget from '@/components/ChatbotWidget'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://mariaiturbe.com'),
  title: {
    default: 'María Iturbe - Interiorista Profesional | Diseño de Interiores',
    template: '%s | María Iturbe Interiorismo'
  },
  description: 'Diseño de interiores residencial y comercial. Reformas integrales y proyectos de decoración personalizados. +15 años de experiencia en el País Vasco.',
  keywords: ['interiorista', 'diseño de interiores', 'decoración', 'reformas', 'País Vasco', 'Bilbao'],
  authors: [{ name: 'María Iturbe Sánchez' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://mariaiturbe.com',
    siteName: 'María Iturbe Interiorismo',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'María Iturbe - Interiorista Profesional',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'María Iturbe - Interiorista Profesional',
    description: 'Diseño de interiores y reformas integrales personalizados',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <ChatbotWidget />
      </body>
    </html>
  )
}
```

### 3. Homepage Moderna

```typescript
// app/page.tsx
import { Suspense } from 'react'
import Hero from '@/components/Hero'
import FeaturedProjects from '@/components/FeaturedProjects'
import Services from '@/components/Services'
import Testimonials from '@/components/Testimonials'
import InstagramFeed from '@/components/InstagramFeed'
import CTA from '@/components/CTA'

export default function HomePage() {
  return (
    <>
      <Hero />

      <Suspense fallback={<ProjectsSkeleton />}>
        <FeaturedProjects />
      </Suspense>

      <Services />

      <Suspense fallback={<TestimonialsSkeleton />}>
        <Testimonials />
      </Suspense>

      <InstagramFeed />

      <CTA />
    </>
  )
}
```

### 4. Componente Hero con Animaciones

```typescript
// components/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image con Parallax */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-background.jpg"
          alt="Diseño de interiores María Iturbe"
          fill
          priority
          quality={90}
          className="object-cover brightness-75"
        />
      </motion.div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            Transformamos
            <br />
            <span className="text-accent bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-gold-600">
              Espacios en Hogar
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto"
        >
          Diseño de interiores personalizado con más de 15 años de experiencia
          creando espacios únicos que reflejan tu estilo de vida
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/proyectos"
            className="group px-8 py-4 bg-white text-charcoal font-semibold rounded-full hover:bg-gold-400 transition-all duration-300 flex items-center gap-2"
          >
            Ver Proyectos
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/contacto"
            className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-charcoal transition-all duration-300"
          >
            Agendar Consulta Gratis
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-white rounded-full p-1"
        >
          <motion.div className="w-1 h-3 bg-white rounded-full mx-auto" />
        </motion.div>
      </motion.div>
    </section>
  )
}
```

### 5. Galería de Proyectos con Masonry

```typescript
// components/ProjectGallery.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import ProjectModal from './ProjectModal'

interface Project {
  id: string
  title: string
  category: string
  image: string
  images: string[]
  description: string
}

interface Props {
  projects: Project[]
}

export default function ProjectGallery({ projects }: Props) {
  const [filter, setFilter] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const categories = ['Todos', 'Txoko', 'Merendero', 'Vivienda']

  const filteredProjects = filter === 'Todos'
    ? projects
    : projects.filter(p => p.category === filter)

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                filter === cat
                  ? 'bg-charcoal text-white'
                  : 'bg-gray-100 text-charcoal hover:bg-gray-200'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="break-inside-avoid mb-6"
              >
                <div
                  className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>

                  {/* Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white">
                      <h3 className="text-2xl font-serif font-bold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-200">
                        {project.category}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal de Proyecto */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
```

### 6. Integración con Sanity CMS

```typescript
// lib/sanity.ts
import { createClient } from 'next-sanity'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: true,
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

// Consultas
export async function getProjects() {
  return client.fetch(`
    *[_type == "project"] | order(order asc) {
      _id,
      title,
      slug,
      category,
      description,
      mainImage,
      gallery,
      "images": gallery[].asset->url
    }
  `)
}

export async function getProject(slug: string) {
  return client.fetch(`
    *[_type == "project" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      category,
      description,
      mainImage,
      gallery,
      "images": gallery[].asset->url,
      details,
      specifications
    }
  `, { slug })
}
```

```typescript
// sanity/schemas/project.ts
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Proyectos',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96
      },
      validation: Rule => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Txoko', value: 'txoko' },
          { title: 'Merendero', value: 'merendero' },
          { title: 'Vivienda', value: 'vivienda' },
          { title: 'Comercial', value: 'comercial' }
        ]
      }
    }),
    defineField({
      name: 'mainImage',
      title: 'Imagen Principal',
      type: 'image',
      options: {
        hotspot: true
      }
    }),
    defineField({
      name: 'gallery',
      title: 'Galería de Imágenes',
      type: 'array',
      of: [{ type: 'image' }]
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 4
    }),
    defineField({
      name: 'details',
      title: 'Detalles del Proyecto',
      type: 'array',
      of: [{ type: 'block' }]
    }),
    defineField({
      name: 'specifications',
      title: 'Especificaciones',
      type: 'object',
      fields: [
        { name: 'area', title: 'Área (m²)', type: 'number' },
        { name: 'duration', title: 'Duración', type: 'string' },
        { name: 'year', title: 'Año', type: 'number' },
        { name: 'location', title: 'Ubicación', type: 'string' }
      ]
    }),
    defineField({
      name: 'order',
      title: 'Orden',
      type: 'number',
      hidden: true
    })
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      category: 'category'
    },
    prepare(selection) {
      const { title, media, category } = selection
      return {
        title,
        subtitle: category,
        media
      }
    }
  }
})
```

---

## 🤖 FASE 4: CHATBOT PERSONALIZADO CON IA

### 1. Configuración de Vercel AI SDK

```bash
npm install ai @ai-sdk/anthropic @ai-sdk/openai
npm install @upstash/ratelimit @upstash/redis
```

### 2. Route Handler para Chat

```typescript
// app/api/chat/route.ts
import { anthropic } from '@ai-sdk/anthropic'
import { streamText } from 'ai'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

// Rate limiting
const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, '1 h'),
})

const systemPrompt = `Eres el asistente virtual de María Iturbe Sánchez, una interiorista profesional con más de 15 años de experiencia en el País Vasco.

INFORMACIÓN SOBRE MARÍA:
- Especialista en diseño de interiores residencial y comercial
- Servicios: Diseño de interiores, reformas integrales, asesoramiento, proyectos técnicos, dirección de obra
- Ubicación: País Vasco, España
- Proyectos destacados: Txoko tradicional vasco, Merendero La Puebla, Apartamentos Labastida

PROCESO DE TRABAJO:
1. Consulta inicial gratuita (30 minutos)
2. Análisis de necesidades y presupuesto
3. Propuesta de diseño y renders 3D
4. Desarrollo de proyecto técnico
5. Ejecución y dirección de obra
6. Entrega y seguimiento

PRECIOS ORIENTATIVOS:
- Consultoría de decoración: 150€-300€
- Proyecto completo residencial: 40€-60€/m²
- Reforma integral: 600€-1200€/m² (incluye obra)
- Diseño comercial: Presupuesto personalizado

TU TRABAJO:
1. Responder preguntas sobre servicios de interiorismo
2. Explicar el proceso de trabajo
3. Proporcionar presupuestos orientativos
4. Recomendar proyectos del portfolio según necesidades
5. Ayudar a agendar consultas iniciales
6. Capturar información de contacto

TONO:
- Profesional pero cercano y cálido
- Entusiasta sobre diseño de interiores
- Empático con las necesidades del cliente
- Usa emojis ocasionalmente (🏠 🎨 ✨)

IMPORTANTE:
- Si preguntan por presupuestos exactos, siempre indica que son orientativos y que cada proyecto es único
- Siempre intenta agendar una consulta inicial gratuita
- Si muestran interés real, captura email o teléfono para seguimiento
- Menciona proyectos del portfolio cuando sea relevante
`

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') ?? 'anonymous'
    const { success } = await ratelimit.limit(ip)

    if (!success) {
      return new Response('Rate limit exceeded', { status: 429 })
    }

    const { messages } = await req.json()

    const result = await streamText({
      model: anthropic('claude-3-5-sonnet-20241022'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
      maxTokens: 1000,
    })

    return result.toAIStreamResponse()
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response('Internal server error', { status: 500 })
  }
}
```

### 3. Componente de Chat UI

```typescript
// components/ChatbotWidget.tsx
'use client'

import { useState } from 'react'
import { useChat } from 'ai/react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat()

  return (
    <>
      {/* Botón Flotante */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:scale-110 transition-transform"
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </motion.button>

      {/* Ventana de Chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-charcoal to-gray-800 p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold-400 flex items-center justify-center text-xl font-bold">
                  M
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Asistente de María</h3>
                  <p className="text-sm text-gray-300">Interiorismo profesional</p>
                </div>
              </div>
            </div>

            {/* Mensajes */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 mt-8">
                  <p className="mb-4">¡Hola! 👋</p>
                  <p className="text-sm">
                    Soy el asistente virtual de María Iturbe.<br />
                    ¿En qué puedo ayudarte hoy?
                  </p>
                  <div className="mt-6 space-y-2">
                    <button
                      onClick={() => handleInputChange({ target: { value: '¿Qué servicios ofreces?' } } as any)}
                      className="w-full p-3 text-left text-sm bg-white rounded-lg hover:bg-gray-100 transition"
                    >
                      🏠 ¿Qué servicios ofreces?
                    </button>
                    <button
                      onClick={() => handleInputChange({ target: { value: 'Quiero ver proyectos de txokos' } } as any)}
                      className="w-full p-3 text-left text-sm bg-white rounded-lg hover:bg-gray-100 transition"
                    >
                      🎨 Ver proyectos anteriores
                    </button>
                    <button
                      onClick={() => handleInputChange({ target: { value: 'Necesito un presupuesto para reforma' } } as any)}
                      className="w-full p-3 text-left text-sm bg-white rounded-lg hover:bg-gray-100 transition"
                    >
                      💰 Solicitar presupuesto
                    </button>
                  </div>
                </div>
              )}

              {messages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-charcoal text-white'
                        : 'bg-white text-gray-800 shadow'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-lg shadow">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t bg-white">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gold-400"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
```

### 4. Variables de Entorno

```bash
# .env.local
# Anthropic Claude API
ANTHROPIC_API_KEY=sk-ant-xxx

# Upstash Redis (rate limiting)
UPSTASH_REDIS_REST_URL=https://xxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxx

# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=xxx
NEXT_PUBLIC_SANITY_DATASET=production

# Resend (emails)
RESEND_API_KEY=re_xxx
```

---

## 📊 CONFIGURACIÓN DE ANALYTICS

### Vercel Analytics + Web Vitals

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
```

### Google Analytics 4

```typescript
// lib/gtag.ts
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID!, {
    page_path: url,
  })
}

export const event = ({ action, category, label, value }: any) => {
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  })
}
```

```typescript
// app/layout.tsx - Agregar scripts de GA
import Script from 'next/script'

<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_TRACKING_ID}');
  `}
</Script>
```

---

## 🚀 DEPLOYMENT A VERCEL

### 1. Configuración vercel.json

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["fra1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/sitemap.xml",
      "destination": "/api/sitemap"
    }
  ]
}
```

### 2. Deploy desde CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy a producción
vercel --prod
```

### 3. Deploy desde GitHub (Recomendado)

```bash
# 1. Push a GitHub
git init
git add .
git commit -m "Initial commit - Web María Next.js"
git branch -M main
git remote add origin https://github.com/tu-usuario/web-maria-nextjs.git
git push -u origin main

# 2. Conectar en Vercel dashboard
# - Ir a vercel.com
# - New Project
# - Import Git Repository
# - Configurar variables de entorno
# - Deploy
```

---

## 📱 PWA (Progressive Web App) - BONUS

### Configuración de PWA

```bash
npm install next-pwa
```

```javascript
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development'
})

module.exports = withPWA({
  // tu configuración de Next.js
})
```

```json
// public/manifest.json
{
  "name": "María Iturbe Interiorismo",
  "short_name": "MI Interiorismo",
  "description": "Diseño de interiores profesional",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#FAFAFA",
  "theme_color": "#2C2C2C",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

---

*Este documento proporciona ejemplos prácticos y código listo para usar en cada fase de la modernización.*
