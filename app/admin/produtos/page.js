import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import BotaoExcluir from "./BotaoExcluir";

export default async function AdminProdutos() {
    const supabase = await createClient();

    const { data: produtos, error } = await supabase
        .from("produtos")
        .select("*")
        .order("id");

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    return (
        <div>
            <h1>Produtos (admin)</h1>

            <p>
                <Link href="/admin/produtos/novo">+ Novo produto</Link>
            </p>

            {produtos.length === 0 && <p>Nenhum produto cadastrado.</p>}

            <table>
                <thead>
                    <tr>
                        <th>Imagem</th>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Estoque</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {produtos.map((p) => (
                        <tr key={p.id}>
                            <td>
                                {p.imagem_url ? (
                                    <img src={p.imagem_url} alt={p.nome} width={60} />
                                ) : (
                                    "—"
                                )}
                            </td>
                            <td>{p.nome}</td>
                            <td>R$ {Number(p.preco).toFixed(2).replace(".", ",")}</td>
                            <td>{p.estoque}</td>
                            <td>
                                <Link href={`/admin/produtos/${p.id}`}>Editar</Link>{" "}
                                <BotaoExcluir id={p.id} nome={p.nome} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}