# Tienda de Reventa (Astro + Tailwind)

Sitio de reventa que consume los productos exportados por la extensión de eBay:
`producto.json` + imágenes por cada producto.

## Requisitos

- Node.js 18+

## Primeros pasos

```bash
cd tienda
npm install
npm run dev        # → http://localhost:4321
```

Verás un producto de ejemplo incluido. Para meter tus productos reales:

## Importar productos de la extensión

La extensión guarda cada producto en `Descargas\<carpeta>\<slug>\producto.json` + imágenes.
Importa con:

```bash
npm run importar "C:\Users\Juan\Downloads\MiReventa"
```

También puedes definir la variable `TIENDA_ORIGEN` para no repetir la ruta:

```powershell
$env:TIENDA_ORIGEN = "C:\Users\Juan\Downloads\MiReventa"
npm run importar
```

Cada vez que exportes productos nuevos desde la extensión, vuelve a ejecutar `npm run importar`.

## Personalizar

- **`src/config.ts`** — nombre de la tienda, descripción y número de WhatsApp
  (ej. `whatsapp: '573001234567'` activa el botón "Comprar por WhatsApp").
- **Estilos** — Tailwind CSS (v4) directamente en los componentes `.astro`.

## Panel de gestión (privado) — `/admin`

La web pública **solo muestra el precio final** y la información del producto.
Los datos sensibles del vendedor (precio original, TRM, comisiones, margen,
link de eBay, etc.) se ven únicamente en `/admin`, protegido con contraseña:

- Contraseña por defecto: `admin123`
- Para cambiarla: `node scripts/hash.mjs "tuNuevaContraseña"` y pega el hash
  en `src/config.ts` → `ADMIN.passwordHash`.

El panel incluye: resumen (costo total, ganancia esperada, ventas potenciales)
y tabla completa por producto con link original al anuncio de eBay.

> Nota: es una protección básica en el navegador. Para datos 100 % privados
> aloja el sitio con autenticación de servidor.

## Estructura de un producto

```
src/content/productos/<slug>/producto.json   ← datos (título, precio con desglose, descripción, características, especificaciones)
public/productos/<slug>/imagen_01.jpg        ← imágenes
```

## Compilar para producción

```bash
npm run build     # genera dist/
npm run preview   # vista previa local
```

La carpeta `dist/` se puede subir a Netlify, Vercel, Cloudflare Pages o cualquier hosting estático.

## Datos que exporta la extensión

```json
{
  "slug": "portatil-dell-xps-13-tactil",
  "titulo": "Portátil Dell XPS 13 Táctil",
  "precio": {
    "original": 250, "moneda": "USD", "trm": 3900,
    "baseCOP": 975000,
    "comisionCambioPct": 3.5, "comisionCambioCOP": 34125,
    "comisionesEbayPct": 10, "comisionesEbayCOP": 97500,
    "envio": 100000, "subtotal": 1206625,
    "gananciaPct": 40, "final": 1689275
  },
  "imagenes": ["imagen_01.jpg", "imagen_02.jpg"],
  "descripcion": "…",
  "caracteristicas": ["Pantalla táctil", "RAM: 16 GB"],
  "especificaciones": { "Marca": "Dell" },
  "urlOriginal": "https://www.ebay.com/itm/…",
  "itemId": "…",
  "exportado": "2026-08-31T…"
}
```
# scrasi
# scrasi
