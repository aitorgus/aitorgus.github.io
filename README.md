# Sitio web estático (PoC para GitHub Pages)

Plantilla base minimalista, limpia y responsive creada únicamente con **HTML5 semántico**, **CSS3 moderno** y **JavaScript vanilla** (sin frameworks, sin bundlers, sin Node.js ni paso de compilación).

## Estructura de archivos

```text
.
├── index.html       # Página principal con secciones y placeholders en español
├── css/
│   └── styles.css   # Estilos mobile-first, variables CSS y modo claro/oscuro
├── js/
│   └── main.js      # Menú móvil, toggle de tema y año dinámico en el footer
├── .nojekyll        # Archivo vacío para desactivar Jekyll en GitHub Pages
└── README.md        # Guía de uso local y despliegue
```

## Probar en local

### Opción 1: Abrir directamente
Puedes hacer doble clic en `index.html` para abrirla en tu navegador. Como todas las rutas son relativas (`./css/styles.css`, `./js/main.js`) y no hay dependencias externas, funciona directamente.

### Opción 2: Servidor HTTP local (recomendado)
Desde la carpeta raíz del proyecto, ejecuta:

```powershell
# Windows (si tienes el launcher py)
py -m http.server 8000
```

o bien:

```bash
python -m http.server 8000
```

Después abre `http://localhost:8000` en tu navegador. Pulsa `Ctrl + C` en la terminal para detener el servidor.

## Personalización rápida

- **Colores, tipografía y espaciados:** edita las variables CSS definidas en `:root` dentro de `css/styles.css` (tanto para el tema claro como para los bloques de modo oscuro).
- **Textos y secciones:** sustituye los placeholders en `index.html` (`Mi Sitio`, sección `#sobre`, tarjetas en `#destacados`, enlaces de `#contacto` y pie de página).
- **Modo claro/oscuro:** respeta automáticamente `prefers-color-scheme` del sistema y permite alternar manualmente con el botón de la cabecera (la preferencia se guarda en `localStorage` si está disponible).

## Activar en GitHub Pages

1. Sube estos archivos a la rama `main` de tu repositorio en GitHub (en la carpeta raíz `/`).
2. En el repositorio, abre **Settings** → **Pages**.
3. En **Build and deployment**:
   - **Source:** selecciona `Deploy from a branch`.
   - **Branch:** elige `main` y la carpeta `/ (root)`.
4. Pulsa **Save**.
5. Espera unos segundos/minutos y GitHub mostrará la URL pública de tu sitio (normalmente `https://tu-usuario.github.io/nombre-repositorio/` o `https://tu-usuario.github.io/`).

## Notas de compatibilidad

- **Rutas relativas:** se usan únicamente rutas relativas (`./css/styles.css`, `./js/main.js`), nunca rutas absolutas (`/css/...`), para que el sitio funcione tanto en un dominio raíz como en una subruta de repositorio.
- **`.nojekyll`:** el archivo vacío en la raíz indica a GitHub Pages que sirva los archivos tal cual, sin procesamiento Jekyll.
- **Sin CDNs obligatorios:** la tipografía usa fuentes de sistema y los iconos/favicon son SVG inline.
