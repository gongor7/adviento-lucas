# ✨ Adviento con Lucas

Un calendario de adviento digital que abre un capítulo del **Evangelio según San Lucas** cada día, del 1 al 24 de diciembre — del pesebre a la tumba vacía — con una sorpresa el día de Nochebuena.

Construido con **Next.js 15 + TypeScript + Tailwind CSS v4**, listo para desplegarse en **Vercel** en un par de comandos.

## 🎄 Características

- **24 puertas** en orden mezclado (como un calendario de adviento de verdad), cada una con su icono y el capítulo que le toca.
- **Apertura por fecha**: en diciembre se abre una puerta por día, según la fecha local del visitante. Fuera de Adviento, todas quedan abiertas como lectura libre.
- **Cielo estrellado animado** con estrellas que titilan y nieve suave en canvas (respeta `prefers-reduced-motion`).
- **Experiencia de lectura cuidada**: tipografía serif (Cormorant Garamond + Lora), números de versículo en dorado, columna de ancho cómodo y barra de progreso de lectura.
- **Progreso guardado** en el navegador (localStorage): días abiertos, capítulos leídos y barra de avance de 0/24.
- **Sorpresa el día 24**: escena del pesebre animada, cita de Lucas 2:10-11, confeti dorado, recap del camino de 24 iconos y botón para compartir.
- **SEO y compartible**: cada día tiene su propia URL (`/dia/7`), metadatos por página, `sitemap.xml` y `robots.txt`.
- **Modo lectura libre**: añade `?libre` a cualquier día para abrirlo sin esperar (útil para probar o para leer en cualquier época del año).

## 🚀 Desarrollo local

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

Para producción local:

```bash
npm run build
npm run start
```

## ☁️ Desplegar en Vercel

### Opción A — Vercel CLI (la más rápida)

```bash
npm i -g vercel
vercel        # primera vez: acepta los valores por defecto
vercel --prod # cuando quieras publicar a producción
```

Vercel detecta Next.js automáticamente: cero configuración extra.

### Opción B — GitHub (recomendada para actualizaciones continuas)

1. Crea un repositorio en GitHub y sube este proyecto:

   ```bash
   git remote add origin https://github.com/TU-USUARIO/adviento-con-lucas.git
   git push -u origin main
   ```

2. Entra a [vercel.com/new](https://vercel.com/new), importa el repositorio y pulsa **Deploy**. No necesitas tocar ningún ajuste.
3. Cada `git push` a `main` vuelve a desplegar automáticamente.

### Ajustes opcionales

- **`NEXT_PUBLIC_SITE_URL`** (variable de entorno): URL final del sitio, p. ej. `https://adviento-con-lucas.vercel.app`. Se usa en `sitemap.xml` y `robots.txt`. Sin definir, se usa `https://adviento-con-lucas.vercel.app` como valor por defecto.

## 📖 Contenido bíblico

El texto es la **Reina-Valera 1909**, traducción clásica en **dominio público**. Los 24 capítulos están en `src/content/luke/luke-1.json` … `luke-24.json`, ya descargados y validados.

Si algún día quieres volver a descargarlos (o cambiar de fuente), el script incluido lo hace:

```bash
npm run fetch:luke
```

Descarga desde la API pública de [getbible.net](https://getbible.net) (Reina-Valera 1909), normaliza las mayúsculas tipográficas de la edición impresa y valida el número de versículos de cada capítulo.

## 🗂️ Estructura

```
src/
├─ app/
│  ├─ layout.tsx          # Fuentes, cielo estrellado y nieve globales
│  ├─ page.tsx            # Portada: héroe + calendario + "cómo funciona"
│  ├─ dia/[n]/page.tsx    # Páginas de lectura (SSG, 24 rutas)
│  ├─ globals.css         # Sistema de diseño (paleta noche/oro, animaciones)
│  ├─ icon.svg, robots.ts, sitemap.ts, not-found.tsx
├─ components/            # Puertas, candado, sorpresa, confeti, iconos SVG…
├─ content/luke/          # Lucas 1–24 en JSON (RVR1909)
├─ data/chapters.ts       # Títulos cortos e iconos por día
└─ lib/                   # Lógica de fechas y almacenamiento local
```

## 🕯️ Detalles con cariño

- Las puertas cerradas tiemblan si intentas abrirlas y te dicen cuándo se abren.
- Al marcar un capítulo como leído llueve un poco de confeti.
- El día 5 de diciembre, la puerta 5 es la que te espera; el 24, la sorpresa 🎁.

---

Hecho con cariño para compartir en Adviento. *"Mas el ángel les dijo: No temáis; porque he aquí os doy nuevas de gran gozo…"* — Lucas 2:10
