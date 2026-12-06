import { createClient } from "../../lib/supabase/server";
import CardProduto from "../components/CardProduto";

export default async function HomePage() {
    const supabase = await createClient();

    const { data: produtos, error } = await supabase
        .from("produtos")
        .select("*")
        .order("nome");

    if (error) {
        return <p>Erro: {error.message}</p>;
    }

    return (
        <div>
            <h1>Produtos</h1>

            {produtos.length === 0 && <p>Nenhum produto disponível.</p>}

            {produtos.map((p) => (
                <CardProduto key={p.id} produto={p} />
            ))}
        </div>
    );
}