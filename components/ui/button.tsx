import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Botón genérico de DQ Code.
 *
 * Ejemplos:
 *   <Button>Guardar</Button>
 *   <Button variant="accent" size="lg" shape="pill" leftIcon={<ArrowRight />}>Ver demo</Button>
 *   <Button variant="danger" loading loadingText="Eliminando…">Eliminar</Button>
 *   <Button variant="outline" fullWidth disabled>No disponible</Button>
 *   <Button asChild variant="accent"><a href="https://wa.me/...">WhatsApp</a></Button>
 *   <Button size="icon" aria-label="Cerrar"><X /></Button>
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      /** Color del botón (siempre con los tokens de globals.css). */
      variant: {
        default: "bg-navy text-white hover:bg-navy-800",
        accent: "bg-accent text-white shadow-sm hover:bg-accent-700",
        outline: "border border-line bg-white text-navy hover:border-navy",
        ghost: "text-navy hover:bg-surface",
        soft: "bg-accent-50 text-accent-700 hover:bg-accent-soft/40",
        success: "bg-ok text-white hover:bg-ok/90",
        danger: "bg-bad text-white hover:bg-bad/90",
        link: "text-accent underline-offset-4 hover:underline",
      },
      /** Tamaño. Todos miden al menos 44 px de alto (accesibilidad). */
      size: {
        sm: "h-11 px-4 text-sm [&_svg]:size-4",
        default: "h-12 px-6 text-sm [&_svg]:size-4",
        lg: "h-14 px-8 text-base [&_svg]:size-5",
        icon: "size-11 [&_svg]:size-5",
      },
      /** Forma de las esquinas. */
      shape: {
        default: "rounded-lg",
        pill: "rounded-full",
        square: "rounded-none",
      },
      /** Ocupa todo el ancho disponible. */
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: { variant: "default", size: "default", shape: "default", fullWidth: false },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Renderiza el hijo (por ejemplo un <a> o <Link>) con el estilo del botón. */
  asChild?: boolean;
  /** Muestra un spinner y bloquea el botón. */
  loading?: boolean;
  /** Texto que reemplaza al contenido mientras carga (opcional; no aplica con asChild). */
  loadingText?: React.ReactNode;
  /** Icono antes del texto. */
  leftIcon?: React.ReactNode;
  /** Icono después del texto. */
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      shape,
      fullWidth,
      asChild = false,
      loading = false,
      loadingText,
      leftIcon,
      rightIcon,
      disabled,
      type,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, shape, fullWidth, className }))}
        // En <button> usamos disabled nativo; en enlaces (asChild) solo aria-disabled.
        {...(asChild
          ? { "aria-disabled": isDisabled || undefined, tabIndex: isDisabled ? -1 : undefined }
          : { disabled: isDisabled, type: type ?? "button" })}
        aria-busy={loading || undefined}
        onClick={isDisabled ? (e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault() : onClick}
        {...props}
      >
        {loading ? <Loader2 className="animate-spin" aria-hidden="true" /> : leftIcon}
        {/* Con asChild el hijo es el propio enlace: no se reemplaza por loadingText. */}
        <Slottable>{!asChild && loading && loadingText ? loadingText : children}</Slottable>
        {!loading && rightIcon}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
