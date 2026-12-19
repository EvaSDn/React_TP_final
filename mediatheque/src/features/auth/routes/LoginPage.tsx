import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http";
import { Button } from "@/shared/ui/button";
import { Field } from "@/shared/ui/Field";
import { Panel } from "@/shared/ui/Panel";
import { login } from "../api";
import { useAuthStore } from "../store";

type LoginState = { error: string | null; email: string };

// redirect est une donnée externe : seul un chemin interne est accepté
function safeRedirect(value: string | null): string {
  return value && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/catalogue";
}

// useFormStatus lit l'état du <form> parent : il doit être dans un composant enfant
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Connexion…" : "Se connecter"}
    </Button>
  );
}

export function LoginPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.login);
  const redirect = safeRedirect(params.get("redirect"));

  const [state, formAction] = useActionState(
    async (_previous: LoginState, formData: FormData): Promise<LoginState> => {
      const email = String(formData.get("email") ?? "");
      const password = String(formData.get("password") ?? "");
      try {
        setUser(await login(email, password));
        void navigate(redirect, { replace: true });
        return { error: null, email };
      } catch (error) {
        const message =
          error instanceof HttpError && error.status === 401
            ? "E-mail ou mot de passe incorrect."
            : "Connexion impossible, réessayez.";
        return { error: message, email };
      }
    },
    { error: null, email: "" },
  );

  return (
    <Panel title="Connexion">
      <form action={formAction} className="grid max-w-sm gap-3">
        {/* React vide le formulaire après l'action : defaultValue garde l'e-mail */}
        <Field
          label="E-mail"
          name="email"
          type="email"
          autoComplete="username"
          defaultValue={state.email}
        />
        <Field
          label="Mot de passe"
          name="password"
          type="password"
          autoComplete="current-password"
          error={state.error ?? undefined}
        />
        <SubmitButton />
      </form>
    </Panel>
  );
}
