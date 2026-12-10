export type ValidationTone = "neutral" | "ok" | "bad";

export interface ValidationResult {
  message: string;
  tone: ValidationTone;
}

/** Validates an Ecuadorian cédula (10 digits) or RUC (13 digits). */
export function validateCedulaRuc(raw: string): ValidationResult {
  const v = raw.replace(/\D/g, "");
  if (!v) return { message: "Escribe 10 dígitos (cédula) o 13 (RUC).", tone: "neutral" };
  if (v.length !== 10 && v.length !== 13) {
    return { message: `${v.length} dígitos: completa 10 o 13.`, tone: "neutral" };
  }

  const province = parseInt(v.slice(0, 2), 10);
  const third = parseInt(v[2], 10);
  if (!((province >= 1 && province <= 24) || province === 30)) {
    return { message: "Código de provincia no válido.", tone: "bad" };
  }

  // Natural person: módulo 10 over the first 9 digits.
  if (third < 6) {
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      let d = parseInt(v[i], 10) * (i % 2 === 0 ? 2 : 1);
      if (d > 9) d -= 9;
      sum += d;
    }
    const check = (10 - (sum % 10)) % 10;
    if (check !== parseInt(v[9], 10)) {
      return { message: "No válido: el dígito verificador no coincide.", tone: "bad" };
    }
    if (v.length === 13) {
      return v.slice(10) === "001"
        ? { message: "RUC de persona natural válido.", tone: "ok" }
        : { message: "El RUC debe terminar en 001.", tone: "bad" };
    }
    return { message: "Cédula válida.", tone: "ok" };
  }

  if (v.length === 13 && (third === 6 || third === 9)) {
    return { message: "RUC de sociedad: formato correcto.", tone: "ok" };
  }
  return { message: "Número no válido.", tone: "bad" };
}

const DOC_TYPES: Record<string, string> = {
  "01": "Factura",
  "03": "Liquidación de compra",
  "04": "Nota de crédito",
  "05": "Nota de débito",
  "06": "Guía de remisión",
  "07": "Comprobante de retención",
};

export interface AccessKeyInfo {
  date: string;
  docType: string;
  ruc: string;
  environment: string;
  number: string;
  checkOk: boolean;
}

/** Módulo 11 check digit used by the SRI access key (weights 2..7 from the right). */
function accessKeyCheckDigit(first48: string): number {
  let sum = 0;
  let weight = 2;
  for (let i = first48.length - 1; i >= 0; i--) {
    sum += parseInt(first48[i], 10) * weight;
    weight = weight === 7 ? 2 : weight + 1;
  }
  const dv = 11 - (sum % 11);
  if (dv === 11) return 0;
  if (dv === 10) return 1;
  return dv;
}

/** Reads a 49-digit SRI access key. Returns null until it has 49 digits. */
export function parseAccessKey(raw: string): AccessKeyInfo | null {
  const k = raw.replace(/\D/g, "");
  if (k.length !== 49) return null;
  return {
    date: `${k.slice(0, 2)}/${k.slice(2, 4)}/${k.slice(4, 8)}`,
    docType: DOC_TYPES[k.slice(8, 10)] ?? `Tipo ${k.slice(8, 10)}`,
    ruc: k.slice(10, 23),
    environment: k[23] === "2" ? "Producción" : "Pruebas",
    number: `${k.slice(24, 27)}-${k.slice(27, 30)}-${k.slice(30, 39)}`,
    checkOk: accessKeyCheckDigit(k.slice(0, 48)) === parseInt(k[48], 10),
  };
}

export const IVA_RATE = 0.15;
export const IESS_PERSONAL_RATE = 0.0945;

export const money = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
