import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
};

export function Panel({ title, children }: Props) {
  return (
    <section className="grid gap-4">
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </section>
  );
}
