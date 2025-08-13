# MIT - Estudio de Interiorismo | María Iturbe Sánchez

## 🎨 **DISEÑO COMPLETAMENTE NUEVO: JOVEN, DINÁMICO Y CON MUCHA CHISPA**

Un sitio web **MODERNO, ELEGANTE y PROFESIONAL** pero con **MUCHO MOVIMIENTO, DISEÑO ASIMÉTRICO y EFECTOS 3D** para un estudio de interiorismo de alto nivel.

---

## ✨ **CARACTERÍSTICAS DEL NUEVO DISEÑO**

### 🚀 **JOVEN Y ENERGÉTICO**
- **Layout asimétrico** con secciones que se superponen dinámicamente
- **Animaciones 3D suaves** (rotaciones, escalas, transformaciones)
- **Mucho movimiento** con scroll-triggered animations
- **Colores modernos y vibrantes** pero elegantes
- **Tipografía joven y dinámica** (Inter + Poppins)

### 🎭 **MUCHO MOVIMIENTO Y 3D**
- **Efectos de parallax** en fondos y elementos
- **Floating cards 3D** con rotación continua
- **Hover effects avanzados** con transformaciones 3D
- **Animaciones de scroll** con timing escalonado
- **Micro-interacciones** en todos los elementos

### 🎨 **DISEÑO ASIMÉTRICO Y DINÁMICO**
- **Grid layouts dinámicos** que se reorganizan
- **Secciones superpuestas** con diferentes alturas
- **Posicionamiento asimétrico** de elementos
- **Espaciado variable** para crear ritmo visual
- **Breakpoints inteligentes** para cada dispositivo

---

## 🎯 **PALETA DE COLORES MODERNA**

```css
--cream: #f8f6f0          /* Fondo principal elegante */
--warm-white: #fefefe     /* Blancos cálidos */
--soft-gold: #d4af37      /* Dorado suave premium */
--deep-gold: #b8941f      /* Dorado profundo */
--charcoal: #2c2c2c       /* Texto principal */
--accent-coral: #ff6b6b   /* Acentos vibrantes */
--accent-teal: #4ecdc4    /* Azul verdoso moderno */
--accent-lavender: #a8a4e6 /* Lavanda elegante */
```

---

## 🔧 **TECNOLOGÍAS IMPLEMENTADAS**

### **Frontend**
- **HTML5 semántico** con estructura optimizada
- **CSS3 avanzado** con Grid, Flexbox y animaciones
- **JavaScript ES6+** con clases y módulos
- **FontAwesome 6.4.0** para iconografía
- **Google Fonts** (Inter + Poppins)

### **Optimización**
- **CSS crítico inline** para renderizado rápido
- **Lazy loading** de imágenes con IntersectionObserver
- **Animaciones optimizadas** con `transform` y `opacity`
- **Debouncing** para eventos de scroll
- **Service Worker** para caching offline

### **Deployment**
- **Docker** con Nginx Alpine
- **Coolify** para gestión del VPS
- **Nginx optimizado** con headers de seguridad
- **Compresión Gzip/Brotli** automática

---

## 📱 **RESPONSIVE DESIGN AVANZADO**

### **Breakpoints Inteligentes**
- **Mobile First**: 320px - 768px
- **Tablet**: 769px - 1024px  
- **Desktop**: 1025px+
- **Landscape Mobile**: Orientación horizontal

### **Adaptaciones Específicas**
- **Menú móvil** con animaciones de slide
- **Grids adaptativos** que cambian columnas
- **Tipografía fluida** con `clamp()`
- **Espaciado dinámico** según dispositivo

---

## 🎬 **ANIMACIONES Y EFECTOS**

### **Efectos 3D**
- **Transform-style: preserve-3d** en cards
- **Perspective** para profundidad real
- **Rotaciones en 3 ejes** (X, Y, Z)
- **Hover effects** con transformaciones 3D

### **Animaciones de Scroll**
- **Fade-in-up** con timing escalonado
- **Slide-in-left/right** con rotación 3D
- **Scale-in** con rotación sutil
- **Parallax** en fondos y elementos

