import Link from "next/link";
import { notFound } from "next/navigation";
import { createPublicClient } from "../../../../lib/supabase/publico";

export async function generateStaticParams() {
    const supabase = createPublicClient();
    const { data: produtos } = await supabase.from("produtos").select("id");

    return (produtos ?? []).map((p) => ({ id: String(p.id) }));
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

    return (
        <div>
            <p>
                <Link href="/home">← Voltar para a loja</Link>
            </p>

            {produto.imagem_url ? (
                <img src={produto.imagem_url} alt={produto.nome} width={300} />
            ) : (
                <p>Sem imagem</p>
            )}

            <h1>{produto.nome}</h1>

            {produto.categorias && <p>Categoria: {produto.categorias.nome}</p>}

            <p>{preco}</p>

            {produto.descricao && <p>{produto.descricao}</p>}

            {produto.estoque > 0 ? (
                <p>Em estoque: {produto.estoque}</p>
            ) : (
                <p>Esgotado</p>
            )}
        </div>
    );
}