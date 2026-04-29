import { PropsWithChildren } from "react";

interface AppLayoutProps extends PropsWithChildren {
  title: string;
}

export function AppLayout({ title, children }: AppLayoutProps) {
  return (
    <main style={{ maxWidth: 960, margin: "0 auto", padding: 24, fontFamily: "sans-serif" }}>
      <h1>{title}</h1>
      <section style={{ display: "grid", gap: 16 }}>{children}</section>
    </main>
  );
}
