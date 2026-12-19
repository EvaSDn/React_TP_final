import { useId, type ComponentProps } from "react";
import { cn } from "../lib/utils";

type Props = ComponentProps<"input"> & {
  label: string;
  error?: string | undefined;
};

// Un label relié à son <input> par useId, et le message d'erreur relié par aria-describedby
export function Field({ label, error, className, ...props }: Props) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn("rounded border bg-background px-2 py-1", className)}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
