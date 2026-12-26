# notas.dev — Blog técnico estático

Sitio web estático minimalista orientado a lectura de notas técnicas y laboratorios, pensado para publicarse directamente en **GitHub Pages** sin frameworks, sin Node.js y sin paso de compilación.

## Estructura pública

```text
.
├── index.html       # Portada con índice de entradas, temas y presentación
├── css/
│   └── styles.css   # Estilos mobile-first, variables :root y soporte para artículos
├── js/
│   └── main.js      # Menú móvil, tema claro/oscuro, año dinámico y copia de código
├── .nojekyll        # Desactiva Jekyll en GitHub Pages
├── .gitignore       # Exclusiones locales y de sistema/editor
└── README.md        # Descripción general
```

Las futuras entradas pueden añadirse en una carpeta `posts/` con rutas relativas (`../css/styles.css`, `../js/main.js`, `../index.html`).

## Probar en local

Puedes abrir `index.html` directamente o levantar un servidor HTTP local desde la raíz del proyecto:

```powershell
py -m http.server 8000
```

(o `python -m http.server 8000`) y abrir `http://localhost:8000`.

## Despliegue en GitHub Pages

1. Sube los archivos a la rama `main` (carpeta raíz `/`).
2. En el repositorio, ve a **Settings → Pages → Build and deployment**.
3. Selecciona **Source:** `Deploy from a branch`, **Branch:** `main` y carpeta `/ (root)`.
4. Guarda los cambios con **Save**.

Todas las referencias usan rutas relativas para funcionar tanto en dominio raíz como en subruta de repositorio.
