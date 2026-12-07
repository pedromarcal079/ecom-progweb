import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import FormPerfil from "./FormPerfil";
import BotaoExcluirConta from "./ExcluirConta";

export const metadata = {
    title: "Meu perfil - Minha Loja",
};

export default async function PerfilPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: perfil } = await supabase
        .from("perfis")
        .select("nome, ativo")
        .eq("id", user.id)
        .single();

    if (perfil?.ativo === false) {
        redirect("/login");
    }

    if (!perfil) {
        return <p>Não foi possível carregar seu perfil.</p>;
    }

    const criadaEm = new Date(user.created_at).toLocaleDateString("pt-BR");

    return (
        <div>
            <Link href="/home">Voltar para a loja</Link>

            <h1>Meu perfil</h1>

            <h2>Olá, {perfil.nome}</h2>

            <p>Conta criada em: {criadaEm}</p>

            <h2>Meus dados</h2>
            <FormPerfil nome={perfil.nome ?? ""} email={user.email} />

            <h2>Excluir conta</h2>
            <p>Depois de excluir, você não poderá mais entrar com esta conta.</p>
            <BotaoExcluirConta />
        </div>
    );
}