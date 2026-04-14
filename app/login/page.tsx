import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginForm from "./LoginForm";

export const metadata = {
  title: "Acceso | Portal del Doctor",
  description: "Ingresá tus credenciales para gestionar la disponibilidad del consultorio.",
};

export default async function LoginPage() {
  // Server-side session check — redirect if already authenticated
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center p-6 overflow-hidden">
      {/* ── Background texture ───────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {/* Warm gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #261e1a 0%, #19120e 60%, #130d09 100%)",
          }}
        />
        {/* Top vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #19120e 0%, transparent 30%, transparent 70%, #19120e 100%)",
          }}
        />
      </div>

      {/* ── Login Container ──────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-[420px] mx-auto">
        {/* Brand Signature */}
        <div className="mb-12 text-center">
          <h1
            className="italic text-3xl tracking-tight text-primary"
            style={{ fontFamily: "var(--font-noto-serif, 'Noto Serif', serif)" }}
          >
            Consultorio
          </h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mt-3 opacity-60">
            Portal del Profesional Médico
          </p>
        </div>

        {/* Glass card */}
        <div
          className="p-10 rounded-xl border"
          style={{
            background: "rgba(60, 51, 47, 0.60)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderColor: "rgba(79, 69, 62, 0.10)",
            boxShadow:
              "0 25px 60px -12px rgba(19, 13, 9, 0.5), 0 0 0 1px rgba(79, 69, 62, 0.07)",
          }}
        >
          {/* Card header */}
          <div className="mb-10">
            <h2
              className="text-2xl text-on-surface mb-2"
              style={{ fontFamily: "var(--font-noto-serif, 'Noto Serif', serif)" }}
            >
              Bienvenido
            </h2>
            <p className="text-on-surface-variant text-sm font-light leading-relaxed">
              Autenticate para acceder a la gestión de turnos y disponibilidad del consultorio.
            </p>
          </div>

          {/* Form — wrapped in Suspense for useSearchParams */}
          <Suspense fallback={<div className="h-48 animate-pulse rounded-lg bg-surface-container-low/30" />}>
            <LoginForm />
          </Suspense>

        </div>
      </div>

      {/* ── Global footer fragment ───────────────────────────── */}
      <footer className="fixed bottom-0 left-0 w-full px-8 py-6 flex justify-between items-center z-20 pointer-events-none">
        <div className="hidden md:block">
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant/30">
            © {new Date().getFullYear()} Consultorio Médico · Sistema de Turnos
          </p>
        </div>
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
          <span className="text-[10px] uppercase tracking-widest text-on-surface-variant/60">
            Sistema activo
          </span>
        </div>
      </footer>
    </main>
  );
}
