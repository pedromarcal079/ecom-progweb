"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../../lib/supabase/server";


async function usuarioEhAdmin(supabase) {
    const { data } = await supabase.rpc("eh_admin");
    return data === true;
}

const TIPOS_PERMITIDOS = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};
const TAMANHO_MAXIMO = 1024 * 1024; // 1 MB


async function enviarImagem(supabase, arquivo) {
    if (!arquivo || arquivo.size === 0) {
        return { url: null };
    }
    if (!TIPOS_PERMITIDOS[arquivo.type]) {
        return { error: "A imagem precisa ser JPEG, PNG ou WebP." };
    }
    if (arquivo.size > TAMANHO_MAXIMO) {
        return { error: "A imagem precisa ter no máximo 1 MB." };
    }

    const extensao = TIPOS_PERMITIDOS[arquivo.type];
    const caminho = `${crypto.randomUUID()}.${extensao}`;

    const { error } = await supabase.storage
        .from("produtos")
        .upload(caminho, arquivo, { contentType: arquivo.type });

    if (error) {
        return { error: error.message };
    }

    const { data } = supabase.storage.from("produtos").getPublicUrl(caminho);
    return { url: data.publicUrl };
}

// Lê e valida os campos do formulário.
function lerCampos(formData) {
    const nome = formData.get("nome")?.toString().trim();
    const descricao = formData.get("descricao")?.toString().trim();
    const preco = Number(formData.get("preco"));
    const estoque = Number(formData.get("estoque"));
    const categoriaId = formData.get("categoria_id");

    if (!nome) {
        return { error: "Informe o nome do produto." };
    }
    if (Number.isNaN(preco) || preco < 0) {
        return { error: "Informe um preço válido." };
    }
    if (!Number.isInteger(estoque) || estoque < 0) {
        return { error: "O estoque deve ser um número inteiro, 0 ou maior." };
    }

    return {
        campos: {
            nome,
            descricao,
            preco,
            estoque,
            categoria_id: categoriaId ? Number(categoriaId) : null,
        },
    };
}

// ---------- CREATE ----------
export async function criarProduto(formData) {
    const supabase = await createClient();

    if (!(await usuarioEhAdmin(supabase))) {
        return { error: "Acesso negado." };
    }

    const { campos, error: erroCampos } = lerCampos(formData);
    if (erroCampos) {
        return { error: erroCampos };
    }

    const { url, error: erroImagem } = await enviarImagem(supabase, formData.get("imagem"));
    if (erroImagem) {
        return { error: erroImagem };
    }

    const { error } = await supabase
        .from("produtos")
        .insert({ ...campos, imagem_url: url });

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/admin/produtos");
    revalidatePath("/produtos");
    return { ok: true };
}

// ---------- UPDATE ----------
export async function editarProduto(id, formData) {
    const supabase = await createClient();

    if (!(await usuarioEhAdmin(supabase))) {
        return { error: "Acesso negado." };
    }

    const { campos, error: erroCampos } = lerCampos(formData);
    if (erroCampos) {
        return { error: erroCampos };
    }

    const { url, error: erroImagem } = await enviarImagem(supabase, formData.get("imagem"));
    if (erroImagem) {
        return { error: erroImagem };
    }

    // só troca a imagem se o admin enviou uma nova
    const atualizacao = url ? { ...campos, imagem_url: url } : campos;

    const { error } = await supabase
        .from("produtos")
        .update(atualizacao)
        .eq("id", id);

    if (error) {
        return { error: error.message };
    }

    revalidatePath("/admin/produtos");
    revalidatePath("/home");
    revalidatePath(`/produto/${id}`);
    return { ok: true };
}

// ---------- DELETE ----------
export async function excluirProduto(id) {
    const supabase = await createClient();

    if (!(await usuarioEhAdmin(supabase))) {
        return { error: "Acesso negado." };
    }

    const { error } = await supabase.from("produtos").delete().eq("id", id);

    if (error) {
        return { error: "Não foi possível excluir: " + error.message };
    }

    revalidatePath("/admin/produtos");
    revalidatePath("/home");
    revalidatePath(`/produto/${id}`);
    return { ok: true };
}