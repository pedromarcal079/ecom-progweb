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
        return <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">Não foi possível carregar seu perfil.</p>;
    }

    const criadaEm = new Date(user.created_at).toLocaleDateString("pt-BR");

    return (
        <div className="space-y-6">
            <Link href="/home" className="inline-block text-sm font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                Voltar para a loja
            </Link>

            <div>
                <h1 className="text-2xl font-semibold text-slate-900">Meu perfil</h1>
                <p className="mt-1 text-sm text-slate-600">Gerencie seus dados e sua conta.</p>
            </div>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900">Olá, {perfil.nome}</h2>
                <p className="mt-2 text-sm text-slate-600">Conta criada em: {criadaEm}</p>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-slate-900">Meus dados</h2>
                <div className="mt-4">
                    <FormPerfil nome={perfil.nome ?? ""} email={user.email} />
                </div>
            </section>

            <section className="rounded-lg border border-red-200 bg-red-50 p-6">
                <h2 className="text-lg font-semibold text-red-800">Excluir conta</h2>
                <p className="mt-2 text-sm text-red-700">Depois de excluir, você não poderá mais entrar com esta conta.</p>
                <div className="mt-4">
                    <BotaoExcluirConta />
                </div>
            </section>
        </div>
    );
}
