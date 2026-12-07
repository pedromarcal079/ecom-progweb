import Form from "next/form";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import CardProduto from "../../components/CardProduto";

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
        return <p>Erro: {error.message}</p>;
    }

    return (
        <div>
            <h1>Produtos</h1>

            <Form action="/home">
                <label htmlFor="busca">Buscar produto:</label>{" "}
                <input
                    type="search"
                    id="busca"
                    name="busca"
                    defaultValue={termo}
                    placeholder="Digite o nome"
                />{" "}
                <button type="submit">Buscar</button>
            </Form>

            {termo && (
                <p>
                    Resultados para "{termo}". <Link href="/home">Limpar busca</Link>
                </p>
            )}

            {produtos.length === 0 && (
                <p>{termo ? "Nenhum produto encontrado." : "Nenhum produto disponível."}</p>
            )}

            {produtos.map((p) => (
                <CardProduto key={p.id} produto={p} />
            ))}
        </div>
    );
}