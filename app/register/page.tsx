import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import RegisterForm from "./RegisterForm";

export const metadata = {
  title: "Registro | Portal del Doctor",
  description: "Registrá tu cuenta de profesional médico.",
};

export default async function RegisterPage() {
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
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, #261e1a 0%, #19120e 60%, #130d09 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #19120e 0%, transparent 30%, transparent 70%, #19120e 100%)",
          }}
        />
      </div>

      {/* ── Register Container ──────────────────────────────────── */}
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
            Registro de Profesional Médico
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
              Crea tu acceso
            </h2>
            <p className="text-on-surface-variant text-sm font-light leading-relaxed">
              Registrá tus credenciales para comenzar a gestionar el consultorio.
            </p>
          </div>

          <Suspense fallback={<div className="h-48 animate-pulse rounded-lg bg-surface-container-low/30" />}>
            <RegisterForm />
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
      </footer>
    </main>
  );
}
