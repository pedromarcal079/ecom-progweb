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
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="nome">Nome:</label><br />
                    <input type="text" id="nome" name="nome" defaultValue={produto?.nome} required />
                </div>

                <div>
                    <label htmlFor="descricao">Descrição:</label><br />
                    <textarea id="descricao" name="descricao" rows={4} defaultValue={produto?.descricao} />
                </div>

                <div>
                    <label htmlFor="preco">Preço (R$):</label><br />
                    <input type="number" id="preco" name="preco" step="0.01" min="0" defaultValue={produto?.preco} required />
                </div>

                <div>
                    <label htmlFor="estoque">Estoque:</label><br />
                    <input type="number" id="estoque" name="estoque" step="1" min="0" defaultValue={produto?.estoque ?? 0} required />
                </div>

                <div>
                    <label htmlFor="categoria_id">Categoria:</label><br />
                    <select id="categoria_id" name="categoria_id" defaultValue={produto?.categoria_id ?? ""}>
                        <option value="">Sem categoria</option>
                        {categorias?.map((c) => (
                            <option key={c.id} value={c.id}>{c.nome}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="imagem">Imagem:</label><br />
                    {produto?.imagem_url && (
                        <div>
                            <img src={produto.imagem_url} alt={produto.nome} width={120} />
                            <p><small>Imagem atual. Escolha um arquivo abaixo só se quiser trocá-la.</small></p>
                        </div>
                    )}
                    <input type="file" id="imagem" name="imagem" accept="image/jpeg,image/png,image/webp" />
                    <p><small>JPEG, PNG ou WebP, com no máximo 1 MB.</small></p>
                </div>

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Salvando..." : produto ? "Salvar alterações" : "Cadastrar produto"}
                </button>
            </form>

            {erro && <p style={{ color: "red" }}>{erro}</p>}
        </div>
    );
}