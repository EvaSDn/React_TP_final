import { create } from "zustand";
import { persist } from "zustand/middleware";
import { z } from "zod";
import { UserSchema, type User } from "./api";

type AuthState = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};

// Le localStorage est une frontière : n'importe qui peut y écrire.
const PersistedSchema = z.object({ user: UserSchema.nullable() });

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: "mediatheque-auth",
      partialize: (state) => ({ user: state.user }),
      merge: (persisted, current) => {
        const result = PersistedSchema.safeParse(persisted);
        // valeur invalide : on ignore et on garde l'état courant (déconnecté)
        return result.success ? { ...current, user: result.data.user } : current;
      },
    },
  ),
);

// Pour les pages protégées : l'utilisateur existe forcément.
export function useCurrentUser(): User {
  const user = useAuthStore((state) => state.user);
  if (!user) throw new Error("Utilisateur non connecté");
  return user;
}
