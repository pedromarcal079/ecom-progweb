import Link from "next/link";

export default function CardProduto({ produto }) {
    const preco = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    const esgotado = produto.estoque === 0;

    return (
        <article className="h-full">
            <Link
                href={`/produto/${produto.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    {produto.imagem_url ? (
                        <img
                            src={produto.imagem_url}
                            alt={produto.nome}
                            className="h-full w-full object-cover transition duration-200 group-hover:scale-[1.02]"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-slate-200 text-sm font-medium text-slate-500">
                            Sem foto
                        </div>
                    )}
                    {esgotado && (
                        <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white">
                            Esgotado
                        </span>
                    )}
                </div>

                <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-base font-semibold text-slate-900">{produto.nome}</h3>
                    <p className="mt-2 text-lg font-semibold text-emerald-700">{preco}</p>
                    <p className="mt-auto pt-4 text-sm font-medium text-slate-600 group-hover:text-emerald-700">
                        Ver detalhes
                    </p>
                </div>
            </Link>
        </article>
    );
}
