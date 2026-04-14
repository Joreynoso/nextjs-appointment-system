import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Dashboard | Portal del Doctor",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1
          className="text-3xl italic text-primary"
          style={{ fontFamily: "var(--font-noto-serif, 'Noto Serif', serif)" }}
        >
          Dashboard
        </h1>
        <p className="text-on-surface-variant text-sm">
          Sesión activa como{" "}
          <span className="text-primary">{user.email}</span>
        </p>
        <p className="text-on-surface-variant/50 text-xs uppercase tracking-widest">
          RF-03 — Gestión de disponibilidad (próximo)
        </p>
      </div>
    </main>
  );
}
