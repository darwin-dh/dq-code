# DQ Code: sitio web

Next.js 15 + TypeScript + Tailwind CSS 4 + shadcn/ui (Button y Dialog).
Se exporta como sitio estático, listo para hosting compartido como Hostinger.

## Usar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera la carpeta out/
```

## Subir a Hostinger

1. Corre `npm run build`.
2. Sube **el contenido** de la carpeta `out/` a `public_html/` (con el administrador de archivos o FTP).

## Dónde editar

| Qué | Archivo |
|---|---|
| WhatsApp, menú, herramientas, soluciones, proyectos | `lib/site.ts` |
| Colores y fuente | `app/globals.css` (bloque `@theme`) |
| Título y descripción para Google | `app/layout.tsx` |
| Banner y mockup del POS | `components/hero.tsx`, `components/pos-mockup.tsx` |
| Validadores y cálculos (RUC, clave, IVA, IESS) | `lib/validators.ts` |

Para activar una herramienta nueva, pon `available: true` en `lib/site.ts`
y agrega su componente en `components/sri-tools.tsx` (igual que `RucValidator`).

## Pendiente

- Nombres, dominios y enlaces de los proyectos de velas y bicicletas (`lib/site.ts`).
- Herramienta Convertir XML a PDF.
- Enlace real de Adrian Acoustics.

## Componentes shadcn/ui

`components/ui/` tiene `button.tsx` y `dialog.tsx`. Para agregar más:

```bash
npx shadcn@latest add <componente>
```
