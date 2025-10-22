# 💒 Mariló & Javier - Página Web de Boda

[![Vue.js](https://img.shields.io/badge/Vue.js-3.3.4-4FC08D?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.11-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://netlify.com/)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![Maintained](https://img.shields.io/badge/Maintained%3F-yes-green.svg?style=for-the-badge)](https://github.com/raulfdez/JavierYMarilo/graphs/commit-activity)
[![Website](https://img.shields.io/website-up-down-green-red/http/mariloyjavier.netlify.app.svg?style=for-the-badge)](https://mariloyjavier.netlify.app/)

Una elegante página web de invitación de boda desarrollada con Vue.js 3, diseñada para compartir los detalles del gran día y gestionar las confirmaciones de asistencia de los invitados.

## 🌐 Demo en Vivo

**[Ver la página web](https://mariloyjavier.netlify.app/)**

## ✨ Características Principales

### 🎨 Diseño y UX
- **Diseño responsivo** adaptado para dispositivos móviles y escritorio
- **Interfaz elegante** con tipografías personalizadas (Aniyah y Forum)
- **Tema visual cohesivo** con colores oliva y elementos naturales
- **Animaciones suaves** con transiciones CSS personalizadas
- **Navegación intuitiva** con menú hamburguesa en móviles

### 🌍 Funcionalidades
- **Multiidioma** (Español/Inglés) con cambio dinámico
- **Formulario de confirmación** integrado con Netlify Forms
- **Timeline interactiva** del programa del evento
- **Información de alojamiento** con enlaces directos
- **Detalles bancarios** con función de copiado al portapapeles
- **Carga optimizada** con spinner personalizado

### 📱 Secciones de la Web

#### 🏠 Inicio (Home)
- Presentación de los novios
- Fecha y ubicación del evento
- Formulario de confirmación de asistencia
- Gestión de acompañantes y preferencias de transporte

#### 📅 Programa (Program)
- Timeline visual del día de la boda
- Horarios detallados de cada evento
- Ubicaciones con imágenes representativas
- Interactividad en hover (escritorio) y tap (móvil)

#### ℹ️ Detalles (Details)
- Información de transporte (autobús)
- Recomendaciones de alojamiento
- Detalles bancarios para regalos
- Enlaces útiles y mapas

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Vue.js 3** - Framework principal con Composition API
- **Vite** - Herramienta de construcción y desarrollo
- **Tailwind CSS** - Framework de utilidades CSS
- **Lucide Vue Next** - Iconografía moderna

### Deployment y Hosting
- **Netlify** - Hosting y deployment automático
- **Netlify Forms** - Gestión de formularios sin backend

### Herramientas de Desarrollo
- **PostCSS** - Procesamiento de CSS
- **Autoprefixer** - Compatibilidad de navegadores

## 🚀 Instalación y Desarrollo

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Configuración Local

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/javierymarilo.git
cd javierymarilo

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de la construcción
npm run preview
```

## 📁 Estructura del Proyecto

```
javierymarilo/
├── public/
│   ├── locales/           # Archivos de traducción
│   │   ├── es.json        # Contenido en español
│   │   └── en.json        # Contenido en inglés
│   └── location/          # Imágenes de ubicaciones
├── src/
│   ├── assets/            # Recursos estáticos
│   │   ├── fonts/         # Tipografías personalizadas
│   │   └── favicon/       # Iconos de la aplicación
│   ├── components/        # Componentes Vue
│   │   ├── HomeSection.vue      # Página principal
│   │   ├── ProgramSection.vue   # Timeline del programa
│   │   ├── DetailsSection.vue   # Información adicional
│   │   ├── LanguageSwitcher.vue # Selector de idioma
│   │   └── Spinner.vue          # Indicador de carga
│   ├── App.vue           # Componente raíz
│   ├── main.js           # Punto de entrada
│   └── index.css         # Estilos globales
├── index.html            # Template HTML
├── package.json          # Dependencias y scripts
├── tailwind.config.js    # Configuración de Tailwind
├── vite.config.js        # Configuración de Vite
└── netlify.toml          # Configuración de Netlify
```

## 🎨 Personalización

### Colores y Tema
Los colores principales se definen en `src/index.css`:
- **Oliva**: Color principal de la marca
- **Blanco/Negro**: Colores de contraste
- **Fondos**: Imágenes de olivos como elementos decorativos

### Tipografías
- **Aniyah**: Tipografía decorativa para títulos
- **Forum**: Tipografía principal para contenido

### Contenido Multiidioma
El contenido se gestiona a través de archivos JSON en `public/locales/`:
- Fácil edición de textos
- Soporte para HTML en strings
- Estructura organizada por secciones

## 📧 Gestión de Formularios

El formulario de confirmación utiliza **Netlify Forms** para:
- Recopilar confirmaciones de asistencia
- Gestionar información de acompañantes
- Manejar preferencias de transporte
- Recoger observaciones especiales (alergias, etc.)

Los datos se envían automáticamente al panel de Netlify sin necesidad de backend.

## 🌐 Deployment

### Netlify (Recomendado)
1. Conectar el repositorio a Netlify
2. Configurar el comando de build: `npm run build`
3. Establecer el directorio de publicación: `dist`
4. El deployment es automático con cada push

### Otros Proveedores
El proyecto es compatible con cualquier servicio de hosting estático:
- Vercel
- GitHub Pages
- Firebase Hosting

## 📱 Compatibilidad

- ✅ Chrome (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ Edge (últimas 2 versiones)
- ✅ Dispositivos móviles iOS/Android

## 🤝 Contribuciones

Este es un proyecto personal para una boda específica, pero si encuentras algún bug o tienes sugerencias de mejora, siéntete libre de:

1. Abrir un issue
2. Enviar un pull request
3. Contactar directamente

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Créditos

- **Desarrollo**: Raúl Fernández Tirado
- **Diseño**: Inspirado en elementos naturales y elegancia clásica
- **Iconos**: [Lucide Icons](https://lucide.dev/)
- **Hosting**: [Netlify](https://netlify.com/)

---

### 💝 Nota Personal

Esta página web fue creada con amor para celebrar la unión de Mariló y Javier. Cada detalle ha sido cuidadosamente diseñado para reflejar la elegancia y la importancia de este día especial.

**¡Gracias por visitar y ser parte de esta celebración!** 🎉
