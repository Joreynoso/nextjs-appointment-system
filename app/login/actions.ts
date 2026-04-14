"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Return encoded error to be read as a search param
    redirect(`/login?error=${encodeURIComponent("Credenciales inválidas. Verificá tu email y contraseña.")}`);
  }

  redirect("/dashboard");
}
