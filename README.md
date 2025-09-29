# Vinos Sempiterno - Landing Page

Landing page profesional y elegante para Vinos Sempiterno S.A.S., empresa colombiana de vinos artesanales de corozo.

## 🍷 Características

- **Diseño elegante y sofisticado** con paleta de colores Burdeos, Crema y Dorado
- **Totalmente responsivo** (desktop, tablet, mobile)
- **Optimizado para SEO** con meta tags apropiados
- **Accesible** siguiendo estándares WCAG
- **Navegación suave** entre secciones
- **Galería con lightbox** para visualización de imágenes
- **Formulario de contacto** funcional con mailto

## 🎨 Paleta de Colores

- **Burdeos/Granate**: #5A1620 (color primario)
- **Crema/Marfil**: #F6F0E6 (fondo)
- **Dorado Suave**: #C9A86A (acentos)
- **Gris Oscuro**: #333333 (texto)

## 📝 Tipografías

- **Headings**: Playfair Display (serif elegante)
- **Body**: Inter (sans-serif moderna)

## 🚀 Instalación y Uso

### Opción 1: Usando shadcn CLI (Recomendado)

\`\`\`bash
npx shadcn@latest init
\`\`\`

Sigue las instrucciones para configurar el proyecto.

### Opción 2: Instalación Manual

\`\`\`bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run start
\`\`\`

El sitio estará disponible en `http://localhost:3000`

## 📁 Estructura del Proyecto

\`\`\`
vinos-sempiterno/
├── app/
│   ├── layout.tsx          # Layout principal con fuentes
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales y tokens
├── components/
│   ├── header.tsx          # Navegación fija
│   ├── hero.tsx            # Sección hero
│   ├── about.tsx           # Quiénes somos
│   ├── product.tsx         # Especificaciones del producto
│   ├── gallery.tsx         # Galería de imágenes
│   ├── tasting.tsx         # Notas de cata
│   ├── contact.tsx         # Formulario de contacto
│   └── footer.tsx          # Footer
└── public/                 # Assets estáticos
\`\`\`

## 📧 Configuración del Formulario de Contacto

El formulario de contacto utiliza `mailto:` para enviar emails directamente a:
**vinosartesanalesctg@gmail.com**

Para integrar con un servicio de backend (recomendado para producción):
1. Crear un endpoint API en `app/api/contact/route.ts`
2. Integrar con servicios como SendGrid, Resend, o Nodemailer
3. Actualizar el `handleSubmit` en `components/contact.tsx`

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio de GitHub a Vercel
2. Vercel detectará automáticamente Next.js
3. Haz clic en "Deploy"

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Netlify

1. Conecta tu repositorio
2. Build command: `npm run build`
3. Publish directory: `.next`

### Otros Servicios

El proyecto es compatible con cualquier servicio que soporte Next.js:
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## 🔧 Personalización

### Cambiar Colores

Edita las variables CSS en `app/globals.css`:

\`\`\`css
:root {
  --primary: oklch(0.25 0.15 15); /* Burdeos */
  --secondary: oklch(0.72 0.08 75); /* Dorado */
  --background: oklch(0.965 0.01 75); /* Crema */
  /* ... */
}
\`\`\`

### Cambiar Fuentes

Edita `app/layout.tsx` para importar diferentes fuentes de Google Fonts.

### Agregar Imágenes Reales

Reemplaza los placeholders en cada componente con rutas a imágenes reales:
- Coloca las imágenes en la carpeta `public/images/`
- Actualiza las rutas en los componentes

## 📊 Performance

El sitio está optimizado para alcanzar scores altos en Lighthouse:
- Performance: >90
- Accessibility: >90
- Best Practices: >90
- SEO: >90

## 📄 Contenido del Sitio

### Meta Tags
- **Title**: "Vinos Sempiterno — Vinos artesanales del Caribe Colombiano"
- **Description**: "Vinos Sempiterno S.A.S. produce vinos artesanales de corozo, 100% naturales y sin conservantes. Descubre su sabor único y sostenible."

### Secciones Principales

1. **Hero**: Presentación impactante con CTAs
2. **Sobre**: Historia y valores de la empresa
3. **Producto**: Especificaciones técnicas del vino de corozo
4. **Galería**: Imágenes del proceso y producto
5. **Notas de Cata**: Perfil sensorial y maridaje
6. **Contacto**: Formulario y datos de contacto

## 🛠️ Tecnologías

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Language**: TypeScript

## 📱 Responsividad

El sitio está completamente optimizado para:
- 📱 Mobile (320px - 767px)
- 📱 Tablet (768px - 1023px)
- 💻 Desktop (1024px+)

## ⚠️ Nota Legal

Recuerda incluir el aviso legal sobre consumo responsable de alcohol:
"El consumo de alcohol es responsabilidad de quien lo consume. Prohibida su venta a menores de 18 años."

## 📞 Soporte

Para preguntas o soporte, contacta a:
- **Email**: vinosartesanalesctg@gmail.com
- **Contacto**: Melanie Oñoro

## 📝 Licencia

© 2025 Vinos Sempiterno S.A.S. Todos los derechos reservados.
