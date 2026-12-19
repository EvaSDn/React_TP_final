import { Button } from "./button";

type Props = {
  error: unknown;
  onRetry: () => void;
};

export function ErrorView({ error, onRetry }: Props) {
  const message =
    error instanceof Error ? error.message : "Une erreur est survenue";

  return (
    <div role="alert" className="grid justify-items-start gap-2">
      <p>{message}</p>
      <Button variant="outline" onClick={onRetry}>
        Réessayer
      </Button>
    </div>
  );
}
