import * as Dialog from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import { useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { roundMoney } from "@/lib/ledger";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-fg hover:bg-primary-hover",
        secondary: "border border-border bg-surface text-fg hover:bg-primary-soft",
        ghost: "bg-transparent text-primary hover:bg-primary-soft",
        danger: "bg-danger-soft text-danger hover:bg-danger hover:text-danger-fg",
      },
      size: {
        md: "h-12 px-4 text-base",
        sm: "h-11 px-3 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonStyles>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}

export function Money({ value, className }: { value: number; className?: string }) {
  const normalized = Math.abs(value) < 0.001 ? 0 : roundMoney(value);
  const abs = Math.abs(normalized);
  const formatted = new Intl.NumberFormat("ar-EG", {
    numberingSystem: "latn",
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(abs);
  return (
    <span className={cn("inline-flex items-baseline gap-1 whitespace-nowrap tabular-nums", className)}>
      <span dir="ltr">{normalized < 0 ? `−${formatted}` : formatted}</span>
      <span>ج.م</span>
    </span>
  );
}

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({ label, hint, error, className, id, ...props }: FieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  return (
    <div>
      <label htmlFor={fieldId} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={fieldId}
        className={cn(
          "h-12 w-full rounded-2xl border bg-surface px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-primary",
          error ? "border-danger" : "border-border",
          className,
        )}
        {...props}
      />
      {error ? (
        <p role="alert" className="mt-1.5 text-sm font-semibold text-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="sheet-fade fixed inset-0 z-50 bg-fg/40" />
        <Dialog.Content
          className="sheet-in fixed bottom-0 left-1/2 z-50 flex max-h-dvh w-full max-w-lg -translate-x-1/2 flex-col rounded-t-3xl bg-surface shadow-xl outline-none sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 sm:rounded-3xl"
          onOpenAutoFocus={(event) => {
            const root = event.currentTarget;
            if (!(root instanceof HTMLElement)) return;
            const input = root.querySelector("input, textarea, select");
            if (input instanceof HTMLElement) {
              event.preventDefault();
              input.focus();
            }
          }}
        >
          <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
            <div className="min-w-0">
              <Dialog.Title className="text-lg font-extrabold text-balance">{title}</Dialog.Title>
              {description ? (
                <Dialog.Description className="mt-1 text-sm text-pretty text-muted">
                  {description}
                </Dialog.Description>
              ) : (
                <Dialog.Description className="sr-only">{title}</Dialog.Description>
              )}
            </div>
            <Dialog.Close
              aria-label="إغلاق"
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl text-muted hover:bg-primary-soft hover:text-fg"
            >
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <div className="overflow-y-auto px-5 py-4">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
