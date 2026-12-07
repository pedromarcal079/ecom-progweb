import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import BotaoExcluir from "./BotaoExcluir";

export const metadata = {
    title: "Produtos",
};

export default async function AdminProdutos() {
    const supabase = await createClient();

    const { data: produtos, error } = await supabase
        .from("produtos")
        .select("*")
        .order("id");

    if (error) {
        return <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">Erro: {error.message}</p>;
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Produtos (admin)</h1>
                    <p className="mt-1 text-sm text-slate-600">Cadastre, edite ou exclua produtos.</p>
                </div>

                <Link href="/admin/produtos/novo" className="inline-flex items-center justify-center rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                    + Novo produto
                </Link>
            </div>

            {produtos.length === 0 && <p className="text-sm text-slate-600">Nenhum produto cadastrado.</p>}

            <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Imagem</th>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Nome</th>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Preço</th>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Estoque</th>
                            <th className="px-4 py-3 text-left font-semibold text-slate-700">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                        {produtos.map((p) => (
                            <tr key={p.id}>
                                <td className="px-4 py-3">
                                    {p.imagem_url ? (
                                        <img src={p.imagem_url} alt={p.nome} width={60} className="h-12 w-12 rounded object-cover" />
                                    ) : (
                                        <span className="text-slate-400">—</span>
                                    )}
                                </td>
                                <td className="px-4 py-3 font-medium text-slate-900">{p.nome}</td>
                                <td className="px-4 py-3 text-slate-700">R$ {Number(p.preco).toFixed(2).replace(".", ",")}</td>
                                <td className="px-4 py-3 text-slate-700">{p.estoque}</td>
                                <td className="px-4 py-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Link href={`/admin/produtos/${p.id}`} className="rounded-md border border-slate-300 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                            Editar
                                        </Link>
                                        <BotaoExcluir id={p.id} nome={p.nome} />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
