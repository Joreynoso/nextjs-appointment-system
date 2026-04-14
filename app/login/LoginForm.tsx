"use client";

import { useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { login } from "./actions";
import { ArrowRight, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function LoginForm() {
  const searchParams = useSearchParams();
  const errorMessage = searchParams.get("error");
  const successMessage = searchParams.get("success");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      login(formData);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Email Input */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block ml-1 text-[10px] font-label uppercase tracking-widest text-primary/80"
        >
          Credenciales
        </label>
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email del doctor"
            required
            disabled={isPending}
            className="
              w-full bg-surface-container-low/50 border-0 border-b border-outline-variant/30
              text-on-surface py-3 px-4 text-sm placeholder:text-outline/40
              focus:outline-none focus:border-primary
              transition-all duration-300 disabled:opacity-50
            "
          />
        </div>
      </div>

      {/* Password Input */}
      <div className="space-y-2">
        <div className="flex justify-between items-end">
          <label
            htmlFor="password"
            className="block ml-1 text-[10px] font-label uppercase tracking-widest text-primary/80"
          >
            Contraseña
          </label>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Contraseña de acceso"
            required
            disabled={isPending}
            className="
              w-full bg-surface-container-low/50 border-0 border-b border-outline-variant/30
              text-on-surface py-3 px-4 text-sm placeholder:text-outline/40
              focus:outline-none focus:border-primary
              transition-all duration-300 disabled:opacity-50
            "
          />
        </div>
      </div>

      {/* Feedback Messages */}
      {errorMessage && (
        <div
          role="alert"
          className="
            flex items-start gap-3 px-4 py-3 rounded-lg
            bg-error-container/20 border border-error/20
          "
        >
          <AlertCircle className="text-error w-4 h-4 mt-0.5 shrink-0" />
          <p className="text-error text-xs font-label leading-relaxed">
            {errorMessage}
          </p>
        </div>
      )}

      {successMessage && (
        <div
          role="alert"
          className="
            flex items-start gap-3 px-4 py-3 rounded-lg
            bg-emerald-500/10 border border-emerald-500/20
          "
        >
          <CheckCircle2 className="text-emerald-500 w-4 h-4 mt-0.5 shrink-0" />
          <p className="text-emerald-500 text-xs font-label leading-relaxed">
            {successMessage}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="pt-2 space-y-4">
        <button
          type="submit"
          disabled={isPending}
          className="
            w-full flex items-center justify-center gap-2
            bg-primary hover:bg-primary/90 text-on-primary
            font-label text-xs uppercase tracking-[0.2em]
            py-4 rounded-lg
            transition-all duration-500
            shadow-lg shadow-primary/5
            active:scale-[0.98]
            disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
          "
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Autenticando...</span>
            </>
          ) : (
            <>
              <span>Iniciar sesión</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

        <Link
          href="/register"
          className="
            w-full flex items-center justify-center gap-2
            text-on-surface-variant/60 hover:text-on-surface
            font-label text-[10px] uppercase tracking-widest
            py-2 transition-colors
          "
        >
          <span>¿No tenés cuenta? Crear cuenta</span>
        </Link>
      </div>
    </form>
  );
}


