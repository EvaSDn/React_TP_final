import { Suspense } from "react";
import { Link, NavLink, Outlet, useNavigation } from "react-router";
import { useAuthStore, UserMenu } from "@/features/auth";
import { LoanCount } from "@/features/loans";
import { ThemeToggle } from "@/features/theme";
import { cn } from "@/shared/lib/utils";
import { Spinner } from "@/shared/ui/Spinner";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(isActive ? "font-bold underline" : "text-muted-foreground");

export function RootLayout() {
  const navigation = useNavigation();
  const user = useAuthStore((state) => state.user);

  return (
    <>
      {/* barre fine visible pendant qu'un loader travaille */}
      <div
        aria-hidden="true"
        className={cn("h-0.5 bg-primary", navigation.state !== "loading" && "invisible")}
      />
      <header className="flex flex-wrap items-center gap-6 border-b p-4">
        <Link to="/" className="text-lg font-bold">
          Médiathèque
        </Link>
        <nav className="flex items-center gap-4">
          <NavLink to="/catalogue" className={linkClass}>
            Catalogue
          </NavLink>
          {user && (
            <NavLink to="/emprunts" className={linkClass}>
              Mes emprunts
              <LoanCount userId={user.id} />
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={linkClass}>
              Administration
            </NavLink>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <UserMenu />
        </div>
      </header>
      <main className="p-4">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
