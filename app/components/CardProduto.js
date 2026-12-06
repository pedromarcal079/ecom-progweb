import Link from "next/link";

export default function CardProduto({ produto }) {
    const preco = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    return (
        <article>
            {produto.imagem_url ? (
                <img src={produto.imagem_url} alt={produto.nome} width={200} />
            ) : (
                <p>Sem imagem</p>
            )}

            <h3>{produto.nome}</h3>
            <p>{preco}</p>

            {produto.estoque === 0 && <p>Esgotado</p>}

            <Link href={`/produto/${produto.id}`}>Ver detalhes</Link>
        </article>
    );
}