// Site-wide data: edit here instead of inside the components.

export const WHATSAPP_URL = "https://wa.me/593984105628";

export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#herramientas", label: "Herramientas SRI" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#proyectos", label: "Proyectos" },
];

export type ToolId = "ruc" | "clave" | "xml" | "iva" | "rol";

export interface Tool {
  id: ToolId;
  label: string;
  description: string;
  available: boolean;
}

export const TOOLS: Tool[] = [
  { id: "ruc", label: "Validar RUC", description: "Valida cédulas y RUC al instante.", available: true },
  {
    id: "clave",
    label: "Lector clave de acceso",
    description: "Extrae fecha, tipo de comprobante, RUC, ambiente y número, y revisa el dígito verificador.",
    available: true,
  },
  {
    id: "xml",
    label: "Convertir XML a PDF",
    description: "Sube el XML de una factura autorizada y descarga su RIDE listo para imprimir.",
    available: false,
  },
  { id: "iva", label: "Calcular IVA", description: "Calcula el IVA del 15 % y el total en segundos.", available: true },
  {
    id: "rol",
    label: "Rol de pagos",
    description: "Calcula el aporte personal al IESS y el líquido a recibir de un sueldo.",
    available: true,
  },
];

export type SolutionIcon = "pos" | "invoice" | "stock" | "reports";

export const SOLUTIONS: { title: string; text: string; icon: SolutionIcon }[] = [
  { title: "Sistema POS", text: "Mesas, pedidos, comandas y caja en un solo lugar.", icon: "pos" },
  { title: "Facturación electrónica SRI", text: "Facturas y notas de crédito autorizadas al instante.", icon: "invoice" },
  { title: "Inventario y stock", text: "Recetas, insumos y compras siempre al día.", icon: "stock" },
  { title: "Reportes", text: "Controla tus ventas en tiempo real.", icon: "reports" },
];

export interface Project {
  name: string;
  type: string;
  text: string;
  /** Link for "Ver sitio"; "#" until the real one is set. */
  url: string;
  /** Text shown in the browser bar of the preview. */
  domain: string;
  /** "photo" uses `image`; the others are drawn in code. */
  preview: "photo" | "candles" | "bikes";
  image?: string;
  tint: string;
}

// TODO: replace the bracketed names, domains and links with the real ones.
export const PROJECTS: Project[] = [
  {
    name: "Adrian Acoustics",
    type: "Tienda online",
    text: "Tienda de parlantes integrados en maceteros, con catálogo, filtros y carrito.",
    url: "#",
    domain: "adrianacoustics.com",
    preview: "photo",
    image: "/images/adrian-acoustics.jpg",
    tint: "#E8F1EE",
  },
  {
    name: "[Nombre de la marca de velas]",
    type: "Sitio web",
    text: "Sitio web y catálogo visual para una marca de velas.",
    url: "#",
    domain: "[dominio]",
    preview: "candles",
    tint: "#F5EFE6",
  },
  {
    name: "[Nombre de la tienda de bicicletas]",
    type: "Sitio web",
    text: "Sitio web y catálogo de productos para una tienda de bicicletas.",
    url: "#",
    domain: "[dominio]",
    preview: "bikes",
    tint: "#EBF1F6",
  },
];
