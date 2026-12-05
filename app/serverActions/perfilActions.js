"use server";

import { createClient } from "../../lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function editarPerfil(formData) {
    const nome = String(formData.get("nome") || "").trim();

    if (!nome) {
        return { error: "Informe seu nome." };
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Você precisa estar logado." };
    }

    const { data, error } = await supabase
        .from("perfis")
        .update({ nome: nome })
        .eq("id", user.id)
        .select("id");

    if (error || !data || data.length === 0) {
        return { error: "Não foi possível salvar as alterações." };
    }

    revalidatePath("/perfil");
    return { ok: true };
}

export async function excluirConta() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Você precisa estar logado." };
    }

    const { error } = await supabase.rpc("desativar_minha_conta");

    if (error) {
        return { error: "Não foi possível excluir a conta." };
    }

    await supabase.auth.signOut();
    return { ok: true };
}