### **Micro-interacciones**
- **Hover states** con transformaciones
- **Focus effects** en formularios
- **Loading animations** con progress bars
- **Transition curves** personalizadas

---

## 🚀 **PERFORMANCE Y OPTIMIZACIÓN**

### **Métricas Objetivo**
- **Lighthouse Score**: 95+ en todos los criterios
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

### **Optimizaciones Implementadas**
- **CSS crítico inline** para renderizado inmediato
- **Lazy loading** de imágenes no críticas
- **Debouncing** de eventos de scroll
- **Animaciones optimizadas** con `will-change`
- **Service Worker** para caching inteligente

---

## 📁 **ESTRUCTURA DEL PROYECTO**

```
├── index.html              # HTML principal con CSS crítico
├── css/
│   ├── styles.css          # Estilos principales y animaciones
│   └── mobile.css          # Estilos responsive y móvil
├── js/
│   ├── main.js             # Lógica principal del sitio
│   └── projects-data.json  # Datos de proyectos
├── images/                  # Imágenes optimizadas
├── docker-compose.yml      # Configuración Docker
├── nginx.conf              # Configuración Nginx
└── sw.js                   # Service Worker
```

---

## 🐳 **INSTALACIÓN Y DEPLOYMENT**

### **Con Coolify (Recomendado)**

1. **Clona el repositorio** en tu VPS
2. **Configura Coolify** con el repositorio
3. **Deploy automático** con cada push
4. **SSL automático** con Let's Encrypt

### **Con Docker Manual**

```bash
# Construir y ejecutar
docker-compose up -d

# Ver logs
docker-compose logs -f mit-interiorismo

# Parar servicios
docker-compose down
```

### **Configuración Nginx**

El archivo `nginx.conf` incluye:
- **Headers de seguridad** (CSP, HSTS, etc.)
- **Compresión Gzip/Brotli**
- **Cache control** para assets estáticos
- **Rate limiting** para protección
- **CORS** para fuentes y recursos

---

## 🎨 **PERSONALIZACIÓN**

### **Colores**
Modifica las variables CSS en `:root` para cambiar la paleta completa

### **Animaciones**
Ajusta las duraciones y timing functions en `--transition-*`

### **Layout**
Modifica los grids y espaciados en los archivos CSS

### **Contenido**
Actualiza `js/projects-data.json` para cambiar los proyectos

---

## 📊 **MONITOREO Y MANTENIMIENTO**

### **Herramientas Recomendadas**
- **Lighthouse** para auditorías de performance
- **WebPageTest** para métricas reales
- **GTmetrix** para análisis continuo
- **Google PageSpeed Insights** para SEO

### **Métricas a Monitorear**
- **Core Web Vitals** mensualmente
- **Performance Score** en cada deploy
- **Accessibility Score** para inclusividad
- **Best Practices** para estándares web

---

## 🤝 **CONTRIBUCIÓN**

1. **Fork** el repositorio
2. **Crea una rama** para tu feature
3. **Commit** tus cambios
4. **Push** a la rama
5. **Abre un Pull Request**

---

## 📞 **CONTACTO**

- **María Iturbe Sánchez**
- **Estudio de Interiorismo MIT**
- **Álava, País Vasco**
- **Email**: [tu-email@dominio.com]
- **Teléfono**: [tu-teléfono]

---

## 📄 **LICENCIA**

Este proyecto está bajo la licencia MIT. Ver `LICENSE` para más detalles.

---

## 🎉 **RESULTADO FINAL**

Un sitio web **PROFESIONAL, MODERNO y ELEGANTE** que:
- ✅ **Transmite lujo y elegancia** para un estudio de interiorismo
- ✅ **Tiene mucho movimiento y dinamismo** para atraer a clientes jóvenes
- ✅ **Es completamente responsive** en todos los dispositivos
- ✅ **Optimizado al máximo** para performance y SEO
- ✅ **Listo para producción** con Docker y Coolify

**¡El diseño perfecto para un estudio de interiorismo que quiere destacar!** 🚀✨
