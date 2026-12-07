"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { criarProduto, editarProduto } from "../../serverActions/produtoActions";

export default function FormProduto({ produto, categorias }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [erro, setErro] = useState(null);

    async function handleSubmit(event) {
        event.preventDefault();
        setErro(null);
        setIsLoading(true);

        const formData = new FormData(event.target);

        const res = produto
            ? await editarProduto(produto.id, formData)
            : await criarProduto(formData);

        setIsLoading(false);

        if (res.error) {
            setErro(res.error);
            return;
        }

        router.push("/admin/produtos");
        router.refresh();
    }

    return (
        <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="nome" className="mb-1 block text-sm font-medium text-slate-700">Nome</label>
                    <input
                        type="text"
                        id="nome"
                        name="nome"
                        defaultValue={produto?.nome}
                        required
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>

                <div>
                    <label htmlFor="descricao" className="mb-1 block text-sm font-medium text-slate-700">Descrição</label>
                    <textarea
                        id="descricao"
                        name="descricao"
                        rows={4}
                        defaultValue={produto?.descricao}
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="preco" className="mb-1 block text-sm font-medium text-slate-700">Preço (R$)</label>
                        <input
                            type="number"
                            id="preco"
                            name="preco"
                            step="0.01"
                            min="0"
                            defaultValue={produto?.preco}
                            required
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="estoque" className="mb-1 block text-sm font-medium text-slate-700">Estoque</label>
                        <input
                            type="number"
                            id="estoque"
                            name="estoque"
                            step="1"
                            min="0"
                            defaultValue={produto?.estoque ?? 0}
                            required
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="categoria_id" className="mb-1 block text-sm font-medium text-slate-700">Categoria</label>
                    <select
                        id="categoria_id"
                        name="categoria_id"
                        defaultValue={produto?.categoria_id ?? ""}
                        className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                        <option value="">Sem categoria</option>
                        {categorias?.map((c) => (
                            <option key={c.id} value={c.id}>{c.nome}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="imagem" className="mb-1 block text-sm font-medium text-slate-700">Imagem</label>
                    {produto?.imagem_url && (
                        <div className="mb-3 space-y-2 rounded-md border border-slate-200 bg-slate-50 p-3">
                            <img src={produto.imagem_url} alt={produto.nome} width={120} className="h-24 w-24 rounded object-cover" />
                            <p className="text-sm text-slate-600">Imagem atual. Escolha um arquivo abaixo só se quiser trocá-la.</p>
                        </div>
                    )}
                    <input
                        type="file"
                        id="imagem"
                        name="imagem"
                        accept="image/jpeg,image/png,image/webp"
                        className="block w-full text-sm text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:font-medium file:text-slate-700 hover:file:bg-slate-200"
                    />
                    <p className="mt-1 text-sm text-slate-500">JPEG, PNG ou WebP, com no máximo 1 MB.</p>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="rounded-md bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                >
                    {isLoading ? "Salvando..." : produto ? "Salvar alterações" : "Cadastrar produto"}
                </button>
            </form>

            {erro && <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        </div>
    );
}
