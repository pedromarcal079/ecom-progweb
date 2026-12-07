import Form from "next/form";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import CardProduto from "../../components/CardProduto";

export const metadata = {
    title: "Home",
};

export default async function HomePage({ searchParams }) {
    const { busca } = await searchParams;
    const termo = busca?.trim();

    const supabase = await createClient();

    let consulta = supabase.from("produtos").select("*").order("nome");

    if (termo) {
        consulta = consulta.ilike("nome", `%${termo}%`);
    }

    const { data: produtos, error } = await consulta;

    if (error) {
        return <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">Erro: {error.message}</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-slate-900">Produtos</h1>
                <p className="mt-1 text-sm text-slate-600">Confira os produtos disponíveis na loja.</p>
            </div>

            <Form action="/home" className="flex flex-col gap-3 sm:flex-row sm:items-end">
                <div className="flex-1">
                    <label htmlFor="busca" className="mb-1 block text-sm font-medium text-slate-700">Buscar produto</label>
                    <input
                        type="search"
                        id="busca"
                        name="busca"
                        defaultValue={termo}
                        placeholder="Digite o nome"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>
                <button
                    type="submit"
                    className="rounded-md bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                    Buscar
                </button>
            </Form>

            {termo && (
                <p className="text-sm text-slate-600">
                    Resultados para &quot;{termo}&quot;.{" "}
                    <Link href="/home" className="font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                        Limpar busca
                    </Link>
                </p>
            )}

            {produtos.length === 0 && (
                <div className="rounded-lg border border-slate-200 bg-white p-6 text-center">
                    {termo ? (
                        <p className="text-slate-700">
                            Nenhum produto encontrado.{" "}
                            <Link href="/home" className="font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                Limpar busca
                            </Link>
                        </p>
                    ) : (
                        <p className="text-slate-700">Nenhum produto disponível.</p>
                    )}
                </div>
            )}

            {produtos.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {produtos.map((p) => (
                        <CardProduto key={p.id} produto={p} />
                    ))}
                </div>
            )}
        </div>
    );
}