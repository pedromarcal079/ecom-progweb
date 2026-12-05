"use server";

import { createClient } from "../../lib/supabase/server";
import { redirect } from "next/navigation";

export async function cadastroUsuario(formData) {

    const nome = formData.get('nome');
    const email = formData.get('email');
    const senha = formData.get('senha');

    const supabase = await createClient();
    const {data, error} = await supabase.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome
            }
        }
    });

    if (error) {
        return { error: error.message };
    }

    return { ok: true };

} 

export async function loginUsuario(formData) {
    const email = formData.get("email");
    const senha = formData.get("senha");

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
        email: email,
        password: senha,
    });

    if (error) {
        return { error: "E-mail ou senha incorretos." };
    }

    return { ok: true };
}

export async function logoutUsuario() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}