import Link from "next/link";
import { notFound } from "next/navigation";
import { createPublicClient } from "../../../../lib/supabase/publico";

export async function generateStaticParams() {
    const supabase = createPublicClient();
    const { data: produtos } = await supabase.from("produtos").select("id");

    return (produtos ?? []).map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }) {
    const { id } = await params;
    const supabase = createPublicClient();
    const { data: produto } = await supabase
        .from("produtos")
        .select("nome")
        .eq("id", id)
        .single();

    if (!produto) {
        return {
            title: "Produto não encontrado",
        };
    }

    return {
        title: produto.nome,
        description: `Veja detalhes de ${produto.nome} na Minha Loja.`,
    };
}

export default async function ProdutoPage({ params }) {
    const { id } = await params;

    const supabase = createPublicClient();
    const { data: produto } = await supabase
        .from("produtos")
        .select("*, categorias(nome)")
        .eq("id", id)
        .single();

    if (!produto) {
        notFound();
    }

    const preco = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    const emEstoque = produto.estoque > 0;

    return (
        <div className="space-y-6">
            <Link href="/home" className="inline-block text-sm font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                ← Voltar para a loja
            </Link>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                    {produto.imagem_url ? (
                        <img
                            src={produto.imagem_url}
                            alt={produto.nome}
                            className="aspect-square w-full object-cover"
                        />
                    ) : (
                        <div className="flex aspect-square w-full items-center justify-center bg-slate-200 text-sm font-medium text-slate-500">
                            Sem foto
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                    {produto.categorias?.nome && (
                        <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                            {produto.categorias.nome}
                        </p>
                    )}

                    <h1 className="text-3xl font-semibold text-slate-900">{produto.nome}</h1>

                    <p className="text-2xl font-semibold text-emerald-700">{preco}</p>

                    <div>
                        {emEstoque ? (
                            <p className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                                Em estoque: {produto.estoque}
                            </p>
                        ) : (
                            <p className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                                Esgotado
                            </p>
                        )}
                    </div>

                    {produto.descricao && (
                        <div className="border-t border-slate-200 pt-4">
                            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Descrição</h2>
                            <p className="mt-2 leading-7 text-slate-700">{produto.descricao}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
