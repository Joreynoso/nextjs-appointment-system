"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function register(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signUp({ email, password });

  if (error) {
    redirect(
      `/register?error=${encodeURIComponent(error.message)}`
    );
  }

  // Redirect to login with a success message
  redirect("/login?success=Cuenta+creada.+Ya+podés+iniciar+sesión.");
}
