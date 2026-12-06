import Link from "next/link";
import { createClient } from "../../../../lib/supabase/server";
import FormProduto from "../FormProduto";

export default async function NovoProduto() {
    const supabase = await createClient();
    const { data: categorias } = await supabase.from("categorias").select("*").order("nome");

    return (
        <div>
            <h1>Novo produto</h1>
            <p>
                <Link href="/admin/produtos">← Voltar</Link>
            </p>

            <FormProduto categorias={categorias} />
        </div>
    );
}