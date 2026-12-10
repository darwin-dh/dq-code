# DQ Code: sitio web (contexto para Claude Code)

Responde siempre en español. Antes de cambiar algo grande, explícame el plan en 2 o 3 líneas.

## Qué es

Sitio de **DQ Code**, mi marca (Darwin Quishpe, desarrollador full stack en Quito, Ecuador).
Vendo un **sistema POS para restaurantes con facturación electrónica SRI**, hago **sitios web**
y ofrezco **herramientas SRI gratis** como gancho para atraer clientes.
Público: dueños de restaurantes y negocios en Ecuador. Contacto principal: WhatsApp.

## Stack y restricciones

- Next.js 15 (App Router) + TypeScript + Tailwind CSS 4 + shadcn/ui (por ahora `button` y `dialog`, hechos a mano en `components/ui/`).
- **Exportación estática** (`output: "export"` en `next.config.ts`). `npm run build` genera `out/`, que subo a `public_html` en **Hostinger (hosting compartido, sin Node en el servidor)**.
- Por eso: **nada de API routes, server actions, middleware ni `next/image` optimizado**. Todo lo dinámico va en el navegador.
- El backend, cuando lo haga, será **Laravel** en el mismo Hostinger, y el sitio solo le hará peticiones (fetch). Cuidar el SEO: el contenido principal debe seguir en el HTML compilado, no cargarse solo desde la API.
- La fuente (Plus Jakarta Sans) se carga con `<link>` de Google Fonts en `app/layout.tsx`, no con `next/font`.

## Estructura

```
app/layout.tsx        metadatos SEO y fuente
app/page.tsx          orden de las secciones
app/globals.css       tokens de diseño (@theme): colores y fuente
lib/site.ts           TODOS los textos que cambian: WhatsApp, menú, herramientas, soluciones, proyectos
lib/validators.ts     cédula/RUC (módulo 10), clave de acceso (módulo 11), tasas de IVA e IESS
components/
  navbar.tsx          menú fijo: logo DQ a la izquierda, enlaces al centro con subrayado naranja, WhatsApp a la derecha; hamburguesa en celular
  hero.tsx            banner con cuadrícula de fondo, titular y la barra de herramientas debajo
  pos-mockup.tsx      tablet con el POS dibujada en código
  demo-dialog.tsx     modal "Ver demo" que manda a WhatsApp con mensaje prellenado
  tools-context.tsx   estado compartido de la herramienta activa
  tools-bar.tsx       barra oscura bajo el banner con las 5 herramientas gratis (abre la pestaña de cada una)
  sri-tools.tsx       herramientas con pestañas: RUC, clave de acceso, IVA y rol funcionan; XML a PDF muestra un modal "Avísame"
  solutions.tsx       4 tarjetas de soluciones
  projects.tsx        "Proyectos que he hecho", franja azul oscuro con tarjetas tipo navegador
  day-timeline.tsx    "Un día en tu restaurante con DQ Code": 12:05 pedido, 12:05 comanda, 12:48 factura, 22:00 cierre
  footer.tsx          CTA de WhatsApp + columnas de menú y contacto
```

## Mi estilo de diseño (respetarlo)

- Me gustan diseños **limpios pero con personalidad**; no quiero nada que se vea genérico o de plantilla.
- Paneles grandes con esquinas muy redondeadas, botones tipo píldora, tarjetas blancas sobre fondos suaves.
- La barra oscura de herramientas va **en una sola fila, sin scroll horizontal** en escritorio.
- Estilo base tomado de un diseño de Gemini: esquinas `rounded-lg/xl`, bordes finos, Inter + Plus Jakarta Sans + JetBrains Mono.
- Colores: azul marino `#0B192C` y naranja `#C2410C` (no usar un naranja más claro: el texto blanco deja de leerse), fondos `#F4F7FA`. Usar los tokens de `globals.css`, no colores sueltos.
- Imágenes: prefiero mockups de producto reales (como el POS en la tablet) a ilustraciones genéricas.
- Nada de secciones de relleno típicas ("3 pasos", estadísticas inventadas, testimonios falsos).
- Todo debe verse bien en celular y mantener la accesibilidad: botones de al menos 44px, foco visible y textos con buen contraste.

## Pendiente, en este orden

1. ~~Tamaño de letra en escritorio~~: resuelto con la escala de la versión de Gemini (titular de 44 px).
2. **Proyectos**: en `lib/site.ts` reemplazar `[Nombre de la marca de velas]`, `[Nombre de la tienda de bicicletas]` y `[dominio]`, con sus descripciones y enlaces (`url`). Si hay capturas, ponerlas en `public/images/`, usar `preview: "photo"` e `image`. También poner el enlace real de Adrian Acoustics. Te paso los datos cuando lleguemos aquí.
3. **Herramientas gratis**: ya funcionan RUC, clave de acceso, IVA 15 % y rol (aporte personal IESS 9,45 %). Falta:
   - Convertir XML a PDF (RIDE), en el navegador. Al terminarla, poner `available: true` en `lib/site.ts`.
   - Ampliar el rol con décimos y exportar a PDF; agregar servicio y retenciones al IVA.
   - Nunca mostrar como hecho algo que no hace (nada de resultados simulados).
   Cada herramienta debe cerrar con un paso claro hacia WhatsApp o la demo.
4. **Menú estilo Vuetify (opcional, más adelante)**: el diseño original lo saqué de Vuetify. Si lo pido, hacer que la barrita del activo se deslice animada entre opciones, sin instalar Vuetify ni MUI.
5. **Panel en Laravel (al final)**: para cambiar textos e imágenes. Evaluar Filament. Mantener el SEO: el panel guarda los datos y el sitio se vuelve a compilar.

## Reglas al trabajar

- No romper lo que ya funciona; cambios pequeños y por partes.
- Después de cada cambio, correr `npm run build` y confirmar que compila sin errores.
- No inventar datos de clientes, precios ni cifras; si falta algo, déjalo entre corchetes y avísame.
- Textos de la interfaz en español de Ecuador, claros y directos.
