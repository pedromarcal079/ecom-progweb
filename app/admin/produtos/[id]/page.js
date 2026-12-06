import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "../../../../lib/supabase/server";
import FormProduto from "../FormProduto";

export default async function EditarProduto({ params }) {
    // no Next 15/16, params é uma Promise (como na receita 21)
    const { id } = await params;

    const supabase = await createClient();

    const { data: produto } = await supabase
        .from("produtos")
        .select("*")
        .eq("id", id)
        .single();

    if (!produto) {
        notFound();
    }

    const { data: categorias } = await supabase.from("categorias").select("*").order("nome");

    return (
        <div>
            <h1>Editar produto</h1>
            <p>
                <Link href="/admin/produtos">← Voltar</Link>
            </p>

            <FormProduto produto={produto} categorias={categorias} />
        </div>
    );
}